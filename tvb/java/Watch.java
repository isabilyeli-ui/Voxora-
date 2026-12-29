package __PKG__.tvb;

import __PKG__.R;

import android.app.*;
import android.content.*;
import android.os.*;
import android.widget.Toast;

/** Twice a day: if storage is below the chosen limit, show a short message on screen. */
public class Watch extends BroadcastReceiver {
    static void schedule(Context c){
        AlarmManager a=(AlarmManager)c.getSystemService(Context.ALARM_SERVICE);
        PendingIntent p=PendingIntent.getBroadcast(c,2,new Intent(c,Watch.class),PendingIntent.FLAG_UPDATE_CURRENT|0x04000000);
        a.cancel(p);
        if(limit(c)>0) a.setInexactRepeating(AlarmManager.ELAPSED_REALTIME,SystemClock.elapsedRealtime()+AlarmManager.INTERVAL_HALF_DAY,AlarmManager.INTERVAL_HALF_DAY,p);
    }
    static int limit(Context c){ return c.getSharedPreferences("s",0).getInt("limit",500); }
    @Override public void onReceive(Context c,Intent i){ Plan.armAll(c); if(Intent.ACTION_BOOT_COMPLETED.equals(i.getAction())) Guard.start(c);
        if(Intent.ACTION_BOOT_COMPLETED.equals(i.getAction())){ schedule(c);
            if(Screen.isOn(c)||c.getSharedPreferences("s",0).getBoolean("finder",false)) try{ Screen.start(c,new Intent(c,Finds.class)); }catch(Exception ignored){}
            return; }
        long free=new StatFs(Environment.getDataDirectory().getPath()).getAvailableBytes()/1048576;
        if(limit(c)>0&&free<limit(c)) Finds.tell(c,"TV’de yer azaldı: "+free+" MB boş.");
        if(limit(c)>0&&free<limit(c))
            Toast.makeText(c,"Depo azaldı: "+free+" MB boş. Voxora TV Box'ı açabilirsin.",Toast.LENGTH_LONG).show();
    }
}
