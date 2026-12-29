package __PKG__.tvb;

import __PKG__.R;

import java.io.*;
import java.math.BigInteger;
import java.net.*;
import java.nio.*;
import java.security.*;
import java.security.interfaces.RSAPublicKey;
import java.security.spec.*;

/** Small ADB client: connects to the box's own adbd on 127.0.0.1. */
public class Adb implements Closeable {
    public interface Encoder { String base64(byte[] b); }
    static final int CNXN=0x4e584e43, AUTH=0x48545541, OPEN=0x4e45504f, OKAY=0x59414b4f, CLSE=0x45534c43, WRTE=0x45545257;
    private static final byte[] SHA1_PREFIX={0x30,0x21,0x30,0x09,0x06,0x05,0x2b,0x0e,0x03,0x02,0x1a,0x05,0x00,0x04,0x14};

    private Socket socket;
    private DataInputStream in;
    private OutputStream out;
    private int nextId=1;

    static final class Msg { int cmd,a0,a1; byte[] data; }

    public static KeyPair loadOrCreateKey(File dir) throws Exception {
        File pr=new File(dir,"adbkey"), pu=new File(dir,"adbkey.pub");
        KeyFactory f=KeyFactory.getInstance("RSA");
        if(pr.exists()&&pu.exists())
            return new KeyPair(f.generatePublic(new X509EncodedKeySpec(read(pu))), f.generatePrivate(new PKCS8EncodedKeySpec(read(pr))));
        KeyPairGenerator g=KeyPairGenerator.getInstance("RSA");
        g.initialize(2048);
        KeyPair k=g.generateKeyPair();
        write(pr,k.getPrivate().getEncoded()); write(pu,k.getPublic().getEncoded());
        return k;
    }
    private static byte[] read(File f) throws IOException {
        DataInputStream s=new DataInputStream(new FileInputStream(f));
        try{ byte[] b=new byte[(int)f.length()]; s.readFully(b); return b; } finally{ s.close(); }
    }
    private static void write(File f,byte[] b) throws IOException {
        FileOutputStream s=new FileOutputStream(f);
        try{ s.write(b); } finally{ s.close(); }
    }

    /** Android's mincrypt RSAPublicKey layout. */
    static byte[] encodePublicKey(RSAPublicKey k){
        int words=64;
        BigInteger n=k.getModulus(), r32=BigInteger.ONE.shiftLeft(32);
        BigInteger n0inv=n.mod(r32).modInverse(r32).negate().mod(r32);
        BigInteger rr=BigInteger.ONE.shiftLeft(4096).mod(n);
        ByteBuffer b=ByteBuffer.allocate(524).order(ByteOrder.LITTLE_ENDIAN);
        b.putInt(words); b.putInt(n0inv.intValue());
        for(int i=0;i<words;i++) b.putInt(n.shiftRight(32*i).intValue());
        for(int i=0;i<words;i++) b.putInt(rr.shiftRight(32*i).intValue());
        b.putInt(k.getPublicExponent().intValue());
        return b.array();
    }

    public void connect(String host,int port, KeyPair key, Encoder enc) throws Exception {
        close();
        socket=new Socket();
        socket.connect(new InetSocketAddress(host,port),4000);
        socket.setSoTimeout(10000);
        in=new DataInputStream(new BufferedInputStream(socket.getInputStream()));
        out=socket.getOutputStream();
        send(CNXN,0x01000000,65536,"host::\0".getBytes("UTF-8"));
        boolean signed=false, offered=false;
        while(true){
            Msg m;
            try{ m=recv(); }catch(SocketTimeoutException waited){ if(offered) throw new IOException("İzin verilmedi"); throw waited; }
            if(m.cmd==CNXN){ max=Math.max(1024,Math.min(65536,m.a1)); socket.setSoTimeout(180000); return; }
            if(m.cmd!=AUTH) throw new IOException("Beklenmeyen yanıt");
            if(!signed){
                Signature s=Signature.getInstance("NONEwithRSA");
                s.initSign(key.getPrivate());
                s.update(SHA1_PREFIX); s.update(m.data);
                send(AUTH,2,0,s.sign()); signed=true;
            } else if(!offered){
                String pk=enc.base64(encodePublicKey((RSAPublicKey)key.getPublic()))+" tvboxclear\0";
                send(AUTH,3,0,pk.getBytes("UTF-8")); offered=true;
                socket.setSoTimeout(60000); // waiting for the person to press "allow" on screen
            } else throw new IOException("İzin verilmedi");
        }
    }

    public synchronized String shell(String command) throws IOException {
        if(socket==null) throw new IOException("Bağlantı yok");
        int local=nextId++;
        send(OPEN,local,0,("shell:"+command+"\0").getBytes("UTF-8"));
        ByteArrayOutputStream result=new ByteArrayOutputStream();
        while(true){
            Msg m=recv();
            if(m.a1!=local) continue;
            if(m.cmd==WRTE){ result.write(m.data); send(OKAY,local,m.a0,new byte[0]); }
            else if(m.cmd==CLSE){ send(CLSE,local,m.a0,new byte[0]); break; }
        }
        return result.toString("UTF-8").replace("\r","");
    }

