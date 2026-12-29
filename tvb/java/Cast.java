package __PKG__.tvb;

import __PKG__.R;

import java.io.*;
import java.util.*;

/** Things sent to the TV screen, timers and TV information. */
public final class Cast {
    static final String DIR="/sdcard/VoxoraTV/", PKG="__PKG__";
    static final int NEEDS=250; // first version that has the full screen viewer
    private final Adb adb;
    /** corner and big draw on top of the film; full replaces the screen. */
    public String style="corner";
    /** none, reply (answer buttons), med (took it), urgent */
    public String ask="none";
    Cast(Adb adb){ this.adb=adb; }

    public boolean installed() throws IOException {
        String r=adb.shell("dumpsys package "+PKG+" | grep versionCode=");
        int i=r.indexOf("versionCode=");
        if(i<0) return false;
        String n=r.substring(i+12).split("[^0-9]")[0];
        return n.length()>0&&Integer.parseInt(n)>=NEEDS;
    }
    public boolean install(InputStream apk) throws IOException {
        String tmp="/data/local/tmp/voxora.apk";
        adb.push(apk,tmp);
        String r=adb.shell("pm install -r "+tmp);
        adb.shell("rm -f "+tmp);
        if(!r.contains("Success")) throw new IOException("Kurulum: "+r.trim());
        return true;
    }
    /** Why the TV refused an app, in words the owner understands. */
    static String why(String r){
        if(r.contains("NO_MATCHING_ABIS")) return "Bu uygulama TV'nin işlemcisine uymuyor.";
        if(r.contains("OLDER_SDK")) return "TV'nin Android sürümü bu uygulama için eski.";
        if(r.contains("INSUFFICIENT_STORAGE")) return "TV'de yer yok. Önce temizlik yap.";
        if(r.contains("UPDATE_INCOMPATIBLE")) return "TV'de aynı uygulamanın başka imzalı bir kopyası var. Önce onu TV'den kaldır.";
        if(r.contains("VERSION_DOWNGRADE")) return "TV'deki sürüm daha yeni.";
        if(r.contains("MISSING_SPLIT")) return "Uygulamanın parçaları eksik.";
        return "TV kurmadı: "+r.trim();
    }
    /** Installs an app on the TV; an app made of several pieces goes in as one session. */
    public String installApp(java.util.List<InputStream> parts) throws IOException {
        java.util.List<String> paths=new java.util.ArrayList<String>(); java.util.List<Long> sizes=new java.util.ArrayList<Long>();
        try{
            for(InputStream in:parts){
                String p="/data/local/tmp/tvbc_send"+paths.size()+".apk";
                paths.add(p); sizes.add(adb.push(in,p));
            }
            if(paths.isEmpty()) return "{\"ok\":false,\"why\":\"Dosya yok.\"}";
            String r;
            if(paths.size()==1) r=adb.shell("pm install -r "+paths.get(0));
            else {
                r=adb.shell("pm install-create -r");
                java.util.regex.Matcher m=java.util.regex.Pattern.compile("\\[([0-9]+)\\]").matcher(r);
                if(m.find()){
                    String sid=m.group(1); boolean all=true;
                    for(int i=0;i<paths.size()&&all;i++){
                        r=adb.shell("pm install-write -S "+sizes.get(i)+" "+sid+" part"+i+" "+paths.get(i));
                        all=r.contains("Success");
                    }
                    if(all) r=adb.shell("pm install-commit "+sid); else adb.shell("pm install-abandon "+sid);
                }
            }
            return r.contains("Success")?"{\"ok\":true}":"{\"ok\":false,\"why\":"+Core.j(why(r))+"}";
        } finally{
            for(String p:paths) adb.shell("rm -f "+p);
        }
    }
    /** A file name that is harmless inside a shell command. */
    static String safeName(String n){
        if(n==null) n="";
        String ext="", base=n; int i=n.lastIndexOf('.');
        if(i>0){ ext=n.substring(i+1).replaceAll("[^A-Za-z0-9]",""); base=n.substring(0,i); }
        base=base.replaceAll("[^\\p{L}\\p{N} _-]","_").trim();
        if(base.length()==0) base="dosya";
        if(base.length()>60) base=base.substring(0,60);
        return ext.length()==0?base:base+"."+ext;
    }
    private String showCommand(String kind,String extra){
        return "am start -n "+PKG+"/.tvb.ShowActivity -f 0x10000000 --es kind "+kind+extra;
    }
    static boolean over(String kind,String style,String ask){
        if(kind.equals("message")&&(ask.equals("reply")||ask.equals("med")||ask.equals("well")||ask.equals("vote"))) return true; // the answer buttons live on the card
        if(style.matches("a_(party|balloon|love|fire|road|alert|type)")) return kind.equals("message");
        return (style.equals("corner")||style.equals("big"))&&(kind.equals("message")||kind.equals("photo")||kind.equals("voice"));
    }
    private void allowOverlay() throws IOException { adb.shell("appops set "+PKG+" SYSTEM_ALERT_WINDOW allow"); }
    private String open(String kind,String extra) throws IOException {
        adb.shell("input keyevent 224"); // wake the screen
        String r;
        if(over(kind,style,ask)){
            allowOverlay();
            String x=" -n "+PKG+"/.tvb.Overlay --es kind "+kind+" --es style "+style+(ask.equals("none")?"":" --es ask "+ask)+extra;
            r=adb.shell("am start-foreground-service"+x);
            if(r.contains("Unknown command")) r=adb.shell("am startservice"+x); // Android 7 and older
        } else {
            adb.shell("am stopservice -n "+PKG+"/.tvb.Overlay");
            r=adb.shell(showCommand(kind,extra));
        }
        if(r.contains("Error")||r.contains("Exception")) throw new IOException("TV: "+r.trim());
        return "{\"ok\":true}";
    }
    /** text64 and from64 are base64, so no character can reach the shell. */
    static String messageExtras(String text64,String from64,boolean aloud){
        if(!text64.matches("[A-Za-z0-9+/=]{1,2000}")||!from64.matches("[A-Za-z0-9+/=]{0,200}")) return null;
        return " --es text "+text64+(from64.length()>0?" --es from "+from64:"")+" --ez aloud "+aloud;
    }
    public String message(String text64,String from64,boolean aloud) throws IOException {
        String x=messageExtras(text64,from64,aloud);
        if(x==null) return "{\"ok\":false}";
        if(!installed()) return "{\"need\":true}";
        if(ask.equals("reply")||ask.equals("med")||ask.equals("well")||ask.equals("vote")) allowOverlay();
        return open(ask.equals("urgent")?"urgent":"message",x);
    }
    /** kind: photo, video, audio, voice (shown at once) or file (only copied to Download). */
    public String from="";
    public String media(String kind,String name,InputStream src) throws IOException {
        if(!kind.matches("photo|video|audio|voice|file")) return "{\"ok\":false}";
        if(kind.equals("file")){
            String path="/sdcard/Download/"+safeName(name);
            if(adb.shell("ls "+Safety.quote(path)+" 2>/dev/null").trim().length()>0)
                path="/sdcard/Download/"+(System.currentTimeMillis()/1000)+" "+safeName(name); // never overwrite
            adb.push(src,path);
            return "{\"ok\":true}";
        }
        if(!installed()) return "{\"need\":true}";
        adb.shell("mkdir -p "+DIR+" && rm -f "+DIR+"gelen_*");
        String n=safeName(name); int i=n.lastIndexOf('.');
        String path=DIR+"gelen_"+System.currentTimeMillis()+(i<0?"":n.substring(i));
        adb.push(src,path);
        adb.shell("pm grant "+PKG+" android.permission.READ_EXTERNAL_STORAGE"); for(String m:new String[]{"IMAGES","VIDEO","AUDIO"}) adb.shell("pm grant "+PKG+" android.permission.READ_MEDIA_"+m);
        return open(kind," --es path "+Safety.quote(path)+(from.matches("[A-Za-z0-9+/=]{1,200}")?" --es from "+from:""));
    }
    /* Timers run on the TV itself, so the phone can leave. */
    private void later(int seconds,String command) throws IOException {
        adb.shell("setsid sh -c "+Safety.quote(": tvbc_timer; sleep "+seconds+"; "+command)+" </dev/null >/dev/null 2>&1 &");
    }
    public String sleep(int minutes) throws IOException {
        if(minutes<0||minutes>600) return "{\"ok\":false}";
        cancel();
        if(minutes>0) later(minutes*60,"input keyevent 223");
        return "{\"ok\":true}";
    }
    private String plan(String action,String extra) throws IOException {
        return adb.shell("am broadcast -f 0x20 -n "+PKG+"/.tvb.Plan -a "+action+extra);
    }
    /** Planned messages are stored by the app on the TV, so they survive a restart. */
    public String schedule(long at,String repeat,String text64,String from64,boolean aloud) throws IOException {
        if(messageExtras(text64,from64,aloud)==null||!repeat.matches("once|day|week|month|year")||at<1000000000000L) return "{\"ok\":false}";
        if(!installed()) return "{\"need\":true}";
        // lets the TV open the message by itself while another app is on screen
        allowOverlay();
        String v=at+"|"+repeat+"|"+text64+"|"+from64+"|"+(aloud?1:0)+"|"+(style.matches("corner|big|full")?style:"corner")+"|"+(ask.matches("reply|med|urgent|well|vote")?ask:"none");
        String r=plan("add"," --es id p"+System.currentTimeMillis()+" --es v "+Safety.quote(v));
        return "{\"ok\":"+r.contains("result=7")+"}";
    }
    public String remind(int minutes,String text64,String from64) throws IOException {
        if(minutes<1||minutes>1440) return "{\"ok\":false}";
        return schedule(System.currentTimeMillis()+minutes*60000L,"once",text64,from64,true);
    }
    public String planned() throws IOException {
        if(!installed()) return "{\"list\":[]}";
        String r=plan("list","");
        int i=r.indexOf("data=\"");
        if(i<0) return "{\"list\":[]}";
        return "{\"raw\":"+Core.j(r.substring(i+6,r.indexOf('"',i+6)))+"}";
    }
    public String unplan(String id) throws IOException {
        if(!id.matches("p[0-9]+")) return "{\"ok\":false}";
        return "{\"ok\":"+plan("del"," --es id "+id).contains("result=7")+"}";
    }
    public String dismiss() throws IOException {
        adb.shell("am stopservice -n "+PKG+"/.tvb.Overlay");
        return "{\"ok\":true}";
    }
    public String cancel() throws IOException {
        // only the running timers; saved messages and the calendar stay
        adb.shell("pkill -f 'tvbc_[t]imer'");
        return "{\"ok\":true}";
    }

