(function(){'use strict';
var A=VXO.api,K=KIT;
var W=452,H=400,X1=20,X2=488,Y0=74,img,deg,F,n,cx,cy,sure,tam,yanlis,saat=0;
/* Farklar fotografin kendi nesneleri uzerinde, tek tek secildi. y: parcayi baska yerden yama (nesne kaybolur ya da eklenir),
   r: nesnenin rengi degisir, c: soluk nesne boyanir, a: parca ayna gibi ters doner */
var P=[
['1507608616759-54f48f0af0ee',[['y',24,264,16,19,45,0],['y',139,296,11,13,30,0],['y',24,325,15,18,30,0],['y',34,387,13,13,0,-30],['y',69,379,11,13,30,0],['y',333,369,13,13,-35,0],['r',134,155,31,45,'#2a7bff'],['r',211,141,43,53,'#35c45a'],['a',391,19,22,25],['r',405,200,22,35,'#2f6bff']]],
['1619566636858-adf3ef46400b',[['r',154,153,48,48,'#3fae3f'],['r',392,97,30,45,'#d9a017'],['c',226,307,42,38,'#ffc42e'],['y',120,340,40,36,106,-34],['c',353,317,42,40,'#ff8a2e']]],
['1511379938547-c1f69419868d',[['y',55,119,11,16,22,0],['y',135,199,17,12,0,-24],['y',161,234,6,6,13,0],['r',289,281,44,56,'#2a6bff'],['r',399,256,27,43,'#1fb26a'],['r',380,202,9,36,'#d0244a'],['r',351,314,30,15,'#2a7bff']]],
['1523906834658-6e24ef2386f9',[['r',290,363,56,18,'#2255dd'],['y',88,354,32,19,40,23],['y',367,170,18,11,0,-23],['y',224,186,8,13,20,0],['r',320,186,56,8,'#2a7bff'],['y',358,335,15,8,-22,0],['y',93,221,7,10,0,-18]]],
['1533105079780-92b9be482077',[['y',234,181,11,9,24,0],['r',144,218,18,30,'#ffcc00'],['r',77,294,13,11,'#2a7bff'],['r',64,349,14,12,'#1fa050'],['y',54,180,6,10,0,19],['y',21,28,23,27,42,0],['r',312,281,7,29,'#2a7bff']]],
['1495521821757-a1efb6729352',[['r',375,121,18,18,'#ff8a00'],['r',383,146,18,17,'#ffb000'],['r',330,48,32,28,'#2a6bff'],['r',298,315,24,17,'#1f9d55'],['r',248,165,25,29,'#2a7bff'],['y',314,283,13,13,22,-26],['y',86,229,30,10,0,-19],['y',267,119,5,5,11,0]]],
['1558961363-fa8fdf82db35',[['y',225,177,10,9,-16,-3],['y',214,278,12,9,25,-9],['y',239,226,11,10,-3,-19],['y',299,341,12,10,-23,0],['y',320,278,10,9,-4,-18],['y',363,181,12,9,0,-16],['y',266,266,11,10,-52,12],['y',246,286,11,10,20,-30]]]
];
/* kurabiye tabagi (son) cok zor: 4. seviyeden sonra gelir */
var sira=K.karistir(P.slice(0,-1));sira.splice(3,0,P[P.length-1]);var set;
function kur(s){set=sira[(s-1)%sira.length];img=K.foto(set[0],904,800);deg=null;
 /* ilk seviyelerde buyuk farklar, ilerledikce kucukler */
 var a=set[1].slice().sort(function(a,b){return b[3]*b[4]-a[3]*a[4]}),m=Math.min(2+s,7,a.length),h=a.slice(0,Math.max(m,Math.ceil(a.length*(s<2?.6:1))));
 if(s>4)h=a.slice(Math.max(0,a.length-Math.max(m,Math.ceil(a.length*.7))));
 F=[];K.karistir(h).forEach(function(d){if(F.length<m&&F.every(function(f){return Math.hypot(f.x-d[1],f.y-d[2])>(Math.max(f.rx,f.ry)+Math.max(d[3],d[4]))*.75}))F.push({t:d[0],x:d[1],y:d[2],rx:d[3]+(d[0]==='y'?4:0),ry:d[4]+(d[0]==='y'?4:0),p:d[5],q:d[6],b:0})});
 n=0;cx=W/2;cy=H/2;tam=sure=Math.max(45,80-s*5)+F.length*6;yanlis=0}
function tus(k){var a=18;if(k==='sol')cx=Math.max(8,cx-a);else if(k==='sag')cx=Math.min(W-8,cx+a);else if(k==='ust')cy=Math.max(8,cy-a);else if(k==='alt')cy=Math.min(H-8,cy+a);else sec()}
function sec(){for(var i=0;i<F.length;i++){var f=F[i],ax=Math.max(f.rx,12)+9,ay=Math.max(f.ry,12)+9;if(Math.pow((f.x-cx)/ax,2)+Math.pow((f.y-cy)/ay,2)<=1){if(f.b)continue;f.b=1;n++;A.puan(15*A.seviye());A.bip(880,.15,'triangle');A.patla(X2+f.x,Y0+f.y,'#7be08a',26);if(n===F.length){A.puan(Math.ceil(sure));A.kazan('Bütün farkları buldunuz!')}return}}
 yanlis=.5;sure-=5;A.bip(160,.25,'sawtooth');A.salla(8)}
function dokun(tip,x,y){if(tip!=='bas')return;var ox=x>=X2?X2:X1;if(x<ox||x>ox+W||y<Y0||y>Y0+H)return;cx=x-ox;cy=y-Y0;sec()}
function ilerle(dt,uzun){saat+=dt;if(!deg)return;sure-=dt;yanlis=Math.max(0,yanlis-dt);K.tekrar(uzun,function(k){tus(k)});if(sure<=0)A.kaybet('Süre doldu.')}
function tuval(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
/* ikinci fotograf bir kez hazirlanir: her fark kenari yumusak bir parca olarak uzerine islenir (2 kat cozunurluk) */
function hazirla(){var b=tuval(904,800),bg=b.getContext('2d');bg.drawImage(img,0,0,904,800);var asil=tuval(904,800);asil.getContext('2d').drawImage(img,0,0,904,800);
 F.forEach(function(f){var x=f.x*2,y=f.y*2,rx=f.rx*2,ry=f.ry*2,w=Math.ceil(rx*2),h=Math.ceil(ry*2),p=tuval(w,h),g=p.getContext('2d'),sx=x-rx,sy=y-ry;
  if(f.t==='y')g.drawImage(asil,sx+f.p*2,sy+f.q*2,w,h,0,0,w,h);
  else if(f.t==='a'){g.translate(w,0);g.scale(-1,1);g.drawImage(asil,sx,sy,w,h,0,0,w,h);g.setTransform(1,0,0,1,0,0)}
  else{g.drawImage(asil,sx,sy,w,h,0,0,w,h);g.globalCompositeOperation=f.t==='c'?'color':'hue';g.globalAlpha=f.t==='c'?.85:1;g.fillStyle=f.p;g.fillRect(0,0,w,h);g.globalAlpha=1}
  g.globalCompositeOperation='destination-in';g.translate(rx,ry);g.scale(rx,ry);var d=g.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,'#000');d.addColorStop(.72,'#000');d.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=d;g.fillRect(-1,-1,2,2);
  bg.drawImage(p,sx,sy)});
 return b}
function ciz(g){var d=g.createLinearGradient(0,0,960,540);d.addColorStop(0,'#1b2447');d.addColorStop(1,'#080b16');g.fillStyle=d;g.fillRect(0,0,960,540);
 if(!K.tamam(img)){K.yazi(g,'Fotoğraf yükleniyor… internet bağlantısı gerekir.',480,270,20,'#b9c2d8');A.ust('');return}
 if(!deg)deg=hazirla();
 g.drawImage(img,X1,Y0,W,H);g.drawImage(deg,X2,Y0,W,H);
 g.strokeStyle='#e7c384';g.lineWidth=3;g.strokeRect(X1,Y0,W,H);g.strokeRect(X2,Y0,W,H);
 F.forEach(function(f){if(!f.b)return;[X1,X2].forEach(function(o){g.strokeStyle='#7be08a';g.lineWidth=4;g.beginPath();g.arc(o+f.x,Y0+f.y,Math.max(f.rx,f.ry,14)+3,0,7);g.stroke()})});
 [X1,X2].forEach(function(o){var x=o+cx,y=Y0+cy,p=1+Math.sin(saat*6)*.08;g.save();g.shadowColor='#000';g.shadowBlur=6;g.strokeStyle=yanlis>0?'#ff4d5e':'#fff';g.lineWidth=3;g.beginPath();g.arc(x,y,18*p,0,7);g.stroke();g.beginPath();g.moveTo(x-6,y);g.lineTo(x+6,y);g.moveTo(x,y-6);g.lineTo(x,y+6);g.stroke();g.restore()});
 K.kutu(g,20,492,920,14,7,'#ffffff1a');K.kutu(g,20,492,Math.max(14,920*sure/tam),14,7,sure<15?'#ff4d5e':'#e7c384');
 K.yazi(g,'Yön tuşları: gez · OK: işaretle',480,523,14,'#b9c2d8');A.ust(n+' / '+F.length+' fark · '+Math.max(0,Math.ceil(sure))+' sn')}
VXO({id:'fark',ad:'Farkı Bul',nasil:'İki fotoğraf arasındaki farkları bulun. Yön tuşlarıyla gezin, OK ile işaretleyin. Yanlış işaret süreden yer.',kur:kur,tus:tus,ilerle:ilerle,ciz:ciz,dokun:dokun});
})();
