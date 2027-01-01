/* Yeni oyunlarin ortak cizim yardimcilari: gercek fotograf zemin, kartlar, yazi, tus tekrari */
(function(){'use strict';
var K=window.KIT={},R={};
K.url=function(id,w,h){return 'https://images.unsplash.com/photo-'+id+'?w='+w+'&h='+h+'&fit=crop&auto=format&q=72'};
K.foto=function(id,w,h){var k=id+w+'x'+h;if(!R[k]){R[k]=new Image();R[k].src=K.url(id,w,h)}return R[k]};
K.tamam=function(i){return i.complete&&i.naturalWidth>0};
K.kutu=function(g,x,y,w,h,r,renk){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();if(renk){g.fillStyle=renk;g.fill()}};
K.resim=function(g,i,x,y,w,h,r){g.save();K.kutu(g,x,y,w,h,r||0);g.clip();if(K.tamam(i)){var s=Math.max(w/i.naturalWidth,h/i.naturalHeight),sw=w/s,sh=h/s;g.drawImage(i,(i.naturalWidth-sw)/2,(i.naturalHeight-sh)/2,sw,sh,x,y,w,h)}else{var d=g.createLinearGradient(x,y,x+w,y+h);d.addColorStop(0,'#243055');d.addColorStop(1,'#0d1224');g.fillStyle=d;g.fillRect(x,y,w,h)}g.restore()};
K.zemin=function(g,id,koyu){K.resim(g,K.foto(id,960,540),0,0,960,540,0);g.fillStyle='rgba(6,9,20,'+(koyu==null?.82:koyu)+')';g.fillRect(0,0,960,540)};
K.yazi=function(g,t,x,y,boy,renk,hiza,serif){g.font=(serif?'900 ':'800 ')+boy+'px '+(serif?'Georgia,serif':'system-ui,sans-serif');g.fillStyle=renk||'#fff';g.textAlign=hiza||'center';g.textBaseline='middle';g.fillText(t,x,y)};
K.secili=function(g,x,y,w,h,r){g.save();g.shadowColor='#ffd36b';g.shadowBlur=22;g.strokeStyle='#fff';g.lineWidth=4;K.kutu(g,x-4,y-4,w+8,h+8,(r||10)+4);g.stroke();g.restore()};
K.karistir=function(a){for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a};
var son={};
/* basili tutulan yon tusu: saniyede ~7 kez tekrarlar */
K.tekrar=function(uzun,f){var z=performance.now();['sol','sag','ust','alt'].forEach(function(k){if(uzun[k]&&z-(son[k]||0)>140){son[k]=z;f(k)}})};
})();