    private String data(String r){
        int i=r.indexOf("data=\"");
        return i<0?"":r.substring(i+6,r.indexOf('"',i+6));
    }
    public String replies() throws IOException {
        if(!installed()) return "{\"raw\":\"\"}";
        return "{\"raw\":"+Core.j(data(plan("replies","")))+"}";
    }
    public String clearReplies() throws IOException { plan("noreplies",""); return "{\"ok\":true}"; }

    /** Daily TV time: limit 0 switches it off, limit -1 only asks. */
    public String guard(int limit,int add) throws IOException {
        if(!installed()) return "{\"need\":true}";
        if(limit>0) allowOverlay();
        String d=data(plan("guard",(limit>=0?" --ei limit "+limit:"")+(add>0?" --ei add "+add:"")));
        if(!d.matches("[0-9]+,[0-9]+,[0-9]+")) return "{\"ok\":false}";
        String[] v=d.split(",");
        if(Integer.parseInt(v[0])==0) adb.shell("am stopservice -n "+PKG+"/.tvb.Guard");
        else if(adb.shell("am start-foreground-service -n "+PKG+"/.tvb.Guard").contains("Unknown command")) adb.shell("am startservice -n "+PKG+"/.tvb.Guard");
        return "{\"ok\":true,\"limit\":"+v[0]+",\"used\":"+v[1]+",\"extra\":"+v[2]+"}";
    }

