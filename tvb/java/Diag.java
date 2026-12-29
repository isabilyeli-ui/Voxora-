package __PKG__.tvb;

import __PKG__.R;

/** Turns a technical failure into a cause and steps. "sure" is true only when the failure proves the cause. */
public final class Diag {
    private static String card(String title,String cause,boolean sure,String detail,String... steps){
        StringBuilder b=new StringBuilder("{\"error\":"+Core.j(detail)+",\"title\":"+Core.j(title)+",\"cause\":"+Core.j(cause)+",\"sure\":"+sure+",\"steps\":[");
        for(int i=0;i<steps.length;i++) b.append(i>0?",":"").append(Core.j(steps[i]));
        return b.append("]}").toString();
    }
    private static String net(String ip){ int i=ip.lastIndexOf('.'); return i<0?"":ip.substring(0,i); }
    /** phoneIp is empty when this device has no home network; host is the TV address ("" on the TV itself). */
    public static String explain(Throwable e,String phoneIp,String host){
        String d=e.getClass().getSimpleName()+": "+e.getMessage(), m=d.toLowerCase(java.util.Locale.US);
        boolean onTv=host.equals("127.0.0.1");
        if(m.contains("ip adresini yaz"))
            return card("TV seçilmedi","Henüz TV’nin IP adresi yazılmadı.",true,d,"“TV’mi otomatik bul” düğmesine bas.","Bulamazsa adresin son sayısını yaz.");
        if(!onTv&&phoneIp.length()==0)
            return card("Wi-Fi yok","Telefonun şu an ev ağına (Wi-Fi) bağlı değil.",true,d,"Telefonda Wi-Fi’yi aç.","TV ile aynı ağa bağlan.");
        if(m.contains("no space")||m.contains("insufficient_storage"))
            return card("TV’de yer yok","TV’nin depolaması dolu olduğu için işlem yapılamadı.",true,d,"Temizlik sayfasından yer aç.","Sonra tekrar gönder.");
        if(m.contains("update_incompatible"))
            return card("Kurulamadı","TV’de bu uygulamanın başka imzalı bir kopyası var.",true,d,"TV’de Voxora TV Box’ı kaldır.","Sonra telefondan tekrar “Kur” de.");
        if(m.contains("econnrefused")){
            if(onTv) return card("Ağ hata ayıklama kapalı","Cihaz bağlantıyı reddetti: hata ayıklama açık değil.",true,d,"Ayarlar, Geliştirici seçenekleri’ne gir.","“USB hata ayıklama” ve varsa “Ağ hata ayıklama”yı aç.");
            return card("Kapı kapalı","Bu adreste bir cihaz var ama bağlantıyı reddediyor: ağ hata ayıklama kapalı ya da bu adres TV’nin değil.",true,d,"TV’de “Ağ hata ayıklama”yı aç. TV yeniden başladıysa kapanmış olabilir.","IP adresinin TV’ninki olduğunu kontrol et.");
        }
        if(m.contains("zin verilmedi"))
            return card("TV izin vermedi","TV’deki “hata ayıklamaya izin ver” sorusu onaylanmadı.",true,d,"TV ekranına bak.","“Her zaman izin ver” kutusunu işaretle, “İzin ver”e bas.","Sonra tekrar dene.");
        if(m.contains("ehostunreach")||m.contains("enetunreach")||m.contains("noroutetohost")||m.contains("failed to connect")||m.contains("connect timed out")){
            if(!onTv&&!net(phoneIp).equals(net(host)))
                return card("Farklı ağ","Telefon "+net(phoneIp)+".x ağında, yazdığın TV adresi "+net(host)+".x ağında.",false,d,"İkisini aynı Wi-Fi’ye bağla.","TV’nin IP adresine yeniden bak.");
            return card("TV cevap vermiyor","O adresten hiç cevap gelmedi. TV kapalı olabilir ya da IP adresi değişmiş olabilir.",false,d,"TV’yi aç.","“TV’mi otomatik bul” ile yeniden ara.","Modemin misafir ağında olmadığından emin ol.");
        }
        if(m.contains("eof")||m.contains("reset")||m.contains("broken pipe")||m.contains("timed out")||m.contains("yarıda"))
            return card("Bağlantı koptu","İşlem sürerken bağlantı kesildi. TV uykuya geçmiş ya da Wi-Fi zayıflamış olabilir.",false,d,"TV’yi uyandır.","Modeme yaklaş ve tekrar dene.");
        return card("Bir şey ters gitti","Sebebini kesin olarak belirleyemedim.",false,d,"Tekrar dene.","Olmazsa TV’yi yeniden başlat.","Bu kartın fotoğrafını gönder.");
    }
}
