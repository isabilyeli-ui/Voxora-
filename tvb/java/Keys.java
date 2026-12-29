package __PKG__.tvb;

import __PKG__.R;

import java.util.*;

/** The only commands the phone remote can run. */
public final class Keys {
    static final Map<String,String> C=new HashMap<String,String>();
    private static void k(String n,int code){ C.put(n,"input keyevent "+code); }
    private static void app(String n,String p){ C.put(n,"monkey -p "+p+" -c android.intent.category.LEANBACK_LAUNCHER 1"); }
    static {
        k("up",19); k("down",20); k("left",21); k("right",22); k("ok",23); k("back",4); k("home",3); k("menu",82);
        k("volup",24); k("voldown",25); k("mute",164); k("power",26); k("play",85); k("pause",127); k("prev",88); k("next",87);
        k("rew",89); k("ff",90); k("del",67); k("enter",66);
        app("youtube","com.google.android.youtube.tv"); app("voxora","com.dunyaradyo.app");
        app("files","com.xiaomi.mitv.mediaexplorer");
        C.put("settings","am start -a android.settings.SETTINGS");
        C.put("wifi","am start -a android.settings.WIFI_SETTINGS");
    }
    public static String command(String key,String text){
        if("text".equals(key)){
            if(text==null||text.length()>100||!text.matches("[ -~]+")) return null;
            return "input text "+Safety.quote(text.replace(" ","%s"));
        }
        return C.get(key);
    }
}
