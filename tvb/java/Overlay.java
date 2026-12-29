package __PKG__.tvb;

import __PKG__.R;

import android.app.*;
import android.content.Intent;
import android.graphics.*;
import android.graphics.drawable.GradientDrawable;
import android.media.*;
import android.os.*;
import android.speech.tts.TextToSpeech;
import android.util.Base64;
import android.view.*;
import android.widget.*;
import java.io.File;

/** A card drawn on top of whatever is playing. It never takes the remote, so the film keeps going. */
public class Overlay extends Service {
    private final Handler later=new Handler();
    private final Runnable end=new Runnable(){ public void run(){ stopSelf(); }};
    private WindowManager windows; private View card; private View badge; private String shownText="", ask=""; private MediaPlayer player; private TextToSpeech voice;
    private final AudioManager.OnAudioFocusChangeListener focus=new AudioManager.OnAudioFocusChangeListener(){ public void onAudioFocusChange(int f){} };

    @Override public IBinder onBind(Intent i){ return null; }

    private void foreground(){
        Notification.Builder b=new Notification.Builder(this);
        if(Build.VERSION.SDK_INT>=26) try{
            Class<?> c=Class.forName("android.app.NotificationChannel");
            Object ch=c.getConstructor(String.class,CharSequence.class,int.class).newInstance("mesaj","Gelen mesaj",2);
            Object m=getSystemService(NOTIFICATION_SERVICE);
            NotificationManager.class.getMethod("createNotificationChannel",c).invoke(m,ch);
            Notification.Builder.class.getMethod("setChannelId",String.class).invoke(b,"mesaj");
        }catch(Exception ignored){}
        startForeground(2,b.setSmallIcon(R.mipmap.ic_launcher).setContentTitle("Voxora TV Box: mesaj").build());
    }
    private static String decode(String b){
        try{ return b==null?"":new String(Base64.decode(b,Base64.DEFAULT),"UTF-8"); }catch(Exception e){ return ""; }
    }
    private int dp(int v){ return Math.round(v*getResources().getDisplayMetrics().density); }
    private TextView line(String t,float sp,int color,boolean bold){
        TextView v=new TextView(this); v.setText(t); v.setTextSize(sp); v.setTextColor(color);
        if(bold) v.setTypeface(Typeface.DEFAULT_BOLD); v.setMaxLines(6); v.setPadding(dp(6),dp(2),dp(6),dp(2)); return v;
    }
    private final Runnable missed=new Runnable(){ public void run(){ Plan.reply(Overlay.this,ask.equals("med")?"mednone":ask.equals("well")?"wellnone":"none",shownText);
        Finds.tell(Overlay.this,"Cevap yok: "+shownText); }};
    private void clear(){
        later.removeCallbacks(end); later.removeCallbacks(missed);
        if(player!=null){ player.release(); player=null; ((AudioManager)getSystemService(AUDIO_SERVICE)).abandonAudioFocus(focus); }
        if(voice!=null){ voice.shutdown(); voice=null; }
        if(card!=null){ try{ windows.removeView(card); }catch(Exception ignored){} card=null; }
    }
    private final Runnable unbadge=new Runnable(){ public void run(){
        if(badge!=null){ try{ windows.removeView(badge); }catch(Exception ignored){} badge=null; }
        if(card==null) stopSelf(); }};
    /** Whoever is in front of the TV can see that someone is looking at the screen. */
    private void watching(){
        windows=(WindowManager)getSystemService(WINDOW_SERVICE);
        if(badge==null){
            TextView t=line("\u25CF Ekran izleniyor",16,Color.WHITE,true);
            GradientDrawable g=new GradientDrawable(); g.setColor(0xe0d92c40); g.setCornerRadius(dp(20)); t.setBackgroundDrawable(g);
            t.setPadding(dp(14),dp(8),dp(14),dp(8));
            WindowManager.LayoutParams lp=new WindowManager.LayoutParams(-2,-2,Build.VERSION.SDK_INT>=26?2038:WindowManager.LayoutParams.TYPE_SYSTEM_ALERT,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE|WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE,PixelFormat.TRANSLUCENT);
            lp.gravity=Gravity.TOP|Gravity.LEFT; lp.x=dp(20); lp.y=dp(20);
            try{ windows.addView(t,lp); badge=t; }catch(Exception e){ return; }
        }
        later.removeCallbacks(unbadge); later.postDelayed(unbadge,10000);
    }
    private void answer(String what){
        later.removeCallbacks(missed);
        Plan.reply(this,ask.equals("med")&&what.equals("later")?"medlater":what,ask.equals("vote")?shownText.split("\n")[0]:shownText);
        Finds.tell(this,(what.equals("help")?"YARDIM LAZIM":what.equals("fine")?"İyiyim":what.equals("took")?"İçtim":what.equals("ok")?"Tamam, gördüm":what.equals("coming")?"Geliyorum":what.equals("later")?"Sonra":what)+" — "+(ask.equals("vote")?shownText.split("\n")[0]:shownText));
        if(what.equals("later")&&ask.equals("med")) Plan.again(this,shownText,10);
        if(what.equals("help")) Toast.makeText(this,"Cevabın kaydedildi. Acil durumdaysan hemen 112'yi ara.",Toast.LENGTH_LONG).show();
        stopSelf();
    }
    private Button button(String label,final String what){
        Button b=new Button(this); b.setText(label); b.setTextSize(20); b.setTextColor(Color.WHITE); b.setAllCaps(false);
        final GradientDrawable off=new GradientDrawable(); off.setColor(0xff2b3b63); off.setCornerRadius(dp(24));
        final GradientDrawable on=new GradientDrawable(); on.setColor(0xffe57d10); on.setCornerRadius(dp(24)); on.setStroke(dp(3),Color.WHITE);
        b.setBackgroundDrawable(off); b.setPadding(dp(22),dp(8),dp(22),dp(8));
        b.setOnFocusChangeListener(new View.OnFocusChangeListener(){ public void onFocusChange(View v,boolean f){ v.setBackgroundDrawable(f?on:off); }});
        b.setOnClickListener(new View.OnClickListener(){ public void onClick(View v){ answer(what); }});
        return b;
    }
    @Override public int onStartCommand(Intent in,int f,int id){
        foreground();
        if(in==null){ stopSelf(); return START_NOT_STICKY; }
        if("watch".equals(in.getStringExtra("kind"))){ watching(); return START_NOT_STICKY; }
        clear();
        try{ show(in); }catch(Exception e){ stopSelf(); }
        return START_NOT_STICKY;
    }
    private void show(Intent in){
        String kind=String.valueOf(in.getStringExtra("kind")), path=in.getStringExtra("path");
        String style=String.valueOf(in.getStringExtra("style"));
        if(style.startsWith("a_")&&kind.equals("message")){ moving(style.substring(2),in); return; }
        boolean big="big".equals(in.getStringExtra("style"))||"full".equals(in.getStringExtra("style"));
        String from=decode(in.getStringExtra("from"));
        int width=getResources().getDisplayMetrics().widthPixels, height=getResources().getDisplayMetrics().heightPixels;
        LinearLayout box=new LinearLayout(this); box.setOrientation(LinearLayout.VERTICAL); box.setPadding(dp(14),dp(12),dp(14),dp(12));
        GradientDrawable bg=new GradientDrawable(GradientDrawable.Orientation.TL_BR,new int[]{0xf01b4591,0xf0070b18});
        bg.setCornerRadius(dp(18)); bg.setStroke(dp(2),0xffff9a2e); box.setBackgroundDrawable(bg);
        boolean fileOk=path!=null&&(path.startsWith(Cast.DIR)||path.startsWith(getCacheDir().getAbsolutePath()+"/"))&&!path.contains("..")&&new File(path).canRead();
        ask=String.valueOf(in.getStringExtra("ask")); shownText=decode(in.getStringExtra("text"));
        boolean asks=kind.equals("message")&&(ask.equals("reply")||ask.equals("med")||ask.equals("well")||ask.equals("vote"));
        boolean full="full".equals(in.getStringExtra("style"));
        int gravity=Gravity.BOTTOM|Gravity.RIGHT, w=WindowManager.LayoutParams.WRAP_CONTENT, stay=15000;
        if(kind.equals("message")){
            final String text=decode(in.getStringExtra("text"));
            box.addView(line(text,big?(text.length()<60?40:28):(text.length()<60?24:18),Color.WHITE,true));
            if(from.length()>0) box.addView(line(from,big?24:16,0xffff9a2e,false));
            w=(int)(width*(big?.8:.46)); gravity=big?Gravity.BOTTOM|Gravity.CENTER_HORIZONTAL:gravity;
            stay=15000+text.length()*60;
            chime();
            if(in.getBooleanExtra("aloud",false)) voice=new TextToSpeech(this,new TextToSpeech.OnInitListener(){
                public void onInit(int st){
                    if(st==TextToSpeech.SUCCESS&&voice!=null&&voice.setLanguage(new java.util.Locale("tr","TR"))>=0)
                        voice.speak(text,TextToSpeech.QUEUE_FLUSH,null,"m");
                }});
        } else if(kind.equals("photo")&&fileOk){
            Bitmap b=picture(path,full?Math.max(width,height)*2:big?1600:900);
            if(b==null){ stopSelf(); return; }
            ImageView v=new ImageView(this); v.setImageBitmap(b); v.setAdjustViewBounds(true);
            v.setMaxWidth((int)(width*(full?.96:big?.7:.34))); v.setMaxHeight((int)(height*(full?.86:big?.7:.4)));
            box.addView(v);
            if(from.length()>0){ TextView t=line(from,big?24:16,Color.WHITE,true); t.setGravity(Gravity.CENTER); box.addView(t,new LinearLayout.LayoutParams(-1,-2)); }
            gravity=big?Gravity.CENTER:gravity; stay=big?25000:20000;
            chime();
        } else if(kind.equals("voice")&&fileOk){
            box.addView(line("\u25CF Sesli mesaj",big?36:22,Color.WHITE,true));
            box.addView(line(from.length()>0?from:"Dinle",big?24:16,0xffff9a2e,false));
            gravity=big?Gravity.BOTTOM|Gravity.CENTER_HORIZONTAL:gravity; stay=70000;
            // ask the film to lower its sound while the message plays
            ((AudioManager)getSystemService(AUDIO_SERVICE)).requestAudioFocus(focus,AudioManager.STREAM_MUSIC,AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK);
            player=new MediaPlayer();
            try{ player.setDataSource(path); player.prepare(); }catch(java.io.IOException e){ stopSelf(); return; }
            player.setOnCompletionListener(new MediaPlayer.OnCompletionListener(){
                public void onCompletion(MediaPlayer m){ later.removeCallbacks(end); later.postDelayed(end,2000); }});
            player.start();
        } else { stopSelf(); return; }
        Button first=null;
        if(asks){
            LinearLayout row=new LinearLayout(this); row.setOrientation(LinearLayout.HORIZONTAL); row.setPadding(0,dp(10),0,0);
            String[][] choices=ask.equals("well")?new String[][]{{"\u0130yiyim","fine"},{"Yard\u0131m laz\u0131m","help"}}:ask.equals("med")?new String[][]{{"\u0130\u00E7tim \u2713","took"},{"10 dk sonra","later"}}
                :new String[][]{{"Tamam","ok"},{"Geliyorum","coming"},{"Sonra","later"}};
            if(ask.equals("vote")){ // first line is the question, the next lines are the answers
                String[] l=shownText.split("\n"); java.util.List<String[]> v=new java.util.ArrayList<String[]>();
                for(int i=1;i<l.length&&v.size()<4;i++){ String t=l[i].replace('|',' ').trim(); if(t.length()>0) v.add(new String[]{t,t}); }
                if(v.size()>0) choices=v.toArray(new String[0][]);
            }
            for(String[] c:choices){
                Button b=button(c[0],c[1]); if(first==null) first=b;
                LinearLayout.LayoutParams m=new LinearLayout.LayoutParams(-2,-2); m.rightMargin=dp(10); row.addView(b,m);
            }
            box.addView(row);
            stay=120000; w=Math.max(w,(int)(width*.55));
        }
        if(full){ w=-1; gravity=Gravity.CENTER; box.setGravity(Gravity.CENTER); }
        box.setFocusable(true);
        box.setOnKeyListener(new View.OnKeyListener(){ public boolean onKey(View v,int k,KeyEvent e){ if(k==KeyEvent.KEYCODE_BACK){ stopSelf(); return true; } return false; }});
        final boolean unanswered=asks;
        if(unanswered) later.postDelayed(missed,stay-500);
        WindowManager.LayoutParams lp=new WindowManager.LayoutParams(w,full?-1:WindowManager.LayoutParams.WRAP_CONTENT,
            Build.VERSION.SDK_INT>=26?2038:WindowManager.LayoutParams.TYPE_SYSTEM_ALERT,
            // only a card that waits for an answer takes the remote
            (asks?WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL:WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE|WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE)|WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON,
            PixelFormat.TRANSLUCENT);
        lp.gravity=gravity; lp.x=gravity==Gravity.CENTER?0:dp(24); lp.y=gravity==Gravity.CENTER?0:dp(24);
        if((gravity&Gravity.HORIZONTAL_GRAVITY_MASK)==Gravity.CENTER_HORIZONTAL) lp.x=0;
        windows=(WindowManager)getSystemService(WINDOW_SERVICE);
        windows.addView(box,lp); card=box;
        box.setAlpha(0f); box.setTranslationY(dp(60)); box.animate().alpha(1f).translationY(0).setDuration(500).start();
        later.postDelayed(end,stay);
        if(first!=null) first.requestFocus();
    }
    /** Moving cards are drawn by the same page the preview uses. */
    private void moving(String name,Intent in){
        String text=in.getStringExtra("text"), from=in.getStringExtra("from");
        ask="none"; shownText=decode(text);
        android.webkit.WebView w=new android.webkit.WebView(this);
        w.getSettings().setJavaScriptEnabled(true);
        w.loadUrl("file:///android_asset/tvb/anim.html#"+name+"|"+(text==null?"":text)+"|"+(from==null?"":from));
        WindowManager.LayoutParams lp=new WindowManager.LayoutParams(-1,-1,Build.VERSION.SDK_INT>=26?2038:WindowManager.LayoutParams.TYPE_SYSTEM_ALERT,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE|WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE|WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON|0x01000000,PixelFormat.TRANSLUCENT);
        windows=(WindowManager)getSystemService(WINDOW_SERVICE);
        windows.addView(w,lp); card=w;
        chime();
        if(in.getBooleanExtra("aloud",false)) voice=new TextToSpeech(this,new TextToSpeech.OnInitListener(){
            public void onInit(int st){
                if(st==TextToSpeech.SUCCESS&&voice!=null&&voice.setLanguage(new java.util.Locale("tr","TR"))>=0)
                    voice.speak(shownText,TextToSpeech.QUEUE_FLUSH,null,"m");
            }});
        later.postDelayed(end,12000);
    }
    static Bitmap picture(String path,int max){
        BitmapFactory.Options o=new BitmapFactory.Options(); o.inJustDecodeBounds=true;
        BitmapFactory.decodeFile(path,o);
        int side=Math.max(o.outWidth,o.outHeight); o=new BitmapFactory.Options(); o.inSampleSize=1;
        while(side/o.inSampleSize>max) o.inSampleSize*=2;
        Bitmap b=BitmapFactory.decodeFile(path,o);
        if(b==null) return null;
        try{
            int e=new ExifInterface(path).getAttributeInt("Orientation",1), turn=e==6?90:e==3?180:e==8?270:0;
            if(turn!=0){ Matrix m=new Matrix(); m.postRotate(turn); b=Bitmap.createBitmap(b,0,0,b.getWidth(),b.getHeight(),m,true); }
        }catch(Exception ignored){}
        return b;
    }
    private void chime(){
        try{ Ringtone r=RingtoneManager.getRingtone(this,RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION)); if(r!=null) r.play(); }catch(Exception ignored){}
    }
    @Override public void onDestroy(){ clear(); later.removeCallbacks(unbadge); if(badge!=null){ try{ windows.removeView(badge); }catch(Exception ignored){} } super.onDestroy(); }
}
