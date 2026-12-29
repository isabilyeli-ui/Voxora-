package __PKG__.tvb;

import __PKG__.R;

import android.app.*;
import android.content.Intent;
import android.media.*;
import android.os.*;
import java.io.*;
import java.net.*;

/** On the phone: waits for the TV to say "ring", then rings loudly for half a minute. */
public class Finds extends Service {
    static final int PORT=8776;
    static volatile boolean on;
    private ServerSocket server; private Ringtone ring; private final Handler later=new Handler();
    private final Runnable quiet=new Runnable(){ public void run(){ if(ring!=null) ring.stop(); ring=null; }};
    @Override public IBinder onBind(Intent i){ return null; }
    @Override public int onStartCommand(Intent in,int f,int id){
        Notification.Builder b=new Notification.Builder(this);
        if(Build.VERSION.SDK_INT>=26) try{
            Class<?> c=Class.forName("android.app.NotificationChannel");
            Object ch=c.getConstructor(String.class,CharSequence.class,int.class).newInstance("bul","Telefon bulucu",2);
            Object m=getSystemService(NOTIFICATION_SERVICE);
            NotificationManager.class.getMethod("createNotificationChannel",c).invoke(m,ch);
            Notification.Builder.class.getMethod("setChannelId",String.class).invoke(b,"bul");
        }catch(Exception ignored){}
        PendingIntent open=PendingIntent.getActivity(this,0,new Intent(this,TvbActivity.class),PendingIntent.FLAG_UPDATE_CURRENT|0x04000000);
        startForeground(4,b.setSmallIcon(R.mipmap.ic_launcher).setContentTitle(Screen.isOn(this)?"Ekran modu açık: kart gelebilir":"TV bağlantısı açık: bildirim ve telefon bulucu").setContentText(Screen.isOn(this)?"Kapatmak için dokun":"Susturmak için dokun").setContentIntent(open).build());
        // keep Wi-Fi awake while this device is waiting as a screen
        if(Screen.isOn(this)&&lock==null) try{ lock=((android.net.wifi.WifiManager)getApplicationContext().getSystemService(WIFI_SERVICE)).createWifiLock(3,"ekran"); lock.acquire(); }catch(Exception ignored){}
        if(!Screen.isOn(this)&&lock!=null){ lock.release(); lock=null; }
        if(server==null) try{
            server=new ServerSocket(PORT); on=true; live=this;
            new Thread(){ public void run(){ listen(server); }}.start();
        }catch(IOException e){ stopSelf(); }
        return START_STICKY;
    }
    private void listen(ServerSocket s){
        while(!s.isClosed()){
            try{
                Socket c=s.accept();
                try{
                    c.setSoTimeout(3000);
                    String from=c.getInetAddress().getHostAddress();
                    InputStream in=new BufferedInputStream(c.getInputStream());
                    String line=Screen.line(in);
                    String key=getSharedPreferences("s",0).getString("findkey","-");
                    if(App.validHost(from)&&("WHO".equals(line)||"HELLO".equals(line))&&Screen.isOn(this)){
                        if("HELLO".equals(line)) later.post(new Runnable(){ public void run(){ showCode(); }});
                        c.getOutputStream().write(("SCREEN "+Build.MODEL+"\n").getBytes("UTF-8"));
                    } else if(App.validHost(from)&&line!=null&&line.startsWith("PUSH ")&&Screen.isOn(this)){
                        String[] p=line.split(" ");
                        String answer=Screen.check(p,getSharedPreferences("s",0).getString("screencode",""));
                        if("OK".equals(answer)&&!p[2].equals("test")&&Build.VERSION.SDK_INT>=23&&!android.provider.Settings.canDrawOverlays(Finds.this)) answer="PERM";
                        if("OK".equals(answer)){ c.setSoTimeout(30000); Screen.receive(this,from,p,in); }
                        c.getOutputStream().write(((answer==null?"NO":answer)+"\n").getBytes("UTF-8"));
                    } else if(App.validHost(from)&&line!=null&&line.startsWith("NOTE "+key+" ")&&line.length()<2000){
                        final String text=new String(android.util.Base64.decode(line.substring(key.length()+6),0),"UTF-8");
                        later.post(new Runnable(){ public void run(){ note(text); }}); c.getOutputStream().write("OK\n".getBytes("UTF-8"));
                    } else if(App.validHost(from)&&("RING "+key).equals(line)){ later.post(new Runnable(){ public void run(){ ring(); }}); c.getOutputStream().write("OK\n".getBytes("UTF-8")); }
                } finally{ c.close(); }
            }catch(Exception ignored){}
        }
    }
    private long shown;
    /** Another device picked this screen: the pairing code appears here, where only people in the room can read it. */
    private void showCode(){
        if(System.currentTimeMillis()-shown<8000) return;
        shown=System.currentTimeMillis();
        String code=getSharedPreferences("s",0).getString("screencode","");
        if(Build.VERSION.SDK_INT>=23&&!android.provider.Settings.canDrawOverlays(this)){ android.widget.Toast.makeText(this,"E\u015fle\u015fme kodu: "+code,android.widget.Toast.LENGTH_LONG).show(); return; }
        try{ Screen.start(this,new Intent(this,Overlay.class).putExtra("kind","message").putExtra("style","big")
            .putExtra("text",android.util.Base64.encodeToString(("E\u015fle\u015fme kodu: "+code).getBytes("UTF-8"),android.util.Base64.NO_WRAP))); }catch(Exception ignored){}
    }
    private android.net.wifi.WifiManager.WifiLock lock;
    /** An answer from the TV, as a notification with sound. */
    private void note(String text){
        NotificationManager m=(NotificationManager)getSystemService(NOTIFICATION_SERVICE);
        Notification.Builder b=new Notification.Builder(this);
        if(Build.VERSION.SDK_INT>=26) try{
            Class<?> c=Class.forName("android.app.NotificationChannel");
            Object ch=c.getConstructor(String.class,CharSequence.class,int.class).newInstance("cevap","TV cevapları",4);
            NotificationManager.class.getMethod("createNotificationChannel",c).invoke(m,ch);
            Notification.Builder.class.getMethod("setChannelId",String.class).invoke(b,"cevap");
        }catch(Exception ignored){}
        PendingIntent open=PendingIntent.getActivity(this,0,new Intent(this,TvbActivity.class),PendingIntent.FLAG_UPDATE_CURRENT|0x04000000);
        m.notify((int)(System.currentTimeMillis()%100000)+10,b.setSmallIcon(R.mipmap.ic_launcher).setContentTitle("TV’den cevap").setContentText(text)
            .setContentIntent(open).setAutoCancel(true).setDefaults(Notification.DEFAULT_ALL).build());
    }
    private void ring(){
        quiet.run(); later.removeCallbacks(quiet);
        ring=RingtoneManager.getRingtone(this,RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM));
        if(ring==null) return;
        ring.setStreamType(AudioManager.STREAM_ALARM); ring.play();
        later.postDelayed(quiet,30000);
    }
    static volatile Finds live;
    static void silence(){ Finds f=live; if(f!=null){ f.later.removeCallbacks(f.quiet); f.quiet.run(); } }
    @Override public void onDestroy(){ on=false; live=null; quiet.run(); if(lock!=null){ lock.release(); lock=null; } try{ if(server!=null) server.close(); }catch(IOException ignored){} super.onDestroy(); }
    /** On the TV: tells the registered phone what was answered. Does nothing if no phone asked for it. */
    static void tell(android.content.Context c,String text){
        android.content.SharedPreferences s=c.getSharedPreferences("phone",0);
        final String ip=s.getString("ip",""), key=s.getString("key","");
        if(ip.length()==0) return;
        try{
            final String m="NOTE "+key+" "+android.util.Base64.encodeToString(text.getBytes("UTF-8"),android.util.Base64.NO_WRAP);
            new Thread(){ public void run(){ send(ip,m); }}.start();
        }catch(java.io.UnsupportedEncodingException ignored){}
    }
    /** Called on the TV. */
    static boolean call(String ip,String key){ return send(ip,"RING "+key); }
    static boolean send(String ip,String message){
        try{
            Socket s=new Socket();
            try{
                s.connect(new InetSocketAddress(ip,PORT),4000); s.setSoTimeout(4000);
                s.getOutputStream().write((message+"\n").getBytes("UTF-8"));
                return "OK".equals(new BufferedReader(new InputStreamReader(s.getInputStream(),"UTF-8")).readLine());
            } finally{ s.close(); }
        }catch(IOException e){ return false; }
    }
}
