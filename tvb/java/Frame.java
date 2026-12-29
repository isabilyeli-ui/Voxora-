package __PKG__.tvb;

import __PKG__.R;

import android.graphics.Bitmap;
import android.os.Handler;
import android.service.dreams.DreamService;
import android.widget.*;
import java.io.File;

/** Screen saver: the family's photos, one after another. */
public class Frame extends DreamService {
    private final Handler later=new Handler(); private Runnable tick;
    @Override public void onAttachedToWindow(){
        super.onAttachedToWindow();
        setInteractive(false); setFullscreen(true);
        final File[] all=new File(Cast.DIR+"cerceve").listFiles();
        String b64=getSharedPreferences("board",0).getString("t",""), board="";
        try{ board=new String(android.util.Base64.decode(b64,0),"UTF-8"); }catch(Exception ignored){}
        if(all==null||all.length==0){
            TextView t=new TextView(this); t.setText(board.length()>0?"Aile panosu\n\n"+board:"Çerçevede fotoğraf yok. Telefondan gönder."); t.setTextSize(30); t.setTextColor(0xffffffff);
            t.setGravity(android.view.Gravity.CENTER); setContentView(t); return;
        }
        java.util.Arrays.sort(all);
        final ImageView v=new ImageView(this); v.setBackgroundColor(0xff000000); v.setScaleType(ImageView.ScaleType.FIT_CENTER);
        FrameLayout page=new FrameLayout(this); page.addView(v,new FrameLayout.LayoutParams(-1,-1));
        if(board.length()>0){ // the family list sits in the corner of the photos
            TextView n=new TextView(this); n.setText(board); n.setTextSize(20); n.setTextColor(0xffffffff); n.setBackgroundColor(0xc00a1430); n.setPadding(24,16,24,16); n.setMaxLines(12);
            FrameLayout.LayoutParams at=new FrameLayout.LayoutParams(-2,-2,android.view.Gravity.BOTTOM|android.view.Gravity.LEFT); at.setMargins(32,32,32,32); page.addView(n,at);
        }
        setContentView(page);
        tick=new Runnable(){ int n=0; public void run(){
            Bitmap b=Overlay.picture(all[n++%all.length].getAbsolutePath(),1920);
            if(b!=null){ v.setImageBitmap(b); v.setAlpha(0f); v.animate().alpha(1f).setDuration(1500).start(); }
            later.postDelayed(this,12000); }};
        tick.run();
    }
    @Override public void onDetachedFromWindow(){ if(tick!=null) later.removeCallbacks(tick); super.onDetachedFromWindow(); }
}
