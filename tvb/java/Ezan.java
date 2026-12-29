package __PKG__.tvb;

import __PKG__.R;

import android.app.*;
import android.content.*;
import android.os.Build;
import android.util.Base64;
import java.io.*;
import java.net.*;
import java.util.*;

/** Prayer time cards on the TV. Times come from aladhan.com with the Diyanet method. */
public final class Ezan {
    static final String[][] TIMES={{"Fajr","Sabah"},{"Dhuhr","\u00D6\u011Fle"},{"Asr","\u0130kindi"},{"Maghrib","Ak\u015Fam"},{"Isha","Yats\u0131"}};
    /** The first of the five times after now, or -1 when all of today's have passed. */
    public static int next(int[] minutes,int now){
        for(int i=0;i<minutes.length;i++) if(minutes[i]>now) return i;
        return -1;
    }
    /** Reads "HH:MM" for a name out of the service's answer; -1 if absent. */
    public static int minute(String json,String name){
        java.util.regex.Matcher m=java.util.regex.Pattern.compile("\""+name+"\"\\s*:\\s*\"([0-2][0-9]):([0-5][0-9])").matcher(json);
        return m.find()?Integer.parseInt(m.group(1))*60+Integer.parseInt(m.group(2)):-1;
    }
    private static int[] fetch(String city,Calendar day) throws IOException {
        String u="https://api.aladhan.com/v1/timingsByCity/"+String.format(Locale.US,"%02d-%02d-%04d",day.get(Calendar.DATE),day.get(Calendar.MONTH)+1,day.get(Calendar.YEAR))
            +"?city="+city+"&country=Turkey&method=13";
        HttpURLConnection h=(HttpURLConnection)new URL(u).openConnection(); h.setConnectTimeout(5000); h.setReadTimeout(5000);
        BufferedReader in=new BufferedReader(new InputStreamReader(h.getInputStream(),"UTF-8"));
        StringBuilder b=new StringBuilder(); String l; while((l=in.readLine())!=null&&b.length()<20000) b.append(l); in.close();
        int[] t=new int[TIMES.length];
        for(int i=0;i<t.length;i++){ t[i]=minute(b.toString(),TIMES[i][0]); if(t[i]<0) throw new IOException("vakit yok"); }
        return t;
    }
    private static PendingIntent alarm(Context c){
        return PendingIntent.getBroadcast(c,7,new Intent(c,Plan.class).setAction("ezanfire"),PendingIntent.FLAG_UPDATE_CURRENT|0x04000000);
    }
    /** Fetch and set the next alarm. Network work, so it runs on its own thread. */
    static void refresh(final Context c,final BroadcastReceiver.PendingResult done){
        final SharedPreferences s=c.getSharedPreferences("ezan",0);
        final AlarmManager m=(AlarmManager)c.getSystemService(Context.ALARM_SERVICE);
        m.cancel(alarm(c));
        final String city=s.getString("city","");
        if(city.length()==0){ if(done!=null) done.finish(); return; }
        new Thread(){ public void run(){
            try{
                Calendar day=Calendar.getInstance();
                int now=day.get(Calendar.HOUR_OF_DAY)*60+day.get(Calendar.MINUTE);
                int[] t=fetch(city,day); int i=next(t,now);
                if(i<0){ day.add(Calendar.DATE,1); t=fetch(city,day); i=0; }
                day.set(Calendar.HOUR_OF_DAY,t[i]/60); day.set(Calendar.MINUTE,t[i]%60); day.set(Calendar.SECOND,0);
                s.edit().putString("name",TIMES[i][1]).commit();
                m.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,day.getTimeInMillis(),alarm(c));
            }catch(Exception noNetwork){
                // try again in half an hour
                m.set(AlarmManager.RTC_WAKEUP,System.currentTimeMillis()+1800000,alarm(c));
                s.edit().remove("name").commit();
            } finally{ if(done!=null) done.finish(); }
        }}.start();
    }
    static void fire(Context c,final BroadcastReceiver.PendingResult done){
        String name=c.getSharedPreferences("ezan",0).getString("name","");
        if(name.length()>0) try{
            Intent show=new Intent(c,Overlay.class).putExtra("kind","message").putExtra("style","corner").putExtra("ask","none")
                .putExtra("text",Base64.encodeToString((name+" ezan\u0131 vakti").getBytes("UTF-8"),Base64.NO_WRAP));
            if(Build.VERSION.SDK_INT>=26) Context.class.getMethod("startForegroundService",Intent.class).invoke(c,show); else c.startService(show);
        }catch(Exception ignored){}
        refresh(c,done); // the minute just shown is not "after now", so the following time is chosen
    }
}
