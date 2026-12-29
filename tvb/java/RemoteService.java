package __PKG__.tvb;

import __PKG__.R;

import android.app.*;
import android.content.*;
import android.os.*;
import java.io.*;
import java.net.*;
import java.security.SecureRandom;
import java.util.*;

/** Small web server so a phone on the same Wi-Fi can act as a remote. Off unless switched on. */
public class RemoteService extends Service {
    static volatile String pin=null;
    private ServerSocket server; private int wrong=0;

    static String address(){
        String home=Net.ip(); if(home.length()>0) return "http://"+home+":8775";
        try{
            for(NetworkInterface n:Collections.list(NetworkInterface.getNetworkInterfaces()))
                for(InetAddress a:Collections.list(n.getInetAddresses()))
                    if(a instanceof Inet4Address&&a.isSiteLocalAddress()) return "http://"+a.getHostAddress()+":8775";
        }catch(SocketException ignored){}
        return "";
    }
    @Override public IBinder onBind(Intent i){ return null; }
    @Override public int onStartCommand(Intent i,int f,int id){
        if(server!=null) return START_NOT_STICKY;
        Notification.Builder b=new Notification.Builder(this);
        if(Build.VERSION.SDK_INT>=26){
            // Channel API is newer than the compile platform, so it is reached by reflection.
            try{
                Class<?> c=Class.forName("android.app.NotificationChannel");
                Object ch=c.getConstructor(String.class,CharSequence.class,int.class).newInstance("kumanda","Telefon kumandası",2);
                NotificationManager m=(NotificationManager)getSystemService(NOTIFICATION_SERVICE);
                NotificationManager.class.getMethod("createNotificationChannel",c).invoke(m,ch);
                Notification.Builder.class.getMethod("setChannelId",String.class).invoke(b,"kumanda");
            }catch(Exception ignored){}
        }
        startForeground(1,b.setSmallIcon(R.mipmap.ic_launcher).setContentTitle("Telefon kumandası açık").build());
        try{ server=new ServerSocket(8775); }catch(IOException e){ stopSelf(); return START_NOT_STICKY; }
        pin=String.format(Locale.US,"%06d",new SecureRandom().nextInt(1000000));
        new Thread(){ public void run(){ serve(); }}.start();
        return START_NOT_STICKY;
    }
    private void serve(){
        ServerSocket s=server;
        while(!s.isClosed()){
            Socket c=null;
            try{ c=s.accept(); c.setSoTimeout(4000); handle(c); }
            catch(Exception ignored){}
            finally{ try{ if(c!=null) c.close(); }catch(IOException ignored){} }
        }
    }
    private void handle(Socket c) throws Exception {
        InetAddress from=c.getInetAddress();
        if(!from.isSiteLocalAddress()&&!from.isLoopbackAddress()) return;
        InputStream in=c.getInputStream();
        String first=line(in); int length=0; String h;
        while((h=line(in)).length()>0)
            if(h.toLowerCase(Locale.US).startsWith("content-length:")) length=Integer.parseInt(h.substring(15).trim());
        if(first.startsWith("GET / ")){
            InputStream a=getAssets().open("tvb/remote.html");
            ByteArrayOutputStream o=new ByteArrayOutputStream(); byte[] buf=new byte[4096]; int n;
            while((n=a.read(buf))>0) o.write(buf,0,n);
            a.close(); reply(c,"200 OK","text/html; charset=utf-8",o.toByteArray()); return;
        }
        if(!first.startsWith("POST /k ")||length<0||length>600){ reply(c,"404 Not Found","text/plain",new byte[0]); return; }
        byte[] body=new byte[length]; new DataInputStream(in).readFully(body);
        Map<String,String> q=new HashMap<String,String>();
        for(String part:new String(body,"UTF-8").split("&")){
            int i=part.indexOf('=');
            if(i>0) q.put(part.substring(0,i),URLDecoder.decode(part.substring(i+1),"UTF-8"));
        }
        if(pin==null||!pin.equals(q.get("pin"))){
            reply(c,"403 Forbidden","text/plain",new byte[0]);
            if(++wrong>=8) stopSelf();
            return;
        }
        String cmd=Keys.command(q.get("k"),q.get("text"));
        if(cmd!=null) App.shell(this,cmd);
        reply(c,cmd!=null?"200 OK":"400 Bad Request","text/plain",new byte[0]);
    }
    private static String line(InputStream in) throws IOException {
        StringBuilder b=new StringBuilder(); int x;
        while((x=in.read())>=0&&x!='\n'){ if(x!='\r') b.append((char)x); if(b.length()>2000) throw new IOException(); }
        return b.toString();
    }
    private static void reply(Socket c,String status,String type,byte[] b) throws IOException {
        OutputStream o=c.getOutputStream();
        o.write(("HTTP/1.1 "+status+"\r\nContent-Type: "+type+"\r\nContent-Length: "+b.length+"\r\nConnection: close\r\n\r\n").getBytes("US-ASCII"));
        o.write(b); o.flush();
    }
    @Override public void onDestroy(){
        pin=null;
        try{ if(server!=null) server.close(); }catch(IOException ignored){}
        server=null;
    }
}
