package __PKG__.tvb;

import __PKG__.R;

import java.io.IOException;
import java.util.*;

/** Commands and parsing. Returns JSON text for the screen. */
public class Core {
    private final Adb adb; private final String self;
    public Core(Adb adb,String self){ this.adb=adb; this.self=self; }

    static String j(String s){
        StringBuilder b=new StringBuilder("\"");
        for(char c:s.toCharArray()){
            if(c=='"'||c=='\\') b.append('\\').append(c);
            else if(c<32||c==0x2028||c==0x2029) b.append(String.format("\\u%04x",(int)c));
            else b.append(c);
        }
        return b.append('"').toString();
    }
    private Set<String> packages(String flag) throws IOException {
        Set<String> s=new TreeSet<String>();
        for(String l:adb.shell("pm list packages --user 0 "+flag).split("\n"))
            if(l.startsWith("package:")) s.add(l.substring(8).trim());
        return s;
    }
    private String home() throws IOException {
        String[] l=adb.shell("cmd package resolve-activity --brief -a android.intent.action.MAIN -c android.intent.category.HOME").trim().split("\n");
        String last=l[l.length-1];
        return last.contains("/")?last.substring(0,last.indexOf('/')):"";
    }
    /** {total,used,free} in KB. */
    long[] storage() throws IOException {
        String[] l=adb.shell("df -k /data").trim().split("\n");
        String[] f=l[l.length-1].trim().split("\\s+");
        return new long[]{Long.parseLong(f[1]),Long.parseLong(f[2]),Long.parseLong(f[3])};
    }
    /** Bytes per package, as the system itself last measured them. Empty if it cannot say. */
    private Map<String,Long> sizes(){
        Map<String,Long> m=new HashMap<String,Long>();
        try{
            Map<String,String[]> a=new HashMap<String,String[]>();
            for(String l:adb.shell("dumpsys diskstats").split("\n")){
                int i=l.indexOf(": [");
                if(i>0) a.put(l.substring(0,i),l.substring(i+3,l.lastIndexOf(']')).split(","));
            }
            String[] n=a.get("Package Names");
            for(int i=0;n!=null&&i<n.length;i++){
                long t=0;
                for(String k:new String[]{"App Sizes","App Data Sizes","Cache Sizes"}) t+=Long.parseLong(a.get(k)[i].trim());
                m.put(n[i].replace("\"","").trim(),t);
            }
        }catch(Exception ignored){}
        return m;
    }
    /** Files with identical content: same size first, then the same checksum. */
    public String duplicates() throws IOException {
        String r=adb.shell("find /sdcard/ -path /sdcard/Android -prune -o -type f -size +100k -exec stat -c '%s|%n' {} + 2>/dev/null");
        Map<String,List<String>> bySize=new LinkedHashMap<String,List<String>>();
        for(String l:r.split("\n")){
            int i=l.indexOf('|'); if(i<1||!l.substring(0,i).matches("[0-9]+")) continue;
            String path=l.substring(i+1).replace("/sdcard//","/sdcard/"), size=l.substring(0,i);
            if(!Safety.deletableFile(path)) continue;
            if(!bySize.containsKey(size)) bySize.put(size,new ArrayList<String>());
            bySize.get(size).add(path);
        }
        StringBuilder b=new StringBuilder("{\"files\":["); String sep=""; int group=0, checked=0;
        for(Map.Entry<String,List<String>> e:bySize.entrySet()){
            if(e.getValue().size()<2||checked>200) continue;
            Map<String,List<String>> bySum=new LinkedHashMap<String,List<String>>();
            for(String p:e.getValue()){
                String sum=adb.shell("md5sum -b "+Safety.quote(p)).trim(); checked++;
                if(!sum.matches("[0-9a-f]{32}")) continue;
                if(!bySum.containsKey(sum)) bySum.put(sum,new ArrayList<String>());
                bySum.get(sum).add(p);
            }
            for(List<String> same:bySum.values()) if(same.size()>1){
                group++; Collections.sort(same);
                for(int k=0;k<same.size();k++){
                    b.append(sep).append("{\"path\":").append(j(same.get(k))).append(",\"size\":").append(e.getKey())
                     .append(",\"group\":").append(group).append(",\"extra\":").append(k>0).append('}'); sep=",";
                }
            }
        }
        return b.append("]}").toString();
    }
    /** A small picture as base64, so the person can see it before deleting. */
    public String preview(String path) throws IOException {
        if(!Safety.deletableFile(path)||!path.toLowerCase(Locale.US).matches("(?s).*\\.(jpg|jpeg|png|webp|gif)")) return "{\"ok\":false}";
        String size=adb.shell("stat -c %s "+Safety.quote(path)).trim();
        if(!size.matches("[0-9]+")||Long.parseLong(size)>4000000) return "{\"ok\":false}";
        return "{\"ok\":true,\"data\":"+j(adb.shell("base64 "+Safety.quote(path)).replace("\n",""))+"}";
    }
    public String scan() throws IOException {
        Set<String> all=packages(""), user=packages("-3"), known=packages("-u");
        String home=home();
        long[] d=storage();
        if(all.isEmpty()) throw new IOException("Paket listesi alınamadı");
        Map<String,Long> sizes=sizes();
        StringBuilder b=new StringBuilder("{\"total\":"+d[0]+",\"used\":"+d[1]+",\"free\":"+d[2]+",\"apps\":[");
        String sep=""; int locked=0;
        for(String p:all){
            if(!Safety.removable(p,user,home,self)){ locked++; continue; }
            String[] i=Safety.SAFE.get(p);
            b.append(sep).append("{\"id\":").append(j(p)).append(",\"name\":").append(j(i!=null?i[0]:p))
             .append(",\"why\":").append(j(i!=null?i[1]:"Senin yüklediğin uygulama")).append(",\"safe\":").append(i!=null).append(",\"size\":").append(sizes.containsKey(p)?sizes.get(p):0L).append('}');
            sep=",";
        }
        b.append("],\"removed\":[");
        sep="";
        for(String p:Safety.SAFE.keySet()) if(known.contains(p)&&!all.contains(p)){
            b.append(sep).append("{\"id\":").append(j(p)).append(",\"name\":").append(j(Safety.SAFE.get(p)[0])).append('}');
            sep=",";
        }
        return b.append("],\"locked\":").append(locked).append('}').toString();
    }
    public String remove(String pkg) throws IOException {
        Set<String> user=packages("-3");
        if(!packages("").contains(pkg)||!Safety.removable(pkg,user,home(),self)) return "{\"ok\":false}";
        // Only for this user: a preinstalled app can be brought back with install-existing.
        String r=adb.shell("pm uninstall --user 0 "+pkg);
        return "{\"ok\":"+r.contains("Success")+"}";
    }
    public String launch(String pkg) throws IOException {
        if(!packages("").contains(pkg)||!Safety.removable(pkg,packages("-3"),home(),self)) return "{\"ok\":false}";
        String r=adb.shell("monkey -p "+pkg+" -c android.intent.category.LEANBACK_LAUNCHER 1");
        if(r.contains("No activities")) r=adb.shell("monkey -p "+pkg+" -c android.intent.category.LAUNCHER 1");
        return "{\"ok\":"+!r.contains("No activities")+"}";
    }
    public String stop(String pkg) throws IOException {
        if(!packages("").contains(pkg)||!Safety.removable(pkg,packages("-3"),home(),self)) return "{\"ok\":false}";
        adb.shell("am force-stop "+pkg);
        return "{\"ok\":true}";
    }
    public String restore(String pkg) throws IOException {
        if(!Safety.SAFE.containsKey(pkg)) return "{\"ok\":false}";
        String r=adb.shell("cmd package install-existing --user 0 "+pkg);
        return "{\"ok\":"+r.contains("installed for user")+"}";
    }
    public String trim() throws IOException {
        long before=storage()[2];
        adb.shell("pm trim-caches 999999M");
        return "{\"before\":"+before+",\"after\":"+storage()[2]+"}";
    }
    public String files() throws IOException {
        String r=adb.shell("find /sdcard/ -path /sdcard/Android -prune -o -type f -exec stat -c '%s|%n' {} + 2>/dev/null");
        StringBuilder b=new StringBuilder("{\"files\":["); String sep="";
        for(String l:r.split("\n")){
            int i=l.indexOf('|'); if(i<1||!l.substring(0,i).matches("[0-9]+")) continue;
            String path=l.substring(i+1).replace("/sdcard//","/sdcard/");
            if(!Safety.deletableFile(path)) continue;
            b.append(sep).append("{\"path\":").append(j(path)).append(",\"size\":").append(l.substring(0,i)).append('}'); sep=",";
        }
        return b.append("]}").toString();
    }
    public String delete(String path) throws IOException {
        if(!Safety.deletableFile(path)) return "{\"ok\":false}";
        String r=adb.shell("rm -f -- "+Safety.quote(path)+" && echo TAMAM");
        return "{\"ok\":"+r.contains("TAMAM")+"}";
    }
}
