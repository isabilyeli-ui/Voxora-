package __PKG__.tvb;

import __PKG__.R;

import android.app.*;
import android.content.*;
import android.graphics.*;
import android.os.*;
import android.view.*;
import android.widget.*;
import java.util.Calendar;

/** Counts the time the screen is on. When today's time is used up it covers the screen. */
public class Guard extends Service {
    private final Handler later=new Handler(); private View lock; private boolean warned;
    static SharedPreferences store(Context c){ return c.getSharedPreferences("guard",0); }
    static boolean needed(SharedPreferences r){ return r.getInt("limit",0)>0||r.getInt("from",-1)>=0||r.getInt("vol",0)>0; }
    static int minuteNow(){ Calendar c=Calendar.getInstance(); return c.get(Calendar.HOUR_OF_DAY)*60+c.get(Calendar.MINUTE); }
    /** At night (22:00-07:00) the volume is kept under the chosen percentage. */
    private void quiet(int percent){
        if(percent<=0||!Limit.inWindow(minuteNow(),22*60,7*60)) return;
        android.media.AudioManager a=(android.media.AudioManager)getSystemService(AUDIO_SERVICE);
        int most=Math.max(1,a.getStreamMaxVolume(android.media.AudioManager.STREAM_MUSIC)*percent/100);
        if(a.getStreamVolume(android.media.AudioManager.STREAM_MUSIC)>most)
            try{ a.setStreamVolume(android.media.AudioManager.STREAM_MUSIC,most,0); }catch(Exception ignored){}
    }
    static long today(){ Calendar c=Calendar.getInstance(); return c.get(Calendar.YEAR)*1000+c.get(Calendar.DAY_OF_YEAR); }
    static long[] read(Context c){ SharedPreferences s=store(c); return new long[]{s.getLong("day",0),s.getLong("used",0),s.getInt("limit",0),s.getInt("extra",0)}; }
    static void write(Context c,long[] v){ store(c).edit().putLong("day",v[0]).putLong("used",v[1]).putInt("limit",(int)v[2]).putInt("extra",(int)v[3]).commit(); }
    static void start(Context c){
        SharedPreferences r=store(c);
        if(!needed(r)) return;
        Intent i=new Intent(c,Guard.class);
        if(Build.VERSION.SDK_INT>=26) try{ Context.class.getMethod("startForegroundService",Intent.class).invoke(c,i); }catch(Exception ignored){}
        else c.startService(i);
    }
    private final Runnable tick=new Runnable(){ public void run(){
        SharedPreferences r=store(Guard.this);
        if(!needed(r)){ stopSelf(); return; }
        long[] s=read(Guard.this);
        boolean on=((PowerManager)getSystemService(POWER_SERVICE)).isInteractive();
        long left=Limit.left(s,today(),on&&s[2]>0?5:0);
        write(Guard.this,s);
        boolean lesson=Limit.inWindow(minuteNow(),r.getInt("from",-1),r.getInt("to",-1))&&System.currentTimeMillis()>r.getLong("skip",0);
        quiet(r.getInt("vol",0));
        if(lesson) block("Şimdi ders saati.\n\nDers bitince TV açılacak.");
        else if(s[2]>0&&left<=0) block("Bugünlük TV süresi doldu.\n\nYarın yine görüşürüz.");
        else {
            unblock();
            if(s[2]>0&&left<=300&&!warned){ warned=true; Toast.makeText(Guard.this,"TV süresi bitmek üzere: 5 dakika kaldı.",Toast.LENGTH_LONG).show(); }
            if(left>300) warned=false;
        }
        later.postDelayed(this,5000);
    }};
    private void block(String message){
        if(lock!=null){ ((TextView)lock).setText(message); return; }
        TextView t=new TextView(this){
            // a grown-up without the phone can hold Back for ten seconds
            private final Runnable open=new Runnable(){ public void run(){ long[] s=read(Guard.this); s[3]+=60; write(Guard.this,s); store(Guard.this).edit().putLong("skip",System.currentTimeMillis()+3600000).commit(); unblock(); }};
            @Override public boolean dispatchKeyEvent(KeyEvent e){
                if(e.getKeyCode()==KeyEvent.KEYCODE_BACK){
                    if(e.getAction()==KeyEvent.ACTION_DOWN&&e.getRepeatCount()==0) later.postDelayed(open,10000);
                    if(e.getAction()==KeyEvent.ACTION_UP) later.removeCallbacks(open);
                    return true;
                }
                int k=e.getKeyCode();
                return !(k==KeyEvent.KEYCODE_VOLUME_UP||k==KeyEvent.KEYCODE_VOLUME_DOWN);
            }
        };
        t.setText(message); t.setTextSize(40); t.setTextColor(Color.WHITE);
        t.setGravity(Gravity.CENTER); t.setBackgroundColor(0xfa0a1430); t.setFocusable(true); t.setFocusableInTouchMode(true);
        WindowManager.LayoutParams lp=new WindowManager.LayoutParams(-1,-1,Build.VERSION.SDK_INT>=26?2038:WindowManager.LayoutParams.TYPE_SYSTEM_ALERT,
            WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON,PixelFormat.TRANSLUCENT);
        try{ ((WindowManager)getSystemService(WINDOW_SERVICE)).addView(t,lp); lock=t; t.requestFocus(); }catch(Exception ignored){}
    }
    private void unblock(){
        if(lock==null) return;
        try{ ((WindowManager)getSystemService(WINDOW_SERVICE)).removeView(lock); }catch(Exception ignored){}
        lock=null;
    }
    @Override public IBinder onBind(Intent i){ return null; }
    @Override public int onStartCommand(Intent i,int f,int id){
        Notification.Builder b=new Notification.Builder(this);
        if(Build.VERSION.SDK_INT>=26) try{
            Class<?> c=Class.forName("android.app.NotificationChannel");
            Object ch=c.getConstructor(String.class,CharSequence.class,int.class).newInstance("sure","TV süresi",2);
            Object m=getSystemService(NOTIFICATION_SERVICE);
            NotificationManager.class.getMethod("createNotificationChannel",c).invoke(m,ch);
            Notification.Builder.class.getMethod("setChannelId",String.class).invoke(b,"sure");
        }catch(Exception ignored){}
        startForeground(3,b.setSmallIcon(R.mipmap.ic_launcher).setContentTitle("TV süresi sayılıyor").build());
        later.removeCallbacks(tick); later.post(tick);
        return START_STICKY;
    }
    @Override public void onDestroy(){ later.removeCallbacks(tick); unblock(); super.onDestroy(); }
}
