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
/* pikselli solen: K.patlat ile firlat, her karede K.solen(g) ciz */
var KONF=[],zk=0,PIX=['#ffd36b','#ff5d8f','#5fd0ff','#7be08a','#c79bff','#fff','#ff9f43'];
K.patlat=function(x,y,n,hiz){for(var k=0;k<n&&KONF.length<360;k++){var a=Math.random()*6.283,v=(.3+Math.random())*hiz;KONF.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-hiz*.5,o:1.6+Math.random(),b:5+((Math.random()*3)|0)*3,c:PIX[(Math.random()*PIX.length)|0]})}};
K.solen=function(g){var z=performance.now(),d=Math.min(.05,(z-(zk||z))/1000);zk=z;
 for(var k=KONF.length-1;k>=0;k--){var p=KONF[k];p.o-=d;if(p.o<=0||p.y>560){KONF.splice(k,1);continue}p.vy+=420*d;p.vx*=.985;p.x+=p.vx*d;p.y+=p.vy*d;g.globalAlpha=Math.min(1,p.o);g.fillStyle=p.c;g.fillRect(p.x-p.b/2|0,p.y-p.b/2|0,p.b,p.b)}g.globalAlpha=1};
/* Turk kahvesi havasi: takilmalar, cay bardagi, cini/kilim zemin */
var LAF={bekle:['Hadi oynasana, sıra sende!','Uyudun mu be ustam?','Çayın soğudu, hadi!','Düşünürken yaşlandık valla.','Akşama kadar bekleriz, sen rahat ol.','Taş mı sayıyorsun, oyna!'],
cek:['Bismillah, gelsin güzeli!','Bu sefer tutacak.','Bakalım ne çıkacak.'],yerden:['Oo, yerden aldı; bir işler dönüyor!','O taşı sana yaramaz sandım.'],at:['Al bakalım, hayrını gör.','Bu bana lazım değil.','Buyur, ikramım olsun.'],
kir:['Kırdım, kusura bakma!','Geç, kapıda bekle!','Acıdı mı?'],dubes:['Zar tutma usta!','Şans senden yana bugün!','Bu zar ısmarlama mı?'],gele:['Gele! Otur bakalım.','Zar sana küstü.'],
kazan:['Çaylar senden!','Bu iş böyle oynanır!','Yarın yine beklerim.'],mars:['Mars oldun, geçmiş olsun!'],el:['El benim!','Gel bakalım buraya.'],koz:['Koz bende, ayağınızı denk alın!'],ihale:['Yürek yemiş!','Bakalım tutacak mı?'],batti:['Battın hocam, geçmiş olsun!'],pas:['Ben yokum bu turda.','Pas, çayımı içeceğim.']};
var laf={t:'',son:'',z:0},sabir=0,lafA=0;
K.laf=function(kim,tur,olasilik){var z=performance.now();if(olasilik&&Math.random()>olasilik)return laf.t;if(olasilik&&z-lafA<5000)return laf.t;var L=LAF[tur]||[],s;do{s=L[Math.random()*L.length|0]}while(L.length>1&&s===laf.son);if(!s)return'';laf={t:kim+': “'+s+'”',son:s,z:z+3600};lafA=z;return laf.t};
K.lafAl=function(){return performance.now()<laf.z?laf.t:''};
K.bekle=function(dt,insan,kim){if(!insan){sabir=0;return}sabir+=dt;if(sabir>9){sabir=-4;K.laf(kim,'bekle')}};
K.lafCiz=function(g,x,y){var t=K.lafAl();if(!t)return;g.font='800 17px system-ui,sans-serif';var w=(g.measureText?g.measureText(t).width:t.length*9)+36;g.save();g.shadowColor='#000a';g.shadowBlur=14;K.kutu(g,x-w/2,y-19,w,38,19,'#fff8e6');g.restore();g.fillStyle='#fff8e6';g.beginPath();g.moveTo(x-9,y+17);g.lineTo(x+3,y+30);g.lineTo(x+11,y+17);g.fill();K.yazi(g,t,x,y+1,17,'#3a2206')};
K.cay=function(g,x,y,r){var i=K.foto('1579005162638-11c872e1586e',240,240);if(!K.tamam(i))return;g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();g.drawImage(i,x-r,y-r,r*2,r*2);g.restore();g.strokeStyle='#e7c384';g.lineWidth=3;g.beginPath();g.arc(x,y,r,0,7);g.stroke()};
/* fotograf cerceveli masa: kenarda cini ya da kilim gorunur */
K.masa=function(g,id,renk){K.zemin(g,id,.18);g.save();g.shadowColor='#000c';g.shadowBlur=22;K.kutu(g,24,58,912,458,26,renk);g.restore();g.strokeStyle='#e7c384';g.lineWidth=3;K.kutu(g,24,58,912,458,26);g.stroke();g.strokeStyle='#1fb5b0';g.lineWidth=2;K.kutu(g,31,65,898,444,20);g.stroke()};
})();
