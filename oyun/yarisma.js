/* Uc fotografli yarisma: Resmi Tani, Neresi Bu, Dogru mu Yanlis mi. Kumanda: yonlerle sec, OK ile cevapla. 1-4 kisi sirayla. */
(function(){'use strict';
window.YARISMA=function(o){
var A=VXO.api,K=KIT,TUR=o.tip,N=1,puan,sira,soru,q,i,sec,sure,acik,karo,cevap,bekle,biten,son=0,kazanc=0,KONF=[],kutlama=0,fisek=0,ozet=null,zk=0;
var PIX=['#ffd36b','#ff5d8f','#5fd0ff','#7be08a','#c79bff','#fff','#ff9f43'];
/* pikselli solen */
function patlat(x,y,n,hiz){for(var k=0;k<n&&KONF.length<420;k++){var a=Math.random()*6.283,v=(.3+Math.random())*hiz;KONF.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-hiz*.5,o:1.6+Math.random(),b:5+((Math.random()*3)|0)*3,c:PIX[(Math.random()*PIX.length)|0]})}}
function solen(g){var z=performance.now(),d=Math.min(.05,(z-(zk||z))/1000);zk=z;
 for(var k=KONF.length-1;k>=0;k--){var p=KONF[k];p.o-=d;if(p.o<=0||p.y>560){KONF.splice(k,1);continue}p.vy+=420*d;p.vx*=.985;p.x+=p.vx*d;p.y+=p.vy*d;g.globalAlpha=Math.min(1,p.o);g.fillStyle=p.c;g.fillRect(p.x-p.b/2|0,p.y-p.b/2|0,p.b,p.b)}g.globalAlpha=1}
/* daha once cikan sorular, hepsi bitmeden tekrar gelmesin */
function gorulen(){try{return JSON.parse(localStorage.getItem('vxq-'+o.id)||'[]')}catch(e){return[]}}
var RENK=['#ffd36b','#5fd0ff','#7be08a','#ff8ab0'];
function hazir(){var n=N===3?12:N>1?12:10,g=gorulen(),yeni=o.data.filter(function(x){return g.indexOf(x[0])<0});
 if(yeni.length<n){g=[];yeni=o.data.slice()}soru=K.karistir(yeni.slice()).slice(0,n);
 try{localStorage.setItem('vxq-'+o.id,JSON.stringify(g.concat(soru.map(function(x){return x[0]}))))}catch(e){}}
function kur(){puan=[0,0,0,0];i=0;biten=false;ozet=null;KONF=[];hazir();yeni()}
function yeni(){var s=soru[i];sira=i%N;sec=0;cevap=-1;bekle=0;sure=25;acik=0;
 if(TUR==='dy'){q={foto:s[2],metin:s[0],sec:['Doğru','Yanlış'],d:s[1]?0:1}}
 else{var y=K.karistir(o.data.filter(function(x){return x[0]!==s[0]}).slice()).slice(0,3).map(function(x){return x[0]});var c=K.karistir([s[0]].concat(y));q={foto:s[1],metin:o.soru,sec:c,d:c.indexOf(s[0])}}
 karo=[];for(var k=0;k<24;k++)karo.push(k);K.karistir(karo)}
function yer(k){if(TUR==='dy')return[20+k*470,412,450,80];return[20+(k%2)*470,380+(k>>1)*62,450,52]}
function sonra(){i++;if(i>=soru.length){i--;biten=true;var t=puan.slice(0,N),m=Math.max.apply(0,t),kim=[];t.forEach(function(p,n){if(p===m)kim.push((n+1)+'. oyuncu')});
  ozet={b:N===1?'Toplam '+m+' puan':(kim.length>1?'Berabere!':kim[0]+' kazandı!'),y:N===1?soru.length+' soru tamamlandı.':t.map(function(p,n){return(n+1)+'. oyuncu: '+p}).join('  ·  ')};kutlama=6;fisek=0;return}yeni()}
function cevapla(k){if(cevap!==-1||biten)return;cevap=k;bekle=2.2;
 kazanc=0;if(k===q.d){var p=TUR==='resim'?Math.max(20,100-Math.floor(acik)*3):50+Math.max(0,Math.ceil(sure))*2;puan[sira]+=p;kazanc=p;A.puan(p);A.bip(880,.15,'triangle');setTimeout(function(){A.bip(1175,.25,'triangle')},120);var r=yer(k);patlat(r[0]+r[2]/2,r[1],70,330);patlat(220,210,45,300);patlat(740,210,45,300);setTimeout(function(){A.bip(1568,.3,'square')},260)}
 else{A.bip(160,.35,'sawtooth');A.salla(8)}}
function tus(k){if(ozet){if(k==='ok'&&kutlama<4.5)kutlama=0;return}if(cevap!==-1)return;
 if(k==='ok')return cevapla(sec);
 if(TUR==='dy'){if(k==='sol')sec=0;if(k==='sag')sec=1}
 else{if(k==='sol')sec&=~1;if(k==='sag')sec|=1;if(k==='ust')sec&=~2;if(k==='alt')sec|=2}
 A.bip(520,.04)}
function dokun(tip,x,y){if(ozet){if(tip==='bas'&&kutlama<4.5)kutlama=0;return}if(tip!=='bas'||cevap!==-1)return;for(var k=0;k<q.sec.length;k++){var r=yer(k);if(x>=r[0]&&x<=r[0]+r[2]&&y>=r[1]&&y<=r[1]+r[3]){sec=k;cevapla(k)}}}
function ilerle(dt){if(ozet){kutlama-=dt;fisek-=dt;if(fisek<=0&&kutlama>1){fisek=.32;patlat(120+Math.random()*720,90+Math.random()*230,60,300);A.bip(500+Math.random()*900,.09,'square')}if(kutlama<=0&&biten){biten=false;A.bitir(ozet.b,ozet.y)}return}if(cevap!==-1){bekle-=dt;if(bekle<=0)sonra();return}
 if(!K.tamam(K.foto(q.foto,1280,720)))return;sure-=dt;if(TUR==='resim')acik=Math.min(22,acik+dt*1.15);if(sure<=0){cevap=-2;bekle=2.2;A.bip(160,.35,'sawtooth')}}
function satirla(g,t,gen){var w=t.split(' '),s=[''];w.forEach(function(k){var d=s[s.length-1],y=d?d+' '+k:k;if(g.measureText(y).width>gen&&d)s.push(k);else s[s.length-1]=y});return s}
function golge(g,y0,y1,a0,a1){var d=g.createLinearGradient(0,y0,0,y1);d.addColorStop(0,'rgba(5,8,20,'+a0+')');d.addColorStop(1,'rgba(5,8,20,'+a1+')');g.fillStyle=d;g.fillRect(0,y0,960,y1-y0)}
function ciz(g){var f=K.foto(q.foto,1280,720);
 K.resim(g,f,0,0,960,540,0);
 if(TUR==='resim'&&cevap===-1){var kw=160,kh=135;for(var n=Math.floor(acik)+2;n<24;n++){var c=karo[n]%6,r=karo[n]/6|0;g.fillStyle=(c+r)%2?'#232c52':'#1b2343';g.fillRect(c*kw,r*kh,kw+1,kh+1)}}
 golge(g,0,100,.8,0);golge(g,TUR==='dy'?220:270,540,0,.93);
 if(TUR==='dy'){g.font='900 30px system-ui,sans-serif';var s=satirla(g,q.metin,880),h=s.length*38+26;K.kutu(g,20,396-h,920,h,18,'rgba(6,9,22,.78)');s.forEach(function(t,n){K.yazi(g,t,480,396-h+13+19+n*38,30,'#fff')})}
 else{g.save();g.shadowColor='#000';g.shadowBlur=8;K.yazi(g,q.metin,480,357,24,'#ffe2a0');g.restore()}
 q.sec.forEach(function(t,k){var r=yer(k),renk='rgba(20,27,54,.88)',yz='#fff';if(cevap!==-1){if(k===q.d)renk='#1f9d55';else if(k===cevap)renk='#c22f3c'}else if(k===sec){renk='#ffd983';yz='#23150a'}
  K.kutu(g,r[0],r[1],r[2],r[3],16,renk);g.strokeStyle='#ffffff40';g.lineWidth=2;g.stroke();K.yazi(g,t,r[0]+r[2]/2,r[1]+r[3]/2+1,TUR==='dy'?34:24,yz);if(cevap===-1&&k===sec)K.secili(g,r[0],r[1],r[2],r[3],16)});
 K.kutu(g,16,14,132,40,20,'rgba(6,9,22,.82)');K.yazi(g,'Soru '+(i+1)+' / '+soru.length,82,35,17,'#ffe2a0');
 for(var n=0;n<N;n++){var xx=162+n*172,benim=n===sira&&!ozet;K.kutu(g,xx,14,162,40,20,benim?'#ffffff':'rgba(6,9,22,.82)');g.fillStyle=RENK[n];g.beginPath();g.arc(xx+20,34,9,0,7);g.fill();K.yazi(g,(n+1)+'. oyuncu',xx+36,35,15,benim?'#161b33':'#fff','left');K.yazi(g,String(puan[n]),xx+150,35,18,benim?'#161b33':RENK[n],'right')}
 var sn=Math.max(0,Math.ceil(sure));g.fillStyle='rgba(6,9,22,.82)';g.beginPath();g.arc(912,50,36,0,7);g.fill();g.lineWidth=7;g.strokeStyle=sure<6?'#ff4d5e':'#ffd983';g.beginPath();g.arc(912,50,32,-1.5708,-1.5708+6.2832*Math.max(0,sure)/25);g.stroke();K.yazi(g,String(sn),912,52,24,'#fff');
 if(!K.tamam(f))K.yazi(g,'Fotoğraf yükleniyor…',480,200,22,'#b9c2d8');
 if(ozet){g.fillStyle='rgba(5,8,20,.72)';g.fillRect(0,0,960,540)}
 solen(g);
 g.save();g.shadowColor='#000';g.shadowBlur=14;
 if(ozet){K.yazi(g,'TEBRİKLER!',480,170,30,'#7be08a');K.yazi(g,ozet.b,480,250,N===1?58:52,'#ffd983','center',true);K.yazi(g,ozet.y,480,330,22,'#fff')}
 else if(cevap!==-1){var iyi=cevap===q.d,y=TUR==='dy'?180:210;g.shadowBlur=0;K.kutu(g,300,y-44,360,88,44,iyi?'#1f9d55':'#c22f3c');g.strokeStyle='#fff';g.lineWidth=4;g.stroke();K.yazi(g,iyi?'DOĞRU!  +'+kazanc:cevap===-2?'SÜRE DOLDU':'YANLIŞ',480,y+2,34,'#fff')}
 g.restore()}
VXO({id:o.id,ad:o.ad,nasil:o.nasil,modlar:[1,2,3,4].map(function(n){return[n+' kişi',function(){N=n}]}),kur:kur,tus:tus,ilerle:ilerle,ciz:ciz,dokun:dokun});
};
})();
