package __PKG__.tvb;

import __PKG__.R;

import android.app.*;
import android.content.*;
import android.net.Uri;
import android.util.Base64;
import java.util.*;

/** Planned messages, kept on the TV. Adding and listing is possible only over ADB (manifest permission). */
public class Plan extends BroadcastReceiver {
    private static SharedPreferences store(Context c){ return c.getSharedPreferences("plan",0); }

    private static PendingIntent alarm(Context c,String id){
        Intent i=new Intent(c,Plan.class).setAction("fire").setData(Uri.parse("plan:"+id));
        return PendingIntent.getBroadcast(c,0,i,PendingIntent.FLAG_UPDATE_CURRENT|0x04000000);
    }
    private static void arm(Context c,String id,long at){
        AlarmManager m=(AlarmManager)c.getSystemService(Context.ALARM_SERVICE);
        m.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,at,alarm(c,id));
    }
    /** After a restart every alarm has to be set again. Value: at|repeat|text|from|aloud */
    static void armAll(Context c){
        Ezan.refresh(c,null);
        for(Map.Entry<String,?> e:store(c).getAll().entrySet()){
            String[] v=String.valueOf(e.getValue()).split("\\|",-1);
            long at=When.next(Long.parseLong(v[0]),v[1],System.currentTimeMillis());
            if(at==0) store(c).edit().remove(e.getKey()).commit();
            else arm(c,e.getKey(),at);
        }
    }
    /** Answers given with the TV remote, newest last: time|what|text64 */
    static void reply(Context c,String what,String text){
        SharedPreferences s=c.getSharedPreferences("reply",0);
        TreeMap<String,Object> all=new TreeMap<String,Object>(s.getAll());
        SharedPreferences.Editor e=s.edit();
        while(all.size()>=300) e.remove(all.pollFirstEntry().getKey());
        e.putString(String.valueOf(System.currentTimeMillis()),what+"|"+Base64.encodeToString(utf(text),Base64.NO_WRAP)).commit();
    }
    private static byte[] utf(String t){ try{ return t.getBytes("UTF-8"); }catch(java.io.UnsupportedEncodingException e){ return new byte[0]; } }
    static void again(Context c,String text,int minutes){
        String id="p"+System.currentTimeMillis();
        long at=System.currentTimeMillis()+minutes*60000L;
        store(c).edit().putString(id,at+"|once|"+Base64.encodeToString(utf(text),Base64.NO_WRAP)+"||1|big|med").commit();
        arm(c,id,at);
    }
    @Override public void onReceive(Context c,Intent in){
        String a=String.valueOf(in.getAction());
        if(a.equals("add")){
            String id=in.getStringExtra("id"), v=in.getStringExtra("v");
            if(id==null||v==null||!v.matches("[0-9]{12,14}\\|(once|day|week|month|year)\\|[A-Za-z0-9+/=]+\\|[A-Za-z0-9+/=]*\\|[01](\\|(corner|big|full))?(\\|(none|reply|med|urgent|well|vote))?")||store(c).getAll().size()>=50) return;
            store(c).edit().putString(id,v).commit();
            String[] f=v.split("\\|",-1);
            long at=When.next(Long.parseLong(f[0]),f[1],System.currentTimeMillis());
            if(at>0) arm(c,id,at);
            setResultCode(7);
        } else if(a.equals("list")){
            StringBuilder b=new StringBuilder();
            for(Map.Entry<String,?> e:store(c).getAll().entrySet()) b.append(e.getKey()).append('|').append(e.getValue()).append('\n');
            setResultCode(7);
            setResultData(Base64.encodeToString(b.toString().getBytes(),Base64.NO_WRAP));
        } else if(a.equals("del")||a.equals("clear")){
            Set<String> ids=a.equals("del")?Collections.singleton(String.valueOf(in.getStringExtra("id"))):new HashSet<String>(store(c).getAll().keySet());
            for(String id:ids){
                ((AlarmManager)c.getSystemService(Context.ALARM_SERVICE)).cancel(alarm(c,id));
                store(c).edit().remove(id).commit();
            }
            setResultCode(7);
        } else if(a.equals("replies")){
            StringBuilder b=new StringBuilder();
            for(Map.Entry<String,?> e:new TreeMap<String,Object>(c.getSharedPreferences("reply",0).getAll()).entrySet()) b.append(e.getKey()).append('|').append(e.getValue()).append('\n');
            setResultCode(7); setResultData(Base64.encodeToString(utf(b.toString()),Base64.NO_WRAP));
        } else if(a.equals("noreplies")){
            c.getSharedPreferences("reply",0).edit().clear().commit(); setResultCode(7);
        } else if(a.equals("guard")){
            long[] s=Guard.read(c);
            int limit=in.getIntExtra("limit",-1), add=in.getIntExtra("add",0);
            if(limit>=0&&limit<=1440){ s[2]=limit; if(limit==0){ s[1]=0; s[3]=0; } }
            Limit.left(s,Guard.today(),0);
            if(add>0&&add<=600) s[3]+=add;
            Guard.write(c,s);
            setResultCode(7); setResultData(s[2]+","+s[1]/60+","+s[3]);
        } else if(a.equals("rules")){
            SharedPreferences.Editor e=Guard.store(c).edit();
            int from=in.getIntExtra("from",-2), to=in.getIntExtra("to",-2), vol=in.getIntExtra("vol",-2);
            if(from>=-1&&from<1440&&to>=-1&&to<1440){ e.putInt("from",from).putInt("to",to).putLong("skip",0); }
            if(vol>=0&&vol<=100) e.putInt("vol",vol);
            e.commit(); setResultCode(7);
            SharedPreferences g=Guard.store(c);
            setResultData(g.getInt("from",-1)+","+g.getInt("to",-1)+","+g.getInt("vol",0)+","+(Guard.needed(g)?1:0));
        } else if(a.equals("board")){
            String t=in.getStringExtra("t"); if(t==null) t="";
            if(t.matches("[A-Za-z0-9+/=]{0,4000}")){ c.getSharedPreferences("board",0).edit().putString("t",t).commit(); setResultCode(7); }
        } else if(a.equals("phone")){
            String ip=String.valueOf(in.getStringExtra("ip")), key=String.valueOf(in.getStringExtra("key"));
            if(App.validHost(ip)&&key.matches("[0-9a-f]{16,64}")){ c.getSharedPreferences("phone",0).edit().putString("ip",ip).putString("key",key).commit(); setResultCode(7); }
        } else if(a.equals("ezan")){
            String city=in.getStringExtra("city"); if(city==null||!city.matches("[A-Za-z]{2,30}")) city="";
            c.getSharedPreferences("ezan",0).edit().clear().putString("city",city).commit();
            setResultCode(7); Ezan.refresh(c,goAsync());
        } else if(a.equals("ezanfire")){
            Ezan.fire(c,goAsync());
        } else if(a.equals("fire")&&in.getData()!=null){
            String id=in.getData().getSchemeSpecificPart(), v=store(c).getString(id,null);
            if(v==null) return;
            String[] f=v.split("\\|",-1);
            String style=f.length>5?f[5]:"corner";
            String ask=f.length>6?f[6]:"none";
            boolean over=!ask.equals("urgent")&&Cast.over("message",style,ask);
            Intent show=new Intent(c,over?Overlay.class:ShowActivity.class).putExtra("style",style).putExtra("ask",ask)
                .putExtra("kind",ask.equals("urgent")?"urgent":"message").putExtra("text",f[2]).putExtra("from",f[3]).putExtra("aloud",f[4].equals("1"));
            if(!over) c.startActivity(show.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            else if(android.os.Build.VERSION.SDK_INT>=26) try{ Context.class.getMethod("startForegroundService",Intent.class).invoke(c,show); }catch(Exception ignored){}
            else c.startService(show);
            if(f[1].equals("once")) store(c).edit().remove(id).commit();
            else arm(c,id,When.next(Long.parseLong(f[0]),f[1],System.currentTimeMillis()+60000));
        }
    }
}
