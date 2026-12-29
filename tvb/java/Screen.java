package __PKG__.tvb;

import __PKG__.R;

import android.content.Context;
import android.content.Intent;
import android.os.Build;
import java.io.*;
import java.net.*;

/** A tablet or second phone used as a screen: another device with this app sends cards to it over the home network. */
public class Screen {
    static final int LIMIT=40*1000*1000;
    private static int wrong; private static long blockedUntil;

    /** Sender side. Returns OK, CODE, WAIT, PERM, BIG or OFF. file may be null (a text card or a test). */
    static String push(String ip,String code,String kind,String style,String ask,boolean aloud,String text64,String from64,byte[] file,String replyKey){
        if(!App.validHost(ip)) return "OFF";
        try{
            Socket s=new Socket();
            try{
                s.connect(new InetSocketAddress(ip,Finds.PORT),4000); s.setSoTimeout(30000);
                OutputStream o=new BufferedOutputStream(s.getOutputStream());
                String head="PUSH "+code+" "+kind+" "+style+" "+ask+" "+(aloud?1:0)+" "+dash(text64)+" "+dash(from64)+" "+(file==null?0:file.length)+" "+dash(replyKey)+"\n";
                o.write(head.getBytes("UTF-8"));
                if(file!=null) o.write(file);
                o.flush();
                String r=line(s.getInputStream());
                return r==null?"OFF":r;
            } finally{ s.close(); }
        }catch(IOException e){ return "OFF"; }
    }
    private static String dash(String s){ return s==null||s.length()==0?"-":s; }
    static String line(InputStream in) throws IOException {
        ByteArrayOutputStream b=new ByteArrayOutputStream(); int c;
        while((c=in.read())>=0&&c!='\n'){ b.write(c); if(b.size()>4000) return null; }
        return b.size()==0&&c<0?null:b.toString("UTF-8");
    }

    /** Receiver side: checks the code and the header. null means the header is not acceptable. */
    static synchronized String check(String[] p,String code){
        if(System.currentTimeMillis()<blockedUntil) return "WAIT";
        if(p.length!=10||code.length()<6) return null;
        if(!p[1].equals(code)){ // guessing the code is stopped for ten minutes
            if(++wrong>=8){ wrong=0; blockedUntil=System.currentTimeMillis()+600000L; }
            return "CODE";
        }
        wrong=0;
        if(!p[2].matches("test|message|photo|voice")||!p[3].matches("corner|big|full|a_(party|balloon|love|fire|road|alert|type)")||!p[4].matches("none|reply|med|well|vote")||!p[5].matches("[01]")
            ||!p[6].matches("-|[A-Za-z0-9+/=]{1,2000}")||!p[7].matches("-|[A-Za-z0-9+/=]{1,200}")||!p[8].matches("[0-9]{1,9}")||!p[9].matches("-|[0-9a-f]{32}")) return null;
        if(Integer.parseInt(p[8])>LIMIT) return "BIG";
        return "OK";
    }
    static void receive(Context c,String from,String[] p,InputStream in) throws IOException {
        int length=Integer.parseInt(p[8]);
        File file=null;
        if(length>0){
            file=new File(c.getCacheDir(),p[2].equals("voice")?"gelen.m4a":"gelen.img");
            OutputStream o=new FileOutputStream(file);
            try{
                byte[] buf=new byte[65536];
                while(length>0){ int n=in.read(buf,0,Math.min(buf.length,length)); if(n<0) throw new EOFException(); o.write(buf,0,n); length-=n; }
            } finally{ o.close(); }
        }
        // answers go back to whoever sent this card
        c.getSharedPreferences("phone",0).edit().putString("ip",p[9].equals("-")?"":from).putString("key",p[9]).commit();
        if(p[2].equals("test")) return;
        Intent i=new Intent(c,Overlay.class).putExtra("kind",p[2]).putExtra("style",p[3]).putExtra("ask",p[4]).putExtra("aloud",p[5].equals("1"));
        if(!p[6].equals("-")) i.putExtra("text",p[6]);
        if(!p[7].equals("-")) i.putExtra("from",p[7]);
        if(file!=null) i.putExtra("path",file.getAbsolutePath());
        start(c,i);
    }
    static void start(Context c,Intent i){
        if(Build.VERSION.SDK_INT>=26) try{ Context.class.getMethod("startForegroundService",Intent.class).invoke(c,i); return; }catch(Exception ignored){}
        c.startService(i);
    }
    static boolean isOn(Context c){ return c.getSharedPreferences("s",0).getBoolean("screen",false); }
}
