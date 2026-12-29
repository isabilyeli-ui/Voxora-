package __PKG__.tvb;

import __PKG__.R;

import android.app.ActivityManager;
import android.content.*;
import android.os.*;
import android.util.DisplayMetrics;

/** Facts about the device the app runs on, shown on the opening screen only. */
final class Info {
    static String json(android.app.Activity c){
        StringBuilder b=new StringBuilder("{");
        try{
            ActivityManager.MemoryInfo m=new ActivityManager.MemoryInfo();
            ((ActivityManager)c.getSystemService(Context.ACTIVITY_SERVICE)).getMemoryInfo(m);
            StatFs s=new StatFs(Environment.getDataDirectory().getPath());
            DisplayMetrics d=new DisplayMetrics();
            c.getWindowManager().getDefaultDisplay().getRealMetrics(d);
            Intent bat=c.registerReceiver(null,new IntentFilter(Intent.ACTION_BATTERY_CHANGED));
            int level=bat==null?-1:bat.getIntExtra("level",-1), scale=bat==null?100:bat.getIntExtra("scale",100);
            String url=RemoteService.address();
            b.append("\"maker\":").append(Core.j(Build.MANUFACTURER)).append(",\"model\":").append(Core.j(Build.MODEL))
             .append(",\"android\":").append(Core.j(Build.VERSION.RELEASE)).append(",\"abi\":").append(Core.j(Build.SUPPORTED_ABIS[0]))
             .append(",\"cores\":").append(Runtime.getRuntime().availableProcessors())
             .append(",\"ramTotal\":").append(m.totalMem/1048576).append(",\"ramFree\":").append(m.availMem/1048576)
             .append(",\"diskTotal\":").append(s.getTotalBytes()/1048576).append(",\"diskFree\":").append(s.getAvailableBytes()/1048576)
             .append(",\"screen\":").append(Core.j(d.widthPixels+" x "+d.heightPixels))
             .append(",\"battery\":").append(level<0||scale<=0?-1:level*100/scale)
             .append(",\"ip\":").append(Core.j(url.replace("http://","").replace(":8775","")));
        }catch(Exception ignored){}
        return b.append('}').toString();
    }
}
