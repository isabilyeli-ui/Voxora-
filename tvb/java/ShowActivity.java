package __PKG__.tvb;

import __PKG__.R;

import android.app.Activity;
import android.content.Intent;
import android.graphics.*;
import android.media.*;
import android.net.Uri;
import android.os.*;
import android.speech.tts.TextToSpeech;
import android.util.Base64;
import android.view.*;
import android.widget.*;
import java.io.File;

/** Full screen message, photo, video or sound. Started only over ADB (protected by a shell-only permission). */
public class ShowActivity extends Activity {
    private final Handler later=new Handler();
    private final Runnable end=new Runnable(){ public void run(){ finish(); }};
    private TextToSpeech voice; private VideoView player; private long shownAt;
    private Runnable tick; private String urgent=null;

    @Override protected void onCreate(Bundle s){
        super.onCreate(s);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN|WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
            |WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON|WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED);
        show(getIntent());
    }
    @Override protected void onNewIntent(Intent i){ super.onNewIntent(i); setIntent(i); show(i); }
    private static String decode(String b){
        try{ return b==null?"":new String(Base64.decode(b,Base64.DEFAULT),"UTF-8"); }catch(Exception e){ return ""; }
    }
    private TextView line(String t,float sp,int color){
        TextView v=new TextView(this); v.setText(t); v.setTextSize(sp); v.setTextColor(color);
        v.setGravity(Gravity.CENTER); v.setPadding(40,16,40,16); return v;
    }
    private void stop(){
        later.removeCallbacks(end); if(tick!=null){ later.removeCallbacks(tick); tick=null; } urgent=null;
        if(player!=null){ player.stopPlayback(); player=null; }
        if(voice!=null){ voice.shutdown(); voice=null; }
    }
    private void show(Intent in){
        stop(); shownAt=SystemClock.uptimeMillis();
        String kind=String.valueOf(in.getStringExtra("kind")), path=in.getStringExtra("path");
        FrameLayout root=new FrameLayout(this); root.setBackgroundColor(Color.BLACK);
        LinearLayout box=new LinearLayout(this); box.setOrientation(LinearLayout.VERTICAL); box.setGravity(Gravity.CENTER);
        FrameLayout.LayoutParams full=new FrameLayout.LayoutParams(-1,-1,Gravity.CENTER);
        boolean fileOk=path!=null&&path.startsWith(Cast.DIR)&&!path.contains("..")&&new File(path).canRead();
        long stay=120000;
        if(kind.equals("message")){
            root.setBackgroundColor(0xff0a1430);
            final String text=decode(in.getStringExtra("text")), from=decode(in.getStringExtra("from"));
            box.addView(line(text,text.length()<40?64:text.length()<120?44:30,Color.WHITE));
            if(from.length()>0) box.addView(line(from,30,0xffff9a2e));
            chime();
            if(in.getBooleanExtra("aloud",false)) voice=new TextToSpeech(this,new TextToSpeech.OnInitListener(){
                public void onInit(int st){
                    if(st==TextToSpeech.SUCCESS&&voice!=null&&voice.setLanguage(new java.util.Locale("tr","TR"))>=0)
                        voice.speak(text,TextToSpeech.QUEUE_FLUSH,null,"m");
                }});
        } else if(kind.equals("urgent")){
            final String text=decode(in.getStringExtra("text")), from=decode(in.getStringExtra("from"));
            urgent=text;
            box.addView(line("ACİL",40,Color.WHITE));
            box.addView(line(text,text.length()<40?64:36,Color.WHITE));
            if(from.length()>0) box.addView(line(from,30,Color.WHITE));
            final FrameLayout flash=root; flash.setBackgroundColor(0xffd10f22);
            voice=new TextToSpeech(this,new TextToSpeech.OnInitListener(){
                public void onInit(int st){
                    if(st==TextToSpeech.SUCCESS&&voice!=null&&voice.setLanguage(new java.util.Locale("tr","TR"))>=0)
                        voice.speak("Acil. "+text,TextToSpeech.QUEUE_FLUSH,null,"m");
                }});
            tick=new Runnable(){ int n=0; public void run(){
                flash.setBackgroundColor(n%2==0?0xffd10f22:0xff5a0008);
                if(n%8==0) chime();
                n++; later.postDelayed(this,700); }};
            tick.run(); stay=600000;
        } else if(kind.equals("slides")){
            final File[] all=path!=null&&path.startsWith(Cast.DIR)&&!path.contains("..")?new File(path).listFiles():null;
            if(all==null||all.length==0) box.addView(line("Gösterilecek fotoğraf yok",36,Color.WHITE));
            else {
                java.util.Arrays.sort(all);
                final ImageView v=new ImageView(this); v.setScaleType(ImageView.ScaleType.FIT_CENTER); root.addView(v,full);
                tick=new Runnable(){ int n=0; public void run(){
                    Bitmap b=Overlay.picture(all[n++%all.length].getAbsolutePath(),1920);
                    if(b!=null){ v.setImageBitmap(b); v.setAlpha(0f); v.animate().alpha(1f).setDuration(900).start(); }
                    later.postDelayed(this,7000); }};
                tick.run();
            }
            stay=0;
        } else if(kind.equals("board")){
            root.setBackgroundColor(0xff0a1430);
            box.addView(line("Aile panosu",44,0xffff9a2e));
            String t=decode(getSharedPreferences("board",0).getString("t",""));
            box.addView(line(t.length()>0?t:"Pano boş",t.length()<200?34:24,Color.WHITE));
            stay=600000;
        } else if(!fileOk){
            box.addView(line("Dosya açılamadı",36,Color.WHITE));
        } else if(kind.equals("photo")){
            BitmapFactory.Options o=new BitmapFactory.Options(); o.inJustDecodeBounds=true;
            BitmapFactory.decodeFile(path,o);
            int w=o.outWidth, h=o.outHeight; o=new BitmapFactory.Options(); o.inSampleSize=1;
            while(Math.max(w,h)/o.inSampleSize>2560) o.inSampleSize*=2;
            Bitmap b=BitmapFactory.decodeFile(path,o);
            if(b==null) box.addView(line("Bu fotoğraf türü gösterilemiyor",36,Color.WHITE));
            else {
                int turn=0;
                try{ int e=new ExifInterface(path).getAttributeInt("Orientation",1); turn=e==6?90:e==3?180:e==8?270:0; }catch(Exception ignored){}
                if(turn!=0){ Matrix m=new Matrix(); m.postRotate(turn); b=Bitmap.createBitmap(b,0,0,b.getWidth(),b.getHeight(),m,true); }
                ImageView v=new ImageView(this); v.setImageBitmap(b); v.setScaleType(ImageView.ScaleType.FIT_CENTER);
                root.addView(v,full);
            }
            stay=600000; chime();
        } else {
            if(!kind.equals("video")){
                root.setBackgroundColor(0xff0a1430);
                box.addView(line(kind.equals("voice")?"Sesli mesaj":"Müzik",48,Color.WHITE));
            }
            player=new VideoView(this);
            root.addView(player,new FrameLayout.LayoutParams(kind.equals("video")?-1:1,kind.equals("video")?-1:1,Gravity.CENTER));
            player.setVideoURI(Uri.fromFile(new File(path)));
            player.setOnCompletionListener(new MediaPlayer.OnCompletionListener(){
                public void onCompletion(MediaPlayer m){ later.postDelayed(end,3000); }});
            player.start();
            stay=0;
        }
        TextView hint=line("Kapatmak için Tamam veya Geri tuşuna bas",16,0xffaab6d3);
        hint.setShadowLayer(8,0,0,Color.BLACK);
        root.addView(box,full);
        root.addView(hint,new FrameLayout.LayoutParams(-1,-2,Gravity.BOTTOM));
        setContentView(root);
        if(stay>0) later.postDelayed(end,stay);
    }
    private void chime(){
        try{ Ringtone r=RingtoneManager.getRingtone(this,RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION)); if(r!=null) r.play(); }catch(Exception ignored){}
    }
    private void close(){
        if(SystemClock.uptimeMillis()-shownAt<=800) return;
        if(urgent!=null){ Plan.reply(this,"ok",urgent); urgent=null; }
        finish();
    }
    @Override public boolean dispatchKeyEvent(KeyEvent e){
        int k=e.getKeyCode();
        if(k==KeyEvent.KEYCODE_DPAD_CENTER||k==KeyEvent.KEYCODE_ENTER||k==KeyEvent.KEYCODE_BACK){
            if(e.getAction()==KeyEvent.ACTION_UP) close();
            return true;
        }
        return super.dispatchKeyEvent(e);
    }
    @Override public boolean dispatchTouchEvent(MotionEvent e){ if(e.getAction()==MotionEvent.ACTION_UP) close(); return true; }
    @Override protected void onDestroy(){ stop(); super.onDestroy(); }
}
