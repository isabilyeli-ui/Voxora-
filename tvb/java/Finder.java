package __PKG__.tvb;

import __PKG__.R;

import java.net.*;
import java.util.*;
import java.util.concurrent.*;

/** Looks for devices with network debugging (port 5555) on the home network only. */
public final class Finder {
    public static List<String> find(final String prefix,int from,int to,final int port) throws InterruptedException {
        final List<String> found=Collections.synchronizedList(new ArrayList<String>());
        ExecutorService pool=Executors.newFixedThreadPool(40);
        for(int i=from;i<=to;i++){
            final String host=prefix+i;
            pool.execute(new Runnable(){ public void run(){
                Socket s=new Socket();
                try{ s.connect(new InetSocketAddress(host,port),600); found.add(host); }
                catch(Exception ignored){}
                finally{ try{ s.close(); }catch(Exception ignored){} }
            }});
        }
        pool.shutdown();
        pool.awaitTermination(20,TimeUnit.SECONDS);
        return new ArrayList<String>(found);
    }
}
