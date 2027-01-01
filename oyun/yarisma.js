/* Uc fotografli yarisma: Resmi Tani, Neresi Bu, Dogru mu Yanlis mi. Kumanda: yonlerle sec, OK ile cevapla. 1-4 kisi sirayla. */
(function(){'use strict';
window.YARISMA=function(o){
var A=VXO.api,K=KIT,TUR=o.tip,N=1,puan,sira,soru,q,i,sec,sure,acik,karo,cevap,bekle,biten;
var RENK=['#ffd36b','#5fd0ff','#7be08a','#ff8ab0'];
function hazir(){
 var d=K.karistir(o.data.slice()).slice(0,Math.min(12,o.data.length));soru=d.slice(0,N===3?12:N>1?12:10)}
function kur(){puan=[0,0,0,0];i=0;biten=false;hazir();yeni()}
function yeni(){var s=soru[i];sira=i%N;sec=0;cevap=-1;bekle=0;sure=25;acik=0;
 if(TUR==='dy'){q={foto:s[2],metin:s[0],sec:['Doğru','Yanlış'],d:s[1]?0:1}}
 else{var y=K.karistir(o.data.filter(function(x){return x[0]!==s[0]}).slice()).slice(0,3).map(function(x){return x[0]});var c=K.karistir([s[0]].concat(y));q={foto:s[1],metin:o.soru,sec:c,d:c.indexOf(s[0])}}
 karo=[];for(var k=0;k<24;k++)karo.push(k);K.karistir(karo)}
function yer(k){if(TUR==='dy')return[170+k*320,400,300,100];return[170+(k%2)*315,392+(k>>1)*66,305,58]}
function sonra(){i++;if(i>=soru.length){biten=true;var t=puan.slice(0,N),m=Math.max.apply(0,t),kim=[];t.forEach(function(p,n){if(p===m)kim.push((n+1)+'. oyuncu')});
  A.bitir(N===1?'Toplam '+t[0]+' puan':(kim.length>1?'Berabere!':kim[0]+' kazandı!'),N===1?soru.length+' soru tamamlandı.':t.map(function(p,n){return(n+1)+'. oyuncu: '+p}).join('  ·  '));return}yeni()}
function cevapla(k){if(cevap!==-1||biten)return;cevap=k;bekle=2.2;
 if(k===q.d){var p=TUR==='resim'?Math.max(20,100-Math.floor(acik)*3):50+Math.max(0,Math.ceil(sure))*2;puan[sira]+=p;A.puan(p);A.bip(880,.15,'triangle');setTimeout(function(){A.bip(1175,.25,'triangle')},120);var r=yer(k);A.patla(r[0]+r[2]/2,r[1],'#7be08a',40)}
 else{A.bip(160,.35,'sawtooth');A.salla(8)}}
function tus(k){if(cevap!==-1)return;
 if(k==='ok')return cevapla(sec);
 if(TUR==='dy'){if(k==='sol')sec=0;if(k==='sag')sec=1}
 else{if(k==='sol')sec&=~1;if(k==='sag')sec|=1;if(k==='ust')sec&=~2;if(k==='alt')sec|=2}
 A.bip(520,.04)}
function dokun(tip,x,y){if(tip!=='bas'||cevap!==-1)return;for(var k=0;k<q.sec.length;k++){var r=yer(k);if(x>=r[0]&&x<=r[0]+r[2]&&y>=r[1]&&y<=r[1]+r[3]){sec=k;cevapla(k)}}}
function ilerle(dt){if(biten)return;if(cevap!==-1){bekle-=dt;if(bekle<=0)sonra();return}
 if(!K.tamam(K.foto(q.foto,880,600)))return;sure-=dt;if(TUR==='resim')acik=Math.min(22,acik+dt*1.15);if(sure<=0){cevap=-2;bekle=2.2;A.bip(160,.35,'sawtooth')}}
function satirla(g,t,gen){var w=t.split(' '),s=[''];w.forEach(function(k){var d=s[s.length-1],y=d?d+' '+k:k;if(g.measureText(y).width>gen&&d)s.push(k);else s[s.length-1]=y});return s}
function ciz(g){var f=K.foto(q.foto,880,600);K.zemin(g,q.foto,.86);
 var x=260,y=56,w=440,h=300;
 K.resim(g,f,x,y,w,h,18);
 if(TUR==='resim'&&cevap===-1){var kw=w/6,kh=h/4;g.save();K.kutu(g,x,y,w,h,18);g.clip();for(var n=Math.floor(acik)+2;n<24;n++){var c=karo[n]%6,r=karo[n]/6|0;g.fillStyle=(c+r)%2?'#232c52':'#1b2343';g.fillRect(x+c*kw,y+r*kh,kw+1,kh+1)}g.restore()}
 g.strokeStyle='#e7c384';g.lineWidth=3;K.kutu(g,x,y,w,h,18);g.stroke();
 if(TUR==='dy'){K.kutu(g,x,y+h-118,w,118,18,'rgba(6,9,20,.86)');g.font='800 24px system-ui,sans-serif';var s=satirla(g,q.metin,w-36);s.forEach(function(t,n){K.yazi(g,t,480,y+h-59+(n-(s.length-1)/2)*30,24,'#fff')})}
 else K.yazi(g,q.metin,480,374,19,'#e7c384');
 q.sec.forEach(function(t,k){var r=yer(k),renk='#ffffff1c',yz='#fff';if(cevap!==-1){if(k===q.d)renk='#1f9d55';else if(k===cevap)renk='#c22f3c'}else if(k===sec){renk='#e7c384';yz='#23150a'}
  K.kutu(g,r[0],r[1],r[2],r[3],16,renk);K.yazi(g,t,r[0]+r[2]/2,r[1]+r[3]/2+1,TUR==='dy'?32:22,yz);if(cevap===-1&&k===sec)K.secili(g,r[0],r[1],r[2],r[3],16)});
 /* skor ve sure */
 for(var n=0;n<N;n++){var yy=76+n*64,benim=n===sira;K.kutu(g,30,yy,180,52,12,benim?'#ffffff30':'#ffffff10');g.fillStyle=RENK[n];g.fillRect(30,yy,7,52);K.yazi(g,(n+1)+'. oyuncu',50,yy+17,16,'#fff','left');K.yazi(g,String(puan[n]),50,yy+37,18,RENK[n],'left')}
 var sn=Math.max(0,Math.ceil(sure));g.strokeStyle='#ffffff22';g.lineWidth=10;g.beginPath();g.arc(830,130,48,0,7);g.stroke();g.strokeStyle=sure<6?'#ff4d5e':'#e7c384';g.beginPath();g.arc(830,130,48,-1.5708,-1.5708+6.2832*Math.max(0,sure)/25);g.stroke();K.yazi(g,String(sn),830,132,32,'#fff');
 if(cevap!==-1)K.yazi(g,cevap===q.d?'Doğru!':cevap===-2?'Süre doldu':'Yanlış',830,220,28,cevap===q.d?'#7be08a':'#ff8a8a');
 if(!K.tamam(f))K.yazi(g,'Fotoğraf yükleniyor…',480,y+h/2,20,'#b9c2d8');
 A.ust('Soru '+(i+1)+' / '+soru.length)}
VXO({id:o.id,ad:o.ad,nasil:o.nasil,modlar:[1,2,3,4].map(function(n){return[n+' kişi',function(){N=n}]}),kur:kur,tus:tus,ilerle:ilerle,ciz:ciz,dokun:dokun});
};
})();
