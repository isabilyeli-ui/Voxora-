package __PKG__.tvb;

import __PKG__.R;

import android.content.Context;
import android.util.Base64;
import java.io.IOException;

/** One shared connection for the screen and the phone remote. */
public final class App {
    private static final Adb adb=new Adb();
    public static synchronized Core core(Context c) throws Exception {
        if(!adb.isOpen()){
            try{
                adb.connect(host(c),5555,Adb.loadOrCreateKey(c.getFilesDir()),new Adb.Encoder(){
                    public String base64(byte[] b){ return Base64.encodeToString(b,Base64.NO_WRAP); }});
            }catch(Exception e){ adb.close(); throw e; }
        }
        return new Core(adb,c.getPackageName());
    }
    public static Cast cast(Context c) throws Exception {
        core(c); Cast t=new Cast(adb);
        android.content.SharedPreferences s=c.getSharedPreferences("s",0);
        t.style=s.getString("style","corner"); t.from=s.getString("from",""); t.ask=s.getString("ask","none");
        return t;
    }
    public static long pull(Context c,String path,java.io.OutputStream o) throws Exception { core(c); return adb.pull(path,o); }
    public static long push(Context c,java.io.InputStream in,String path) throws Exception { core(c); return adb.push(in,path); }
    public static String shell(Context c,String cmd) throws Exception {
        core(c);
        try{ return adb.shell(cmd); }
        catch(IOException e){ adb.close(); throw e; }
    }
    public static boolean isTv(Context c){ return c.getPackageManager().hasSystemFeature("android.software.leanback"); }
    /** The TV talks to itself; a phone talks to the address the person typed. */
    static String host(Context c) throws IOException {
        if(isTv(c)) return "127.0.0.1";
        String h=c.getSharedPreferences("s",0).getString("host","");
        if(!validHost(h)) throw new IOException("Önce TV'nin IP adresini yaz");
        return h;
    }
    static boolean validHost(String h){
        return h.matches("(10|192\\.168|172\\.(1[6-9]|2[0-9]|3[01]))(\\.[0-9]{1,3}){2,3}")
            ||h.matches("100\\.(6[4-9]|[7-9][0-9]|1[01][0-9]|12[0-7])(\\.[0-9]{1,3}){2}");
    }
    public static void reset(){ adb.close(); }
}