    /* ---- file transfer (the "sync:" service) ---- */
    private int max=4096;
    private final class Sync {
        final int local=nextId++; int remote;
        private byte[] buf=new byte[0]; private int pos;
        Sync() throws IOException {
            if(socket==null) throw new IOException("Bağlantı yok");
            Adb.this.send(OPEN,local,0,"sync:\0".getBytes("UTF-8"));
            while(true){ Msg m=recv(); if(m.a1!=local) continue;
                if(m.cmd==OKAY){ remote=m.a0; return; }
                if(m.cmd==CLSE) throw new IOException("Dosya aktarımı açılamadı"); }
        }
        private void take(Msg m) throws IOException {
            if(m.cmd==CLSE) throw new IOException("Aktarım yarıda kesildi");
            if(m.cmd!=WRTE) return;
            byte[] n=new byte[buf.length-pos+m.data.length];
            System.arraycopy(buf,pos,n,0,buf.length-pos); System.arraycopy(m.data,0,n,buf.length-pos,m.data.length);
            buf=n; pos=0; Adb.this.send(OKAY,local,remote,new byte[0]);
        }
        void write(byte[] d,int len) throws IOException {
            for(int off=0;off<len;){
                int n=Math.min(max,len-off); byte[] c=new byte[n]; System.arraycopy(d,off,c,0,n);
                Adb.this.send(WRTE,local,remote,c); off+=n;
                while(true){ Msg m=recv(); if(m.a1!=local) continue; if(m.cmd==OKAY) break; take(m); }
            }
        }
        byte[] read(int n) throws IOException {
            while(buf.length-pos<n){ Msg m=recv(); if(m.a1==local) take(m); }
            byte[] r=new byte[n]; System.arraycopy(buf,pos,r,0,n); pos+=n; return r;
        }
        void request(String id,int len) throws IOException {
            byte[] h=ByteBuffer.allocate(8).order(ByteOrder.LITTLE_ENDIAN).put(id.getBytes("UTF-8")).putInt(len).array();
            write(h,8);
        }
        void done() throws IOException { Adb.this.send(CLSE,local,remote,new byte[0]); }
    }
    private static int le(byte[] b,int o){ return ByteBuffer.wrap(b,o,4).order(ByteOrder.LITTLE_ENDIAN).getInt(); }
    public synchronized long push(InputStream src,String path) throws IOException {
        Sync s=new Sync();
        byte[] spec=(path+",33188").getBytes("UTF-8");
        s.request("SEND",spec.length); s.write(spec,spec.length);
        byte[] chunk=new byte[65536-8]; long total=0; int n;
        while((n=src.read(chunk))>=0){
            if(n==0) continue;
            byte[] p=new byte[n+8];
            ByteBuffer.wrap(p).order(ByteOrder.LITTLE_ENDIAN).put("DATA".getBytes("UTF-8")).putInt(n).put(chunk,0,n);
            s.write(p,p.length); total+=n;
        }
        s.request("DONE",(int)(System.currentTimeMillis()/1000));
        byte[] r=s.read(8);
        if(!new String(r,0,4,"UTF-8").equals("OKAY")) throw new IOException("Dosya gönderilemedi: "+new String(s.read(Math.min(le(r,4),500)),"UTF-8"));
        s.done(); return total;
    }
    public synchronized long pull(String path,OutputStream dst) throws IOException {
        Sync s=new Sync();
        byte[] p=path.getBytes("UTF-8");
        s.request("RECV",p.length); s.write(p,p.length);
        long total=0;
        while(true){
            byte[] h=s.read(8); String id=new String(h,0,4,"UTF-8"); int len=le(h,4);
            if(id.equals("DONE")) break;
            if(!id.equals("DATA")||len<0||len>65536) throw new IOException("Dosya alınamadı");
            dst.write(s.read(len)); total+=len;
        }
        s.done(); return total;
    }

    private void send(int cmd,int a0,int a1,byte[] d) throws IOException {
        int sum=0; for(byte x:d) sum+=x&0xff;
        ByteBuffer b=ByteBuffer.allocate(24+d.length).order(ByteOrder.LITTLE_ENDIAN);
        b.putInt(cmd).putInt(a0).putInt(a1).putInt(d.length).putInt(sum).putInt(~cmd).put(d);
        out.write(b.array()); out.flush();
    }
    private Msg recv() throws IOException {
        byte[] h=new byte[24]; in.readFully(h);
        ByteBuffer b=ByteBuffer.wrap(h).order(ByteOrder.LITTLE_ENDIAN);
        Msg m=new Msg(); m.cmd=b.getInt(); m.a0=b.getInt(); m.a1=b.getInt();
        int len=b.getInt();
        if(len<0||len>1<<20) throw new IOException("Bozuk paket");
        m.data=new byte[len]; in.readFully(m.data);
        return m;
    }
    public boolean isOpen(){ return socket!=null&&!socket.isClosed(); }
    public void close(){ try{ if(socket!=null) socket.close(); }catch(IOException ignored){} socket=null; }
}
