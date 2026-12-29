package __PKG__.tvb;

import __PKG__.R;

import java.util.*;

/** Only what is listed here (or installed by the person) can ever be removed. */
public final class Safety {
    public static final Map<String,String[]> SAFE=new LinkedHashMap<String,String[]>();
    private static void a(String p,String name,String why){ SAFE.put(p,new String[]{name,why}); }
    static {
        a("com.netflix.ninja","Netflix","Film ve dizi uygulaması");
        a("com.amazon.amazonvideo.livingroom","Prime Video","Film ve dizi uygulaması");
        a("com.google.android.videos","Google TV Filmler","Film kiralama uygulaması");
        a("com.google.android.youtube.tvmusic","YouTube Music","Müzik uygulaması");
        a("com.google.android.play.games","Play Oyunlar","Oyun servisi");
        a("com.google.android.marvin.talkback","TalkBack","Ekran okuyucu. Görme desteği kullanıyorsan kaldırma");
        a("com.miui.tv.analytics","Xiaomi Analiz","Kullanım verisi toplar");
        a("com.google.android.feedback","Geri Bildirim","Google hata bildirimi");
        a("com.android.printspooler","Yazdırma","TV'de gerekmez");
        a("com.mitv.tvhome.oemtab","Mi TV sekmesi","Ana ekran eki");
        a("com.mitv.tvhome.michannel","Mi Kanalı","Ana ekran kanalı");
        a("com.mitv.tvhome.mitvplus","Mi TV+","Canlı yayın uygulaması");
        a("com.mitv.tvhome.atv","Mi TV Ana Ekran","Ek ana ekran");
        a("com.xm.webcontent","Web İçerik","Xiaomi tanıtım içeriği");
        a("com.xiaomi.tvqs.overseas","Hızlı Başlangıç","Xiaomi tanıtım paketi");
        a("com.xiaomi.mimusic2","Mi Müzik","Müzik çalar");
        a("com.mitv.gallery","Mi Galeri","Fotoğraf uygulaması");
        a("com.mitv.videoplayer","Mi Video","Video oynatıcı");
        a("com.android.dreams.basic","Basit ekran koruyucu","Ekran koruyucu");
        a("com.google.android.apps.tv.dreamx","Ortam modu","Ekran koruyucu");
        a("com.xiaomi.mitv.smartshare","Akıllı Paylaşım","Telefondan paylaşma eki");
        a("com.xiaomi.wfdsinkhelperservice","Ekran Yansıtma","Yansıtma kullanıyorsan kaldırma");
    }
    public static boolean validPackage(String p){ return p!=null&&p.matches("[A-Za-z0-9_.]+"); }
    public static boolean removable(String p,Set<String> user,String home,String self){
        if(!validPackage(p)||p.equals(self)||p.equals(home)) return false;
        return SAFE.containsKey(p)||user.contains(p);
    }
    public static boolean deletableFile(String f){
        return f!=null&&f.startsWith("/sdcard/")&&!f.contains("/../")&&!f.endsWith("/..")
            &&!f.startsWith("/sdcard/Android/")&&f.indexOf('\n')<0&&f.indexOf('\0')<0;
    }
    public static String quote(String s){ return "'"+s.replace("'","'\\''")+"'"; }
}