    private void keepGuard() throws IOException {
        if(adb.shell("am start-foreground-service -n "+PKG+"/.tvb.Guard").contains("Unknown command")) adb.shell("am startservice -n "+PKG+"/.tvb.Guard");
    }
    /** Lesson hours (minutes of the day, -1 off) and night volume (percent, 0 off). -2 leaves a value alone. */
    public String rules(int from,int to,int vol) throws IOException {
        if(!installed()) return "{\"need\":true}";
        if(from>=0) allowOverlay();
        String d=data(plan("rules"," --ei from "+from+" --ei to "+to+" --ei vol "+vol));
        if(!d.matches("-?[0-9]+,-?[0-9]+,[0-9]+,[01]")) return "{\"ok\":false}";
        String[] v=d.split(",");
        if(v[3].equals("1")) keepGuard(); else adb.shell("am stopservice -n "+PKG+"/.tvb.Guard");
        return "{\"ok\":true,\"from\":"+v[0]+",\"to\":"+v[1]+",\"vol\":"+v[2]+"}";
    }
    public String board(String text64,boolean show) throws IOException {
        if(!text64.matches("[A-Za-z0-9+/=]{0,4000}")) return "{\"ok\":false}";
        if(!installed()) return "{\"need\":true}";
        boolean ok=plan("board"," --es t "+Safety.quote(text64)).contains("result=7");
        if(ok&&show){ adb.shell("input keyevent 224"); adb.shell(showCommand("board","")); }
        return "{\"ok\":"+ok+"}";
    }
    public String phone(String ip,String key) throws IOException {
        if(!ip.matches("[0-9.]{7,15}")||!key.matches("[0-9a-f]{16,64}")) return "{\"ok\":false}";
        if(!installed()) return "{\"need\":true}";
        return "{\"ok\":"+plan("phone"," --es ip "+ip+" --es key "+key).contains("result=7")+"}";
    }
    public String ezan(String city) throws IOException {
        if(!city.matches("[A-Za-z]{0,30}")) return "{\"ok\":false}";
        if(!installed()) return "{\"need\":true}";
        if(city.length()>0) allowOverlay();
        return "{\"ok\":"+plan("ezan"," --es city "+Safety.quote(city)).contains("result=7")+"}";
    }

