package __PKG__.tvb;

import __PKG__.R;

import android.content.Context;
import java.io.*;
import java.net.*;

/** Finding screens on the home network and simple connection tests. */
public class Net {
    /** This device's address on the home network. Mobile data and VPN also use private addresses, so Wi-Fi and cable go first. */
    static String ip(){
        String other="";
        try{
            for(NetworkInterface n:java.util.Collections.list(NetworkInterface.getNetworkInterfaces())){
                String name=n.getName();
                if(name.startsWith("rmnet")||name.startsWith("tun")||name.startsWith("ppp")||name.startsWith("ccmni")||name.startsWith("v4-")) continue;
                for(InetAddress a:java.util.Collections.list(n.getInetAddresses()))
                    if(a instanceof Inet4Address&&a.isSiteLocalAddress()){
                        if(name.startsWith("wlan")||name.startsWith("eth")) return a.getHostAddress();
                        if(other.length()==0) other=a.getHostAddress();
                    }
            }
        }catch(SocketException ignored){}
        return other;
    }
    /** One line out, one line back. null when there is no answer. */
    static String ask(String host,String line,int wait){
        try{
            Socket s=new Socket();
            try{
                s.connect(new InetSocketAddress(host,Finds.PORT),wait); s.setSoTimeout(wait);
                s.getOutputStream().write((line+"\n").getBytes("UTF-8"));
                return Screen.line(s.getInputStream());
            } finally{ s.close(); }
        }catch(IOException e){ return null; }
    }
    static String screens() throws InterruptedException {
        String me=ip();
        StringBuilder b=new StringBuilder("{\"ok\":true,\"ip\":"+Core.j(me)+",\"found\":[");
        if(me.length()>0){
            String sep="";
            for(String h:Finder.find(me.substring(0,me.lastIndexOf('.')+1),1,254,Finds.PORT)){
                if(h.equals(me)) continue;
                String r=ask(h,"WHO",2500);
                if(r==null||!r.startsWith("SCREEN ")) continue;
                b.append(sep).append("{\"ip\":").append(Core.j(h)).append(",\"name\":").append(Core.j(r.substring(7))).append("}"); sep=",";
            }
        }
        return b.append("]}").toString();
    }
    /** "4 packets transmitted, 4 received, 0% packet loss" and "rtt min/avg/max = a/b/c" */
    static String readPing(String out){
        int loss=100; double ms=-1;
        java.util.regex.Matcher m=java.util.regex.Pattern.compile("([0-9]+)% packet loss").matcher(out);
        if(m.find()) loss=Integer.parseInt(m.group(1));
        m=java.util.regex.Pattern.compile("= [0-9.]+/([0-9.]+)/").matcher(out);
        if(m.find()) ms=Double.parseDouble(m.group(1));
        return "{\"loss\":"+loss+",\"ms\":"+Math.round(ms)+"}";
    }
    private static String run(String... command){
        try{
            Process p=Runtime.getRuntime().exec(command);
            BufferedReader r=new BufferedReader(new InputStreamReader(p.getInputStream()));
            StringBuilder b=new StringBuilder(); String l;
            while((l=r.readLine())!=null) b.append(l).append('\n');
            p.waitFor(); return b.toString();
        }catch(Exception e){ return ""; }
    }
    private static String ping(String host){ return readPing(run("ping","-c","4","-W","2",host)); }
    static String checkPhone(Context c){
        String gateway=""; int rssi=0;
        try{
            android.net.wifi.WifiManager w=(android.net.wifi.WifiManager)c.getApplicationContext().getSystemService(Context.WIFI_SERVICE);
            int g=w.getDhcpInfo().gateway;
            if(g!=0) gateway=(g&255)+"."+((g>>8)&255)+"."+((g>>16)&255)+"."+((g>>24)&255);
            rssi=w.getConnectionInfo().getRssi();
        }catch(Exception ignored){}
        boolean dns;
        try{ InetAddress.getByName("www.google.com"); dns=true; }catch(IOException e){ dns=false; }
        return "{\"ok\":true,\"ip\":"+Core.j(ip())+",\"gateway\":"+Core.j(gateway)+",\"gw\":"+(gateway.length()>0?ping(gateway):"null")+",\"net\":"+ping("1.1.1.1")+",\"dns\":"+dns+",\"rssi\":"+(rssi>-120&&rssi<0?rssi:0)+"}";
    }
}
