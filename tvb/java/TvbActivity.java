package __PKG__.tvb;

import __PKG__.R;

import android.app.Activity;
import android.content.Intent;
import android.os.*;
import android.webkit.*;
import java.util.concurrent.*;

public class TvbActivity extends Activity {
    private WebView web;
    private android.speech.tts.TextToSpeech voice; private boolean voiceReady;
    private final ExecutorService work=Executors.newSingleThreadExecutor();
    private int pickId; private String pickKind="";
    private int saveId; private String savePath="";
    private android.media.MediaRecorder recorder; private long recordStart;

    @Override protected void onCreate(Bundle s){
        super.onCreate(s);
        if(App.isTv(this)){
            setRequestedOrientation(android.content.pm.ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE);
            getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_FULLSCREEN);
        } else setRequestedOrientation(android.content.pm.ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
        web=new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setUseWideViewPort(true);
        web.getSettings().setLoadWithOverviewMode(true);
        web.getSettings().setSupportZoom(false); web.getSettings().setBuiltInZoomControls(false); web.getSettings().setTextZoom(100);
        web.setOnLongClickListener(new android.view.View.OnLongClickListener(){ public boolean onLongClick(android.view.View v){ return true; }}); // no copy/paste menu
        web.setLongClickable(false); web.setHapticFeedbackEnabled(true); web.setVerticalScrollBarEnabled(false);
        web.setBackgroundColor(0xff0b0d12);
        web.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView v,String u){ return true; } // only the bundled screen
        });
        web.addJavascriptInterface(new Bridge(),"Native");
        setContentView(web);
        voice=new android.speech.tts.TextToSpeech(this,new android.speech.tts.TextToSpeech.OnInitListener(){
            public void onInit(int status){
                if(status==android.speech.tts.TextToSpeech.SUCCESS)
                    voiceReady=voice.setLanguage(new java.util.Locale("tr","TR"))>=0;
            }});
        take(getIntent());
        web.loadUrl("file:///android_asset/tvb/index.html");
        web.requestFocus();
        if(Screen.isOn(this)||!App.isTv(this)&&getSharedPreferences("s",0).getBoolean("finder",false)) startFinder(true);
        if(App.isTv(this)) Watch.schedule(this);
    }
    class Bridge {
        @JavascriptInterface public void close(){ runOnUiThread(new Runnable(){ public void run(){ finish(); }}); }
        @JavascriptInterface public boolean tv(){ return App.isTv(TvbActivity.this); }
        @JavascriptInterface public String host(){ return getSharedPreferences("s",0).getString("host",""); }
        @JavascriptInterface public boolean speak(String text){
            if(!voiceReady) return false;
            voice.speak(text,android.speech.tts.TextToSpeech.QUEUE_FLUSH,null,"m"); return true;
        }
        @JavascriptInterface public void buzz(){
            web.post(new Runnable(){ public void run(){ web.performHapticFeedback(android.view.HapticFeedbackConstants.VIRTUAL_KEY); }});
        }
        @JavascriptInterface public String info(){ return Info.json(TvbActivity.this); }
        @JavascriptInterface public void call(final int id,final String action,final String arg){
            if(action.equals("pick")||action.equals("rec")||action.equals("save")||action.equals("share")||action.equals("when")||action.equals("listen")||action.equals("satopen"))
                runOnUiThread(new Runnable(){ public void run(){ onScreen(id,action,arg); }});
            else run(id,new Job(){ public String go() throws Exception { return handle(action,arg); }});
        }
    }
    interface Job { String go() throws Exception; }
    private void run(final int id,final Job job){
        work.execute(new Runnable(){ public void run(){
            String out;
            try{ out=job.go(); }
            catch(Exception e){ App.reset();
                String ip=RemoteService.address().replace("http://","").replace(":8775","");
                String tv=App.isTv(TvbActivity.this)?"127.0.0.1":getSharedPreferences("s",0).getString("host","");
                out=Diag.explain(e,ip.matches("[0-9.]+")&&!ip.startsWith("127.")?ip:"",tv); }
            reply(id,out);
        }});
    }
    private void reply(int id,String out){
        final String js="window._reply("+id+","+out+")";
        runOnUiThread(new Runnable(){ public void run(){ web.evaluateJavascript(js,null); }});
    }
    /** Things that need the screen: file chooser, microphone, save dialog, share. */
    private void onScreen(int id,String action,String arg){
        try{
            if(action.equals("pick")){
                if(pickId!=0) reply(pickId,"{\"cancel\":true}");
                pickId=id; pickKind=arg;
                String type=arg.equals("photo")||arg.equals("myphoto")?"image/*":arg.equals("video")?"video/*":arg.equals("audio")?"audio/*":"*/*";
                Intent choose=new Intent(Intent.ACTION_GET_CONTENT).setType(type).addCategory(Intent.CATEGORY_OPENABLE);
                if(arg.equals("slides")||arg.equals("frame")) choose.setType("image/*").putExtra(Intent.EXTRA_ALLOW_MULTIPLE,true);
                startActivityForResult(choose,1);
            } else if(action.equals("save")){
                if(saveId!=0) reply(saveId,"{\"cancel\":true}");
                saveId=id; savePath=arg;
                startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).setType("*/*").addCategory(Intent.CATEGORY_OPENABLE)
                    .putExtra(Intent.EXTRA_TITLE,arg.substring(arg.lastIndexOf('/')+1)),2);
            } else if(action.equals("share")){
                startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT,arg),"Gönder"));
                reply(id,"{\"ok\":true}");
            } else if(action.equals("satopen")){
                // the receiver's page opens in the phone's browser, never inside this app
                if(!App.validHost(arg)){ reply(id,"{\"ok\":false}"); return; }
                startActivity(new Intent(Intent.ACTION_VIEW,android.net.Uri.parse("http://"+arg+"/")));
                reply(id,"{\"ok\":true}");
            } else if(action.equals("when")) askWhen(id);
            else if(action.equals("listen")){
                if(saveId!=0) reply(saveId,"{\"cancel\":true}");
                saveId=id;
                startActivityForResult(new Intent("android.speech.action.RECOGNIZE_SPEECH")
                    .putExtra("android.speech.extra.LANGUAGE_MODEL","free_form").putExtra("android.speech.extra.LANGUAGE","tr-TR")
                    .putExtra("android.speech.extra.PROMPT","Mesajını söyle"),4);
            }
            else record(id,arg);
        }catch(Exception e){ pickId=0; saveId=0; reply(id,"{\"ok\":false}"); }
    }
    /** The phone's own date and time pickers. */
    private void askWhen(final int id){
        final java.util.Calendar c=java.util.Calendar.getInstance();
        final boolean[] done={false};
        final android.content.DialogInterface.OnDismissListener gaveUp=new android.content.DialogInterface.OnDismissListener(){
            public void onDismiss(android.content.DialogInterface d){ if(!done[0]) reply(id,"{\"cancel\":true}"); }};
        final boolean[] dated={false};
        android.app.DatePickerDialog date=new android.app.DatePickerDialog(this,new android.app.DatePickerDialog.OnDateSetListener(){
            public void onDateSet(android.widget.DatePicker v,int y,int m,int day){
                if(dated[0]) return; dated[0]=true; c.set(y,m,day);
                android.app.TimePickerDialog time=new android.app.TimePickerDialog(TvbActivity.this,new android.app.TimePickerDialog.OnTimeSetListener(){
                    public void onTimeSet(android.widget.TimePicker t,int h,int min){
                        done[0]=true; c.set(java.util.Calendar.HOUR_OF_DAY,h); c.set(java.util.Calendar.MINUTE,min); c.set(java.util.Calendar.SECOND,0);
                        reply(id,"{\"at\":"+c.getTimeInMillis()+"}");
                    }},c.get(java.util.Calendar.HOUR_OF_DAY),c.get(java.util.Calendar.MINUTE),true);
                time.setOnDismissListener(gaveUp); time.show();
            }},c.get(java.util.Calendar.YEAR),c.get(java.util.Calendar.MONTH),c.get(java.util.Calendar.DAY_OF_MONTH));
        date.getDatePicker().setMinDate(System.currentTimeMillis()-1000);
        date.setOnDismissListener(new android.content.DialogInterface.OnDismissListener(){
            public void onDismiss(android.content.DialogInterface d){ if(!dated[0]) reply(id,"{\"cancel\":true}"); }});
        date.show();
    }
    private java.io.File voiceFile(){ return new java.io.File(getCacheDir(),"ses.m4a"); }
    private void record(final int id,String arg) throws Exception {
        if(arg.equals("start")){
            if(checkSelfPermission("android.permission.RECORD_AUDIO")!=0){
                requestPermissions(new String[]{"android.permission.RECORD_AUDIO"},3);
                reply(id,"{\"ok\":false,\"permission\":true}"); return;
            }
            stopRecorder();
            recorder=new android.media.MediaRecorder();
            recorder.setAudioSource(android.media.MediaRecorder.AudioSource.MIC);
            recorder.setOutputFormat(android.media.MediaRecorder.OutputFormat.MPEG_4);
            recorder.setAudioEncoder(android.media.MediaRecorder.AudioEncoder.AAC);
            recorder.setAudioSamplingRate(44100); recorder.setAudioEncodingBitRate(96000);
            recorder.setMaxDuration(60000);
            recorder.setOutputFile(voiceFile().getAbsolutePath());
            recorder.prepare(); recorder.start(); recordStart=System.currentTimeMillis();
            reply(id,"{\"ok\":true}");
        } else {
            boolean good=stopRecorder()&&System.currentTimeMillis()-recordStart>700;
            if(!arg.equals("send")||!good){ reply(id,"{\"ok\":false}"); return; }
            run(id,new Job(){ public String go() throws Exception {
                java.io.InputStream in=new java.io.FileInputStream(voiceFile());
                try{ return toScreenOrTv("voice","ses.m4a",in); } finally{ in.close(); voiceFile().delete(); }
            }});
        }
    }
    private boolean stopRecorder(){
        if(recorder==null) return false;
        boolean good=true;
        try{ recorder.stop(); }catch(RuntimeException tooShort){ good=false; }
        recorder.release(); recorder=null; return good;
    }
    @Override protected void onPause(){ super.onPause(); stopRecorder(); }
    @Override protected void onActivityResult(int req,int result,final Intent data){
        if(req==4){
            int id=saveId; saveId=0; if(id==0) return;
            java.util.ArrayList<String> said=result==RESULT_OK&&data!=null?data.getStringArrayListExtra("android.speech.extra.RESULTS"):null;
            reply(id,said==null||said.isEmpty()?"{\"cancel\":true}":"{\"text\":"+Core.j(said.get(0))+"}");
            return;
        }
        if(req==1&&(pickKind.equals("slides")||pickKind.equals("frame"))){
            final int pid=pickId; final boolean frame=pickKind.equals("frame"); pickId=0;
            if(pid==0) return;
            final java.util.List<android.net.Uri> chosen=new java.util.ArrayList<android.net.Uri>();
            if(result==RESULT_OK&&data!=null){
                if(data.getClipData()!=null) for(int i=0;i<data.getClipData().getItemCount();i++) chosen.add(data.getClipData().getItemAt(i).getUri());
                else if(data.getData()!=null) chosen.add(data.getData());
            }
            if(chosen.isEmpty()){ reply(pid,"{\"cancel\":true}"); return; }
            run(pid,new Job(){ public String go() throws Exception {
                java.util.List<java.io.InputStream> in=new java.util.ArrayList<java.io.InputStream>();
                try{
                    for(android.net.Uri one:chosen.subList(0,Math.min(60,chosen.size()))) in.add(getContentResolver().openInputStream(one));
                    return App.cast(TvbActivity.this).album(frame,in);
                } finally{ for(java.io.InputStream s:in) s.close(); }
            }});
            return;
        }
        final android.net.Uri u=result==RESULT_OK&&data!=null?data.getData():null;
        if(req==1&&pickKind.equals("myphoto")&&u!=null){
            final int mine=pickId; pickId=0; if(mine==0) return;
            run(mine,new Job(){ public String go() throws Exception { return smallPhoto(u); }});
            return;
        }
        final int id=req==1?pickId:saveId; final String kind=pickKind, path=savePath;
        if(req==1) pickId=0; else saveId=0;
        if(id==0) return;
        if(u==null){ reply(id,"{\"cancel\":true}"); return; }
        if(req==1) run(id,new Job(){ public String go() throws Exception {
            if(kind.equals("apk")){
                java.io.InputStream apk=getContentResolver().openInputStream(u);
                try{ return App.cast(TvbActivity.this).installApp(java.util.Collections.singletonList(apk)); } finally{ apk.close(); }
            }
            String name="dosya";
            android.database.Cursor q=getContentResolver().query(u,null,null,null,null);
            if(q!=null){ int i=q.getColumnIndex("_display_name"); if(i>=0&&q.moveToFirst()&&q.getString(i)!=null) name=q.getString(i); q.close(); }
            java.io.InputStream in=getContentResolver().openInputStream(u);
            try{ return toScreenOrTv(kind,name,in); } finally{ in.close(); }
        }});
        else run(id,new Job(){ public String go() throws Exception {
            if(!Safety.deletableFile(path)) return "{\"ok\":false}";
            java.io.OutputStream o=getContentResolver().openOutputStream(u);
            try{ App.pull(TvbActivity.this,path,o); } finally{ o.close(); }
            return "{\"ok\":true}";
        }});
    }
    private String screenshot() throws Exception {
        String path=Cast.DIR+"ekran.png";
        App.shell(this,"mkdir -p "+Cast.DIR+" && screencap -p "+path);
        java.io.ByteArrayOutputStream raw=new java.io.ByteArrayOutputStream();
        App.pull(this,path,raw);
        byte[] b=raw.toByteArray();
        android.graphics.BitmapFactory.Options o=new android.graphics.BitmapFactory.Options(); o.inSampleSize=2;
        android.graphics.Bitmap m=android.graphics.BitmapFactory.decodeByteArray(b,0,b.length,o);
        if(m==null) return "{\"ok\":false}";
        java.io.ByteArrayOutputStream small=new java.io.ByteArrayOutputStream();
        m.compress(android.graphics.Bitmap.CompressFormat.JPEG,80,small);
        return "{\"ok\":true,\"path\":"+Core.j(path)+",\"data\":"+Core.j(android.util.Base64.encodeToString(small.toByteArray(),android.util.Base64.NO_WRAP))+"}";
    }
    /** Downloads 10 MB and reports the speed of this device's connection. */
    private String speed() {
        try{
            java.net.HttpURLConnection h=(java.net.HttpURLConnection)new java.net.URL("https://speed.cloudflare.com/__down?bytes=10000000").openConnection();
            h.setConnectTimeout(5000); h.setReadTimeout(8000);
            long t=System.currentTimeMillis(), total=0; byte[] buf=new byte[32768]; int n;
            java.io.InputStream in=h.getInputStream();
            while((n=in.read(buf))>0){ total+=n; if(System.currentTimeMillis()-t>12000) break; }
            in.close();
            double sec=Math.max(1,System.currentTimeMillis()-t)/1000.0;
            return "{\"ok\":"+(total>0)+",\"mbps\":"+Math.round(total*8/sec/100000)/10.0+"}";
        }catch(Exception e){ return "{\"ok\":false}"; }
    }
    @Override protected void onResume(){ super.onResume(); Finds.silence(); }
    private void startFinder(boolean on){
        Intent i=new Intent(this,Finds.class);
        if(!on){ stopService(i); return; }
        if(Build.VERSION.SDK_INT>=26) try{ android.content.Context.class.getMethod("startForegroundService",Intent.class).invoke(this,i); }catch(Exception ignored){}
        else startService(i);
    }
    /** A chosen picture, shrunk so the home screen can keep it. */
    private String smallPhoto(android.net.Uri u) throws Exception {
        android.graphics.BitmapFactory.Options o=new android.graphics.BitmapFactory.Options(); o.inJustDecodeBounds=true;
        java.io.InputStream in=getContentResolver().openInputStream(u); android.graphics.BitmapFactory.decodeStream(in,null,o); in.close();
        o.inSampleSize=1; while(Math.max(o.outWidth,o.outHeight)/o.inSampleSize>1200) o.inSampleSize*=2; o.inJustDecodeBounds=false;
        in=getContentResolver().openInputStream(u); android.graphics.Bitmap b=android.graphics.BitmapFactory.decodeStream(in,null,o); in.close();
        if(b==null) return "{\"ok\":false}";
        java.io.ByteArrayOutputStream out=new java.io.ByteArrayOutputStream(); b.compress(android.graphics.Bitmap.CompressFormat.JPEG,80,out);
        return "{\"ok\":true,\"data\":\""+android.util.Base64.encodeToString(out.toByteArray(),android.util.Base64.NO_WRAP)+"\"}";
    }
    String startPage="", sharedText=""; android.net.Uri sharedImage;
    private void take(Intent i){
        if(i==null) return;
        if("help".equals(i.getStringExtra("page"))) startPage="ask"; else if(i.getStringExtra("vx")!=null) startPage=i.getStringExtra("vx");
        if(Intent.ACTION_SEND.equals(i.getAction())){
            String t=i.getStringExtra(Intent.EXTRA_TEXT);
            if(t!=null){ sharedText=t.length()>1000?t.substring(0,1000):t; sharedImage=null; }
            else if(i.getType()!=null&&i.getType().startsWith("image/")){
                android.net.Uri u=(android.net.Uri)i.getParcelableExtra(Intent.EXTRA_STREAM);
                if(u!=null&&"content".equals(u.getScheme())){ sharedImage=u; sharedText=""; }
            }
            i.setAction(Intent.ACTION_MAIN);
        }
    }
    @Override protected void onNewIntent(Intent i){ super.onNewIntent(i); take(i); if(web!=null) web.evaluateJavascript("window.started&&started()",null); }
    /** A home-screen icon that opens straight on the helper. */
    private String pinShortcut(){
        if(Build.VERSION.SDK_INT<26) return "{\"ok\":false}";
        try{
            Class<?> info=Class.forName("android.content.pm.ShortcutInfo"), builder=Class.forName("android.content.pm.ShortcutInfo$Builder"), manager=Class.forName("android.content.pm.ShortcutManager");
            Object b=builder.getConstructor(android.content.Context.class,String.class).newInstance(this,"yardim");
            builder.getMethod("setShortLabel",CharSequence.class).invoke(b,"TV Yardım");
            builder.getMethod("setIcon",android.graphics.drawable.Icon.class).invoke(b,android.graphics.drawable.Icon.createWithResource(this,R.mipmap.ic_launcher));
            builder.getMethod("setIntent",Intent.class).invoke(b,new Intent(this,TvbActivity.class).setAction(Intent.ACTION_VIEW).putExtra("page","help"));
            Object m=getSystemService("shortcut");
            boolean ok=(Boolean)manager.getMethod("requestPinShortcut",info,android.content.IntentSender.class).invoke(m,builder.getMethod("build").invoke(b),null);
            return "{\"ok\":"+ok+"}";
        }catch(Exception e){ return "{\"ok\":false}"; }
    }
    /** Shows on the TV the phone's photos taken on this day in earlier years. */
    private String lastYear() throws Exception {
        if(Build.VERSION.SDK_INT>=23&&checkSelfPermission("android.permission.READ_EXTERNAL_STORAGE")!=android.content.pm.PackageManager.PERMISSION_GRANTED){
            requestPermissions(new String[]{"android.permission.READ_EXTERNAL_STORAGE"},9); return "{\"ok\":false,\"perm\":true}";
        }
        java.util.Calendar now=java.util.Calendar.getInstance(), then=java.util.Calendar.getInstance();
        java.util.List<java.io.InputStream> in=new java.util.ArrayList<java.io.InputStream>();
        android.database.Cursor q=getContentResolver().query(android.provider.MediaStore.Images.Media.EXTERNAL_CONTENT_URI,new String[]{"_id","datetaken"},null,null,"datetaken DESC");
        try{
            while(q!=null&&q.moveToNext()&&in.size()<30){
                then.setTimeInMillis(q.getLong(1));
                if(then.get(java.util.Calendar.YEAR)<now.get(java.util.Calendar.YEAR)&&then.get(java.util.Calendar.MONTH)==now.get(java.util.Calendar.MONTH)&&then.get(java.util.Calendar.DATE)==now.get(java.util.Calendar.DATE))
                    in.add(getContentResolver().openInputStream(android.content.ContentUris.withAppendedId(android.provider.MediaStore.Images.Media.EXTERNAL_CONTENT_URI,q.getLong(0))));
            }
            if(in.isEmpty()) return "{\"ok\":false,\"none\":true}";
            return App.cast(this).album(false,in);
        } finally{ if(q!=null) q.close(); for(java.io.InputStream s:in) s.close(); }
    }
    /** When set, the next photo, voice or drawing goes to these screens instead of the TV. "ip,code;ip,code" */
    private volatile String screens="", screenStyle="big", screenFrom="";
    private String toScreenOrTv(String kind,String name,java.io.InputStream in) throws Exception {
        if(screens.length()==0) return App.cast(this).media(kind,name,in);
        String to=screens; screens="";
        if(!kind.equals("photo")&&!kind.equals("voice")) return "{\"ok\":false,\"why\":\"KIND\"}";
        java.io.ByteArrayOutputStream b=new java.io.ByteArrayOutputStream(); byte[] buf=new byte[65536]; int n;
        while((n=in.read(buf))>0){ b.write(buf,0,n); if(b.size()>Screen.LIMIT) return "{\"ok\":false,\"why\":\"BIG\"}"; }
        return pushAll(to,kind,screenStyle,"none",false,"",screenFrom,b.toByteArray());
    }
    private String pushAll(String to,String kind,String style,String ask,boolean aloud,String text64,String from64,byte[] file){
        String key=ask.equals("none")?"":replyKey();
        int good=0,total=0; String why="";
        for(String one:to.split(";")){
            String[] a=one.split(",");
            if(a.length!=2||!a[1].matches("[0-9]{6}")) continue;
            total++;
            String r=Screen.push(a[0],a[1],kind,style,ask,aloud,text64,from64,file,key);
            if(r.equals("OK")) good++; else why=r;
        }
        return "{\"ok\":"+(good>0&&good==total)+",\"good\":"+good+",\"total\":"+total+",\"why\":"+Core.j(why)+"}";
    }
    /** The phone listens for answers as soon as it asks a question. */
    private String replyKey(){
        android.content.SharedPreferences s=getSharedPreferences("s",0);
        String key=s.getString("findkey","");
        if(key.length()==0){ byte[] r=new byte[16]; new java.security.SecureRandom().nextBytes(r); key=String.format("%032x",new java.math.BigInteger(1,r)); s.edit().putString("findkey",key).commit(); }
        s.edit().putBoolean("finder",true).commit();
        runOnUiThread(new Runnable(){ public void run(){ startFinder(true); }});
        return key;
    }
    /** Three short tones, as a WAV file, to test whether the TV is heard. */
    private static byte[] beep(){
        int rate=22050, n=rate*2; byte[] b=new byte[44+n*2];
        java.nio.ByteBuffer h=java.nio.ByteBuffer.wrap(b).order(java.nio.ByteOrder.LITTLE_ENDIAN);
        h.put(new byte[]{'R','I','F','F'}).putInt(36+n*2).put(new byte[]{'W','A','V','E','f','m','t',' '}).putInt(16).putShort((short)1).putShort((short)1).putInt(rate).putInt(rate*2).putShort((short)2).putShort((short)16).put(new byte[]{'d','a','t','a'}).putInt(n*2);
        for(int i=0;i<n;i++){ double t=(double)i/rate; boolean on=(t%0.6)<0.4&&t<1.8; h.putShort((short)(on?Math.sin(t*2*Math.PI*(520+180*(int)(t/0.6)))*12000:0)); }
        return b;
    }
    private String screenState(){
        android.content.SharedPreferences s=getSharedPreferences("s",0);
        boolean overlay=Build.VERSION.SDK_INT<23||android.provider.Settings.canDrawOverlays(this);
        return "{\"ok\":true,\"on\":"+Screen.isOn(this)+",\"code\":"+Core.j(s.getString("screencode",""))+",\"ip\":"+Core.j(Net.ip())+",\"overlay\":"+overlay+"}";
    }
    /* Cihazın kendi ayar sayfalarından birini açar; yalnız listedekiler. */
    private String openSetting(String k){
        String p="package:"+getPackageName();
        Intent i=null;
        if(k.equals("overlay")&&Build.VERSION.SDK_INT>=23) i=new Intent("android.settings.action.MANAGE_OVERLAY_PERMISSION",android.net.Uri.parse(p));
        else if(k.equals("battery")&&Build.VERSION.SDK_INT>=23) i=new Intent("android.settings.IGNORE_BATTERY_OPTIMIZATION_SETTINGS");
        else if(k.equals("notif")&&Build.VERSION.SDK_INT>=26) i=new Intent("android.settings.APP_NOTIFICATION_SETTINGS").putExtra("android.provider.extra.APP_PACKAGE",getPackageName());
        else if(k.equals("unknown")&&Build.VERSION.SDK_INT>=26) i=new Intent("android.settings.MANAGE_UNKNOWN_APP_SOURCES",android.net.Uri.parse(p));
        else if(k.equals("wifi")) i=new Intent("android.settings.WIFI_SETTINGS");
        else if(k.equals("sound")) i=new Intent("android.settings.SOUND_SETTINGS");
        else if(k.equals("dev")) i=new Intent("android.settings.APPLICATION_DEVELOPMENT_SETTINGS");
        else if(k.equals("app")||k.equals("notif")) i=new Intent("android.settings.APPLICATION_DETAILS_SETTINGS",android.net.Uri.parse(p));
        if(i==null) return "{\"ok\":false}";
        try{ startActivity(i); return "{\"ok\":true}"; }catch(Exception e){ return "{\"ok\":false}"; }
    }
    private String handle(String action,String arg) throws Exception {
        TvbActivity c=this;
        if(action.equals("host")){
            if(!App.validHost(arg)) return "{\"ok\":false}";
            getSharedPreferences("s",0).edit().putString("host",arg).commit(); App.reset();
            return "{\"ok\":true}";
        }
        if(action.equals("discover")){
            String ip=RemoteService.address().replace("http://","").replace(":8775","");
            if(ip.length()==0) return "{\"found\":[]}";
            StringBuilder b=new StringBuilder("{\"found\":["); String sep="";
            for(String h:Finder.find(ip.substring(0,ip.lastIndexOf('.')+1),1,254,5555)){
                if(h.equals(ip)||!App.validHost(h)) continue;
                b.append(sep).append(Core.j(h)); sep=",";
            }
            return b.append("]}").toString();
        }
        if(action.equals("launch")) return App.core(c).launch(arg);
        if(action.equals("stop")) return App.core(c).stop(arg);
        if(action.equals("tvinfo")) return App.cast(c).info();
        if(action.equals("update")) return App.cast(c).update();
        if(action.equals("shot")){ if(!App.cast(c).badge()) return "{\"ok\":false}"; return screenshot(); }
        if(action.equals("speed")) return speed();
        if(action.equals("sleep")) return App.cast(c).sleep(Integer.parseInt(arg));
        if(action.equals("cancel")) return App.cast(c).cancel();
        if(action.equals("msg")){ String[] a=arg.split("\\|",-1); return App.cast(c).message(a[0],a[1],a[2].equals("1")); }
        if(action.equals("remind")){ String[] a=arg.split("\\|",-1); return App.cast(c).remind(Integer.parseInt(a[0]),a[1],a[2]); }
        if(action.equals("style")){ // how things appear on the TV, and the sender's name
            String[] a=arg.split("\\|",-1);
            if(a[0].matches("corner|big|full")) getSharedPreferences("s",0).edit().putString("style",a[0]).putString("from",a[1]).putString("ask",a.length>2&&a[2].matches("reply|med|urgent")?a[2]:"none").commit();
            return "{\"ok\":true}";
        }
        if(action.equals("dismiss")) return App.cast(c).dismiss();
        if(action.equals("replies")) return App.cast(c).replies();
        if(action.equals("noreplies")) return App.cast(c).clearReplies();
        if(action.equals("guard")){ String[] a=arg.split("\\|"); return App.cast(c).guard(Integer.parseInt(a[0]),Integer.parseInt(a[1])); }
        if(action.equals("frame")) return App.cast(c).frame(arg.equals("on"));
        if(action.equals("card")){
            if(!arg.matches("cbirth|cbayram|cyear|clove")) return "{\"ok\":false}";
            java.io.InputStream in=getAssets().open("tvb/img/4k/"+arg+".webp");
            try{ return toScreenOrTv("photo",arg+".webp",in); } finally{ in.close(); }
        }
        if(action.equals("live")){
            if(!App.cast(c).badge()) return "{\"ok\":false}";
            return screenshot();
        }
        if(action.equals("phoneapps")){
            android.content.pm.PackageManager pm=getPackageManager();
            StringBuilder b=new StringBuilder("{\"list\":[");
            for(android.content.pm.ApplicationInfo a:pm.getInstalledApplications(0)){
                if((a.flags&android.content.pm.ApplicationInfo.FLAG_SYSTEM)!=0||a.packageName.equals(getPackageName())) continue;
                if(b.charAt(b.length()-1)!='[') b.append(',');
                b.append("{\"p\":").append(Core.j(a.packageName)).append(",\"n\":").append(Core.j(String.valueOf(pm.getApplicationLabel(a)))).append('}');
            }
            return b.append("]}").toString();
        }
        if(action.equals("sendapp")){
            android.content.pm.ApplicationInfo a=getPackageManager().getApplicationInfo(arg,0);
            if((a.flags&android.content.pm.ApplicationInfo.FLAG_SYSTEM)!=0||a.packageName.equals(getPackageName())) return "{\"ok\":false}";
            java.util.List<java.io.InputStream> in=new java.util.ArrayList<java.io.InputStream>();
            try{
                in.add(new java.io.FileInputStream(a.sourceDir));
                if(a.splitSourceDirs!=null) for(String s:a.splitSourceDirs) in.add(new java.io.FileInputStream(s));
                return App.cast(c).installApp(in);
            } finally{ for(java.io.InputStream s:in) s.close(); }
        }
        if(action.equals("check")) return App.cast(c).check();
        if(action.equals("fixoverlay")) return App.cast(c).fixOverlay();
        if(action.equals("openlink")) return App.cast(c).openLink(arg);
        if(action.equals("fade")) return App.cast(c).fadeSleep(Integer.parseInt(arg));
        if(action.equals("tvnote")){ // on the TV: a short message to the registered phone
            if(getSharedPreferences("phone",0).getString("ip","").length()==0) return "{\"ok\":false,\"unset\":true}";
            String ip=getSharedPreferences("phone",0).getString("ip",""), key=getSharedPreferences("phone",0).getString("key","");
            return "{\"ok\":"+Finds.send(ip,"NOTE "+key+" "+android.util.Base64.encodeToString(arg.getBytes("UTF-8"),android.util.Base64.NO_WRAP))+"}";
        }
        if(action.equals("screenstate")) return screenState();
        if(action.equals("screenfind")) return Net.screens();
        if(action.equals("screenhello")){ String r=App.validHost(arg)?Net.ask(arg,"HELLO",4000):null; return "{\"ok\":"+(r!=null&&r.startsWith("SCREEN "))+"}"; }
        if(action.equals("anim")){ String[] a=arg.split("\\|",-1); return App.cast(c).anim(a[0],a[1]); }
        if(action.equals("netphone")) return Net.checkPhone(c);
        if(action.equals("nettv")) return App.cast(c).netCheck();
        if(action.equals("soundcheck")) return App.cast(c).sound();
        if(action.equals("soundtest")) return App.cast(c).media("voice","ses-testi.wav",new java.io.ByteArrayInputStream(beep()));
        if(action.equals("provider")){ // only on request: asks ipinfo.io which company this connection belongs to
            return "{\"ok\":true,\"info\":"+Core.j(Update.text("https://ipinfo.io/json",4000))+"}";
        }
        if(action.equals("update")) return "{\"ok\":false}";
        
        if(action.equals("screenmode")){
            android.content.SharedPreferences s=getSharedPreferences("s",0);
            final boolean on=arg.equals("on");
            android.content.SharedPreferences.Editor e=s.edit().putBoolean("screen",on);
            if(on) e.putString("screencode",String.valueOf(100000+new java.security.SecureRandom().nextInt(900000)));
            e.commit();
            runOnUiThread(new Runnable(){ public void run(){ startFinder(on||getSharedPreferences("s",0).getBoolean("finder",false)); }});
            return screenState();
        }
        if(action.equals("sys")) return openSetting(arg);
        if(action.equals("screenperm")){
            if(Build.VERSION.SDK_INT>=23) startActivity(new Intent("android.settings.action.MANAGE_OVERLAY_PERMISSION",android.net.Uri.parse("package:"+getPackageName())));
            return "{\"ok\":true}";
        }
        if(action.equals("screentarget")){ // targets|style|from64
            String[] a=arg.split("\\|",-1);
            screens=a[0]; if(a.length>2){ screenStyle=a[1].matches("corner|big|full")?a[1]:"big"; screenFrom=a[2]; }
            return "{\"ok\":true}";
        }
        if(action.equals("screensend")){ // targets|kind|style|ask|aloud|text64|from64|card
            String[] a=arg.split("\\|",-1);
            if(a.length!=8) return "{\"ok\":false}";
            byte[] file=null;
            if(a[7].matches("cbirth|cbayram|cyear|clove")){
                java.io.InputStream in=getAssets().open("tvb/img/4k/"+a[7]+".webp");
                java.io.ByteArrayOutputStream b=new java.io.ByteArrayOutputStream(); byte[] buf=new byte[65536]; int n;
                try{ while((n=in.read(buf))>0) b.write(buf,0,n); } finally{ in.close(); }
                file=b.toByteArray();
            }
            return pushAll(a[0],a[1],a[2],a[3],a[4].equals("1"),a[5],a[6],file);
        }
        if(action.equals("security")) return App.cast(c).security();
        if(action.equals("appsout")) return App.cast(c).exportApps(new java.io.File(getCacheDir(),"tvapps"));
        if(action.equals("appsin")) return App.cast(c).importApps(new java.io.File(getCacheDir(),"tvapps"));
        if(action.equals("startpage")){ String p=startPage; startPage=""; return "{\"page\":"+Core.j(p)+",\"shared\":"+Core.j(sharedText)+",\"image\":"+(sharedImage!=null)+"}"; }
        if(action.equals("shared")){ // something sent here from another app's share menu
            if(arg.equals("image")&&sharedImage!=null){
                java.io.InputStream in=getContentResolver().openInputStream(sharedImage); sharedImage=null;
                try{ return toScreenOrTv("photo","paylasim.jpg",in); } finally{ in.close(); }
            }
            sharedText=""; sharedImage=null; return "{\"ok\":true}";
        }
        if(action.equals("shortcut")) return pinShortcut();
        if(action.equals("lastyear")) return lastYear();
        if(action.equals("satscan")){
            if(!App.validHost(arg)) return "{\"ok\":false}";
            return "{\"ok\":true,\"raw\":\""+android.util.Base64.encodeToString(Sat.report(arg,Sat.PORTS).getBytes("UTF-8"),android.util.Base64.NO_WRAP)+"\"}";
        }
        if(action.equals("rules")){ String[] a=arg.split("\\|"); return App.cast(c).rules(Integer.parseInt(a[0]),Integer.parseInt(a[1]),Integer.parseInt(a[2])); }
        if(action.equals("board")){ String[] a=arg.split("\\|",-1); return App.cast(c).board(a[0],a[1].equals("1")); }
        if(action.equals("ezan")) return App.cast(c).ezan(arg);
        if(action.equals("drawing")){
            if(arg.length()>4000000) return "{\"ok\":false}";
            return toScreenOrTv("photo","cizim.png",new java.io.ByteArrayInputStream(android.util.Base64.decode(arg,0)));
        }
        if(action.equals("finder")){
            android.content.SharedPreferences s=getSharedPreferences("s",0);
            if(!arg.equals("on")){ s.edit().putBoolean("finder",false).commit(); startFinder(Screen.isOn(this)); return "{\"ok\":true}"; }
            String key=s.getString("findkey","");
            if(key.length()==0){ byte[] r=new byte[16]; new java.security.SecureRandom().nextBytes(r); key=String.format("%032x",new java.math.BigInteger(1,r)); s.edit().putString("findkey",key).commit(); }
            String ip=RemoteService.address().replace("http://","").replace(":8775","");
            String result=App.cast(c).phone(ip,key);
            if(result.contains("true")&&!result.contains("need")){ s.edit().putBoolean("finder",true).commit(); runOnUiThread(new Runnable(){ public void run(){ startFinder(true); }}); }
            return result;
        }
        if(action.equals("ring")){ // on the TV
            android.content.SharedPreferences s=getSharedPreferences("phone",0);
            String ip=s.getString("ip","");
            if(ip.length()==0) return "{\"ok\":false,\"unset\":true}";
            return "{\"ok\":"+Finds.call(ip,s.getString("key",""))+"}";
        }
        if(action.equals("plan")){ String[] a=arg.split("\\|",-1); return App.cast(c).schedule(Long.parseLong(a[0]),a[1],a[2],a[3],a[4].equals("1")); }
        if(action.equals("planned")) return App.cast(c).planned();
        if(action.equals("unplan")) return App.cast(c).unplan(arg);
        if(action.equals("install")){
            java.io.InputStream in=new java.io.FileInputStream(getPackageCodePath());
            try{ return App.cast(c).install(in)?"{\"ok\":true}":"{\"ok\":false}"; } finally{ in.close(); }
        }
        if(action.equals("dupes")) return App.core(c).duplicates();
        if(action.equals("preview")) return App.core(c).preview(arg);
        if(action.equals("reboot")){ try{ App.shell(c,"reboot"); }catch(java.io.IOException dropped){ App.reset(); }
            return "{\"ok\":true}"; }
        if(action.equals("key")){
            int i=arg.indexOf('|');
            String cmd=Keys.command(arg.substring(0,i),arg.substring(i+1));
            if(cmd==null) return "{\"ok\":false}";
            App.shell(c,cmd); return "{\"ok\":true}";
        }
        if(action.equals("scan")) return App.core(c).scan();
        if(action.equals("remove")) return App.core(c).remove(arg);
        if(action.equals("restore")) return App.core(c).restore(arg);
        if(action.equals("trim")) return App.core(c).trim();
        if(action.equals("files")) return App.core(c).files();
        if(action.equals("delete")) return App.core(c).delete(arg);
        if(action.equals("limit")){
            if(arg.length()>0){ getSharedPreferences("s",0).edit().putInt("limit",Integer.parseInt(arg)).commit(); Watch.schedule(c); }
            return "{\"limit\":"+Watch.limit(c)+"}";
        }
        if(action.equals("remote")){
            Intent i=new Intent(c,RemoteService.class);
            if(arg.equals("on")){
                App.core(c);
                if(Build.VERSION.SDK_INT>=26) c.getClass().getMethod("startForegroundService",Intent.class).invoke(c,i);
                else startService(i);
                Thread.sleep(700);
            } else if(arg.equals("off")){ stopService(i); Thread.sleep(300); }
            String p=RemoteService.pin;
            return "{\"on\":"+(p!=null)+",\"pin\":"+Core.j(p==null?"":p)+",\"url\":"+Core.j(RemoteService.address())+"}";
        }
        return "{}";
    }
    @Override public void onBackPressed(){
        web.evaluateJavascript("window.goBack()",new ValueCallback<String>(){
            public void onReceiveValue(String v){ if(!"true".equals(v)) finish(); }
        });
    }
    @Override protected void onDestroy(){ if(voice!=null) voice.shutdown(); work.shutdown(); web.destroy(); super.onDestroy(); }
}
