package __PKG__.tvb;

import __PKG__.R;

import java.io.*;
import java.net.*;
import java.util.regex.*;

/** Looks at a satellite receiver's own web page, only reading, so a real remote can be built for it later. */
public final class Sat {
    static final int[] PORTS={80,8080,8000,81,23,21,4000,5000,9000,20000};

    static boolean open(String host,int port){
        try{ Socket s=new Socket(); try{ s.connect(new InetSocketAddress(host,port),700); return true; } finally{ s.close(); } }
        catch(IOException e){ return false; }
    }
    /** One plain GET. Redirects are not followed, so nothing outside the given host is contacted. */
    public static String get(String host,int port,String path){
        try{
            Socket s=new Socket();
            try{
                s.connect(new InetSocketAddress(host,port),2000); s.setSoTimeout(3000);
                s.getOutputStream().write(("GET "+path+" HTTP/1.0\r\nHost: "+host+"\r\nConnection: close\r\n\r\n").getBytes("UTF-8"));
                ByteArrayOutputStream b=new ByteArrayOutputStream(); byte[] part=new byte[4096]; InputStream in=s.getInputStream();
                long until=System.currentTimeMillis()+6000;
                try{ int n; while((n=in.read(part))>0&&b.size()<20000&&System.currentTimeMillis()<until) b.write(part,0,n); }catch(SocketTimeoutException slow){}
                return b.toString("UTF-8");
            } finally{ s.close(); }
        }catch(IOException e){ return ""; }
    }
    /** Hides anything that looks like a password, account or hardware address before the text is shared. */
    public static String hide(String t){
        t=t.replaceAll("(?i)((?:pass(?:word|wd)?|pwd|psk|token|secret|sifre|user(?:name)?)[\"']?\\s*(?:value)?\\s*[=:]\\s*[\"']?)[^\"'&\\s<>;,]+","$1***");
        t=t.replaceAll("(?i)(name=[\"'](?:pass\\w*|pwd|psk|token)[\"'][^>]*value=[\"'])[^\"']*","$1***");
        return t.replaceAll("(?i)\\b([0-9a-f]{2}:){5}[0-9a-f]{2}\\b","**:**");
    }
    /** Local files a page refers to (scripts and frames). */
    public static java.util.List<String> linked(String page){
        java.util.List<String> out=new java.util.ArrayList<String>();
        Matcher m=Pattern.compile("(?i)<(?:script|frame|iframe)[^>]*\\ssrc\\s*=\\s*[\"']?([^\"' >]+)").matcher(page);
        while(m.find()&&out.size()<6){
            String p=m.group(1);
            if(p.contains("//")||p.contains(":")||!p.matches("[A-Za-z0-9_./?=&%-]+")) continue;
            out.add(p.startsWith("/")?p:"/"+p.replaceFirst("^\\./",""));
        }
        return out;
    }
    public static String report(String host,int[] ports){
        StringBuilder r=new StringBuilder("Voxora TV Box alici raporu\n"), open=new StringBuilder(); int web=0;
        for(int p:ports) if(open(host,p)){
            open.append(p).append(' ');
            if(web==0&&p!=23&&p!=21&&get(host,p,"/").startsWith("HTTP/")) web=p;
        }
        r.append("Acik kapilar: ").append(open.length()>0?open.toString().trim():"yok").append('\n');
        r.append("Web sayfasi: ").append(web>0?String.valueOf(web):"yok").append('\n');
        if(web>0){
            String page=get(host,web,"/"); r.append("\n--- / ---\n").append(page);
            for(String path:linked(page)){ if(r.length()>60000) break; r.append("\n--- ").append(path).append(" ---\n").append(get(host,web,path)); }
        }
        return hide(r.length()>70000?r.substring(0,70000):r.toString());
    }
}
