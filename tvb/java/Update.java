package __PKG__.tvb;

import java.io.*;
import java.net.*;

final class Update {
    static InputStream open(String url,int wait) throws IOException {
        HttpURLConnection h=(HttpURLConnection)new URL(url).openConnection();
        h.setConnectTimeout(wait); h.setReadTimeout(wait*3);
        if(h.getResponseCode()!=200) throw new IOException("HTTP "+h.getResponseCode());
        return h.getInputStream();
    }
    static String text(String url,int wait){
        try{
            InputStream in=open(url,wait);
            try{
                ByteArrayOutputStream b=new ByteArrayOutputStream(); byte[] buf=new byte[1024]; int n;
                while((n=in.read(buf))>0&&b.size()<4000) b.write(buf,0,n);
                return b.toString("UTF-8");
            } finally{ in.close(); }
        }catch(IOException e){ return ""; }
    }
}