    /** What the helper needs to know: is the TV part installed, may it draw over a film. */
    public String check() throws IOException {
        boolean app=installed();
        boolean over=app&&adb.shell("appops get "+PKG+" SYSTEM_ALERT_WINDOW").contains("allow");
        return "{\"ok\":true,\"app\":"+app+",\"overlay\":"+over+"}";
    }
    public String fixOverlay() throws IOException {
        if(!installed()) return "{\"need\":true}";
        allowOverlay(); return "{\"ok\":true}";
    }
    /** Opens a web link on the TV. Only http and https, and the whole address is one quoted word. */
    public String openLink(String url) throws IOException {
        if(!url.matches("https?://[^\\s]{3,500}")) return "{\"ok\":false}";
        adb.shell("input keyevent 224");
        String r=adb.shell("am start -a android.intent.action.VIEW -d "+Safety.quote(url));
        return "{\"ok\":"+!(r.contains("Error")||r.contains("Exception"))+"}";
    }
    /** Turns the sound down step by step, then puts the TV to sleep. */
    public String fadeSleep(int minutes) throws IOException {
        if(minutes<2||minutes>180) return "{\"ok\":false}";
        cancel();
        int step=Math.max(10,minutes*60/10);
        adb.shell("setsid sh -c "+Safety.quote(": tvbc_timer; for i in 1 2 3 4 5 6 7 8 9 10; do sleep "+step+"; input keyevent 25; done; input keyevent 223")+" </dev/null >/dev/null 2>&1 &");
        return "{\"ok\":true}";
    }

    /** Settings on the TV that let another program control it. Read only. */
    public String security() throws IOException {
        String a=adb.shell("settings get secure enabled_accessibility_services").trim();
        String d=adb.shell("dumpsys device_policy | grep -o 'ComponentInfo{[^}]*}' | sort -u").trim();
        String n=adb.shell("settings get secure enabled_notification_listeners").trim();
        return "{\"ok\":true,\"access\":"+Core.j(a.equals("null")?"":a)+",\"admin\":"+Core.j(d)+",\"notify\":"+Core.j(n.equals("null")?"":n)+"}";
    }
    /** Copies the apps the owner installed on this TV into a folder on the phone. */
    public String exportApps(java.io.File dir) throws IOException {
        clearTree(dir); dir.mkdirs(); int count=0; long total=0;
        for(String line:adb.shell("pm list packages -3").split("\n")){
            String pkg=line.replace("package:","").trim();
            if(!pkg.matches("[A-Za-z0-9._]+")||pkg.equals(PKG)) continue;
            java.io.File one=new java.io.File(dir,pkg); one.mkdirs(); int i=0;
            for(String p:adb.shell("pm path "+pkg).split("\n")){
                p=p.replace("package:","").trim();
                if(!p.endsWith(".apk")) continue;
                java.io.OutputStream out=new java.io.FileOutputStream(new java.io.File(one,(i++)+".apk"));
                try{ total+=adb.pull(p,out); } finally{ out.close(); }
            }
            if(i>0) count++;
            if(count>=15||total>600000000L) break;
        }
        return "{\"ok\":true,\"count\":"+count+"}";
    }
    public String importApps(java.io.File dir) throws IOException {
        java.io.File[] apps=dir.listFiles(); int good=0, bad=0;
        if(apps!=null) for(java.io.File one:apps){
            java.util.List<InputStream> in=new java.util.ArrayList<InputStream>();
            try{
                java.io.File[] parts=one.listFiles(); if(parts==null) continue;
                for(java.io.File f:parts) in.add(new java.io.FileInputStream(f));
                if(installApp(in).contains("true")) good++; else bad++;
            } finally{ for(InputStream s:in) s.close(); }
        }
        return "{\"ok\":true,\"good\":"+good+",\"bad\":"+bad+"}";
    }
    static void clearTree(java.io.File f){
        java.io.File[] c=f.listFiles(); if(c!=null) for(java.io.File x:c) clearTree(x);
        f.delete();
    }

    /** A moving card: balloons, warning lights and so on. */
    public String anim(String name,String text64) throws IOException {
        if(!name.matches("party|balloon|love|fire|road|alert|type")) return "{\"ok\":false}";
        String keep=style, ask0=ask;
        style="a_"+name; ask="none";
        try{ return message(text64,"",false); } finally{ style=keep; ask=ask0; }
    }
    /** What the TV says about its sound. */
    public String sound() throws IOException {
        String v=adb.shell("media volume --stream 3 --get");
        String a=adb.shell("dumpsys audio | grep -A8 'STREAM_MUSIC:'");
        java.util.regex.Matcher m=java.util.regex.Pattern.compile("volume is ([0-9]+) in range \\[([0-9]+)\\.\\.([0-9]+)\\]").matcher(v);
        int now=-1,max=0; if(m.find()){ now=Integer.parseInt(m.group(1)); max=Integer.parseInt(m.group(3)); }
        m=java.util.regex.Pattern.compile("Devices: ([^\n]*)").matcher(a);
        String out=m.find()?m.group(1).trim():"";
        return "{\"ok\":true,\"volume\":"+now+",\"max\":"+max+",\"muted\":"+a.contains("Muted: true")+",\"out\":"+Core.j(out)+"}";
    }
    public String netCheck() throws IOException {
        java.util.regex.Matcher m=java.util.regex.Pattern.compile("via ([0-9.]+) dev ([a-z0-9]+)").matcher(adb.shell("ip route get 1.1.1.1"));
        String gw="",dev=""; if(m.find()){ gw=m.group(1); dev=m.group(2); }
        String g=gw.length()>0?Net.readPing(adb.shell("ping -c 4 -W 2 "+gw)):"null";
        String n=Net.readPing(adb.shell("ping -c 4 -W 2 1.1.1.1"));
        boolean dns=adb.shell("ping -c 1 -W 2 www.google.com 2>&1").contains("PING ");
        m=java.util.regex.Pattern.compile("RSSI: (-[0-9]+)").matcher(adb.shell("dumpsys wifi | grep -m1 -o 'RSSI: -[0-9]*'"));
        int rssi=dev.startsWith("wlan")&&m.find()?Integer.parseInt(m.group(1)):0;
        return "{\"ok\":true,\"gateway\":"+Core.j(gw)+",\"dev\":"+Core.j(dev)+",\"gw\":"+g+",\"net\":"+n+",\"dns\":"+dns+",\"rssi\":"+rssi+"}";
    }

    /** Several photos at once: a slide show now, or the pictures of the screen saver. */
    public String album(boolean frame,java.util.List<InputStream> photos) throws IOException {
        if(!installed()) return "{\"need\":true}";
        if(photos.isEmpty()||photos.size()>60) return "{\"ok\":false}";
        String dir=DIR+(frame?"cerceve":"slayt");
        adb.shell("mkdir -p "+dir+" && rm -f "+dir+"/f*.jpg");
        int n=0;
        for(InputStream p:photos) adb.push(p,dir+String.format(java.util.Locale.US,"/f%03d.jpg",n++));
        adb.shell("pm grant "+PKG+" android.permission.READ_EXTERNAL_STORAGE"); for(String m:new String[]{"IMAGES","VIDEO","AUDIO"}) adb.shell("pm grant "+PKG+" android.permission.READ_MEDIA_"+m);
        if(frame) return "{\"ok\":true,\"count\":"+n+"}";
        return open("slides"," --es path "+dir);
    }
    /** Switch the photo screen saver on, remembering what was there before. */
    public String frame(boolean on) throws IOException {
        String mine=PKG+"/"+PKG+".tvb.Frame", note=DIR+"onceki_koruyucu.txt";
        String now=adb.shell("settings get secure screensaver_components").trim();
        if(on){
            if(!installed()) return "{\"need\":true}";
            if(!now.equals(mine)) adb.shell("mkdir -p "+DIR+" && echo "+Safety.quote(now)+" > "+note);
            adb.shell("settings put secure screensaver_components "+mine);
            adb.shell("settings put secure screensaver_enabled 1");
        } else if(now.equals(mine)){
            String old=adb.shell("cat "+note).trim();
            if(old.matches("[A-Za-z0-9_./:$]+")&&!old.equals("null")) adb.shell("settings put secure screensaver_components "+Safety.quote(old));
            else adb.shell("settings delete secure screensaver_components");
        }
        return "{\"ok\":true}";
    }
    /** Shows "screen is being watched" on the TV. Watching is refused when that cannot be shown. */
    public boolean badge() throws IOException {
        if(!installed()) return false;
        allowOverlay();
        String x=" -n "+PKG+"/.tvb.Overlay --es kind watch";
        String r=adb.shell("am start-foreground-service"+x);
        if(r.contains("Unknown command")) r=adb.shell("am startservice"+x);
        return !r.contains("Error")&&!r.contains("Exception");
    }

    public String update() throws IOException {
        String r=adb.shell("am start -a android.settings.SYSTEM_UPDATE_SETTINGS");
        if(!r.contains("Error")) return "{\"ok\":true,\"direct\":true}";
        r=adb.shell("am start -a android.settings.DEVICE_INFO_SETTINGS");
        return "{\"ok\":"+(!r.contains("Error"))+",\"direct\":false}";
    }
    private String prop(String p) throws IOException { return adb.shell("getprop "+p).trim(); }
    public String info() throws IOException {
        long total=0, free=0;
        for(String l:adb.shell("cat /proc/meminfo").split("\n")){
            String[] f=l.split("\\s+");
            if(f[0].equals("MemTotal:")) total=Long.parseLong(f[1]);
            if(f[0].equals("MemAvailable:")) free=Long.parseLong(f[1]);
        }
        long up=0; String u=adb.shell("cat /proc/uptime").trim();
        if(u.matches("[0-9]+\\..*")) up=Long.parseLong(u.substring(0,u.indexOf('.')));
        long[] d=new Core(adb,PKG).storage();
        return "{\"maker\":"+Core.j(prop("ro.product.manufacturer"))+",\"model\":"+Core.j(prop("ro.product.model"))
            +",\"android\":"+Core.j(prop("ro.build.version.release"))+",\"patch\":"+Core.j(prop("ro.build.version.security_patch"))
            +",\"ramTotal\":"+total+",\"ramFree\":"+free+",\"diskTotal\":"+d[0]+",\"diskFree\":"+d[2]+",\"up\":"+up+"}";
    }
}
