(function(){'use strict';
var A=VXO.api,K=KIT;
var W=452,H=400,X1=20,X2=488,Y0=74,img,deg,F,n,cx,cy,sure,tam,yanlis,saat=0;
/* Farklar fotografin kendi nesneleri uzerinde, tek tek secildi. y: parcayi baska yerden yama (nesne kaybolur ya da eklenir),
   r: nesnenin rengi degisir, c: soluk nesne boyanir, a: parca ayna gibi ters doner */
var P=[
['1600137626191-89389cca857b',[['R',177,262,27,65,'#2a6bff'],['R',318,262,27,64,'#e0409a'],['R',18,262,19,66,'#e08a1a'],['y',145,156,7,6,14,0],['y',287,158,7,6,14,0],['y',156,246,4,10,12,0],['y',298,247,4,10,12,0],['y',220,165,13,8,0,-17],['y',365,246,5,14,11,0]]],
['1707736175510-96048f3374de',[['r',385,59,18,20,'#d0244a'],['y',163,101,13,15,-30,0],['y',322,109,11,18,28,0],['r',277,133,22,18,'#2f6bff'],['r',376,128,22,14,'#1fa050'],['y',268,197,8,8,0,13],['y',319,199,8,8,17,0],['y',310,339,9,12,-19,0],['r',86,184,14,16,'#d0244a'],['r',373,221,20,18,'#2a9d4a'],['r',256,320,28,18,'#d0244a']]],
['1542800262-8b3c1a6007ad',[['y',222,63,18,18,0,40],['c',93,98,18,24,'#2f6bff'],['r',271,102,18,20,'#d0244a'],['r',304,240,18,20,'#2a7bff'],['c',146,238,18,18,'#e0409a'],['y',251,204,18,18,0,34],['y',252,347,18,18,0,-32],['r',205,370,18,18,'#2a7bff'],['r',393,100,11,22,'#8a4bd8'],['y',43,346,18,18,0,34]]],
['1525289722380-f5bf1653d504',[['y',291,50,30,18,0,34],['y',143,144,35,23,0,40],['y',132,258,42,20,0,40],['r',165,91,35,22,'#1f9d55'],['r',309,203,40,25,'#d9480f'],['r',292,91,33,22,'#c99a10'],['y',156,51,29,17,0,36],['y',303,145,39,22,0,40],['y',321,259,46,20,0,42]]],
['1504754524776-8f4f37790ca0',[['r',49,36,18,16,'#d0244a'],['y',68,122,16,14,24,0],['r',247,29,24,28,'#d0244a'],['r',179,320,28,28,'#8a4bd8'],['y',159,182,9,9,0,17],['y',312,237,14,15,27,6],['c',333,101,18,16,'#e0409a'],['c',257,118,25,23,'#2f6bff'],['r',72,280,34,28,'#8a4bd8'],['y',132,275,14,12,0,-24],['y',219,311,13,13,0,-22],['y',39,232,10,9,17,-14]]],
['1556910096-6f5e72db6803',[['r',184,197,30,19,'#e0409a'],['r',55,304,34,22,'#f2c100'],['r',128,302,20,14,'#d0244a'],['y',66,204,5,5,14,0],['y',270,65,15,24,32,0],['y',361,270,12,12,0,-24],['y',313,196,13,14,0,-31],['y',262,138,18,13,0,-26],['y',234,300,8,14,0,-30],['y',383,298,8,14,0,-30],['y',108,264,10,14,0,-29]]],
['1702961339823-812f512a22e5',[['r',219,211,13,10,'#2a6bff'],['r',76,212,8,7,'#d02a8a'],['r',144,239,10,9,'#2a7bff'],['r',171,232,10,9,'#d0244a'],['r',317,188,10,8,'#d0244a'],['r',67,357,23,22,'#2a6bff'],['r',220,325,21,18,'#1f9d55'],['r',269,312,18,17,'#d9a017'],['r',364,291,14,17,'#2a6bff'],['y',116,255,8,7,0,18]]],
['1772223532697-98431223f59e',[['r',228,104,22,20,'#2a6bff'],['y',372,223,31,12,0,-20],['y',323,309,45,8,0,15],['c',362,148,38,13,'#f2c100'],['y',372,261,14,14,28,0],['c',200,269,9,20,'#2a6bff'],['c',93,59,13,18,'#d0244a'],['c',51,160,14,22,'#2a9d4a'],['r',276,170,12,18,'#2a7bff']]],
['1507608616759-54f48f0af0ee',[['y',24,264,16,19,45,0],['y',139,296,11,13,30,0],['y',24,325,15,18,30,0],['y',34,387,13,13,0,-30],['y',69,379,11,13,30,0],['y',333,369,13,13,-35,0],['r',134,155,31,45,'#2a7bff'],['r',211,141,43,53,'#35c45a'],['a',391,19,22,25],['r',405,200,22,35,'#2f6bff']]],
['1619566636858-adf3ef46400b',[['r',154,153,48,48,'#3fae3f'],['r',392,97,30,45,'#d9a017'],['c',226,307,42,38,'#ffc42e'],['y',120,340,40,36,106,-34],['c',353,317,42,40,'#ff8a2e']]],
['1511379938547-c1f69419868d',[['y',55,119,11,16,22,0],['y',135,199,17,12,0,-24],['y',161,234,6,6,13,0],['r',289,281,44,56,'#2a6bff'],['r',399,256,27,43,'#1fb26a'],['r',380,202,9,36,'#d0244a'],['r',351,314,30,15,'#2a7bff']]],
['1523906834658-6e24ef2386f9',[['r',290,363,56,18,'#2255dd'],['y',88,354,32,19,40,23],['y',367,170,18,11,0,-23],['y',224,186,8,13,20,0],['r',320,186,56,8,'#2a7bff'],['y',358,335,15,8,-22,0],['y',93,221,7,10,0,-18]]],
['1533105079780-92b9be482077',[['y',234,181,11,9,24,0],['r',144,218,18,30,'#ffcc00'],['r',77,294,13,11,'#2a7bff'],['r',64,349,14,12,'#1fa050'],['y',54,180,6,10,0,19],['y',21,28,23,27,42,0],['r',312,281,7,29,'#2a7bff']]],
['1495521821757-a1efb6729352',[['r',375,121,18,18,'#ff8a00'],['r',383,146,18,17,'#ffb000'],['r',330,48,32,28,'#2a6bff'],['r',298,315,24,17,'#1f9d55'],['r',248,165,25,29,'#2a7bff'],['y',314,283,13,13,22,-26],['y',86,229,30,10,0,-19],['y',267,119,5,5,11,0]]],
['1558961363-fa8fdf82db35',[['y',225,177,10,9,-16,-3],['y',214,278,12,9,25,-9],['y',239,226,11,10,-3,-19],['y',299,341,12,10,-23,0],['y',320,278,10,9,-4,-18],['y',363,181,12,9,0,-16],['y',266,266,11,10,-52,12],['y',246,286,11,10,20,-30]]]
];
/* kurabiye tabagi (son) cok zor: 4. seviyeden sonra gelir */
var sira=K.karistir(P.slice(0,-1));sira.splice(5,0,P[P.length-1]);var set;
var toplam=0,son=-99,seri=0,ucan=[],isim=null;
var HARF='ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'.split('').concat(['SİL','KAYDET','ATLA']);
function tablo(){try{return JSON.parse(localStorage.getItem('vx-fark-skor')||'[]')}catch(e){return[]}}
function kaydet(ad,p){var t=tablo();t.push([ad,p]);t.sort(function(a,b){return b[1]-a[1]});t=t.slice(0,5);try{localStorage.setItem('vx-fark-skor',JSON.stringify(t));localStorage.setItem('vx-fark-ad',ad)}catch(e){}yazim()}
var OYUN={};
function yazim(){var t=tablo();OYUN.nasil='İki fotoğraf arasındaki farkları bulun. Arka arkaya hızlı bulursanız puan katlanır. Yanlış işaret süreden yer.'+(t.length?' En iyiler: '+t.slice(0,3).map(function(x,i){return(i+1)+'. '+x[0]+' '+x[1]}).join('  ·  '):'')}
function bitti(){if(isim){var a=isim.ad.trim(),p=isim.p;isim=null;if(a)kaydet(a,p)}A.kaybet('Süre doldu.')}
function sureBitti(){var t=tablo();deg=deg||1;if(toplam>0&&(t.length<5||toplam>t[t.length-1][1])){var ad='';try{ad=localStorage.getItem('vx-fark-ad')||''}catch(e){}isim={ad:ad,p:toplam,k:ad?HARF.length-2:0};A.bip(880,.2)}else bitti()}
function harfYer(i){return[150+(i%11)*60,250+(i/11|0)*62]}
function harfBas(i){var h=HARF[i];if(h==='SİL')isim.ad=isim.ad.slice(0,-1);else if(h==='KAYDET'){if(isim.ad.trim())bitti();return}else if(h==='ATLA'){isim.ad='';bitti();return}else if(isim.ad.length<10)isim.ad+=h;A.bip(660,.05)}
function kur(s){if(s===1){toplam=0}isim=null;son=-99;seri=0;ucan=[];set=sira[(s-1)%sira.length];img=K.foto(set[0],904,800);deg=null;
 /* ilk seviyelerde buyuk farklar, ilerledikce kucukler */
 var a=set[1].slice().sort(function(a,b){return b[3]*b[4]-a[3]*a[4]}),m=Math.min(2+s,7,a.length),h=a.slice(0,Math.max(m,Math.ceil(a.length*(s<2?.6:1))));
 if(s>4)h=a.slice(Math.max(0,a.length-Math.max(m,Math.ceil(a.length*.7))));
 F=[];K.karistir(h).forEach(function(d){if(F.length<m&&F.every(function(f){return Math.hypot(f.x-d[1],f.y-d[2])>(Math.max(f.rx,f.ry)+Math.max(d[3],d[4]))*.75}))F.push({t:d[0],x:d[1],y:d[2],rx:d[3]+(d[0]==='y'?4:0),ry:d[4]+(d[0]==='y'?4:0),p:d[5],q:d[6],b:0})});
 n=0;cx=W/2;cy=H/2;tam=sure=Math.max(45,80-s*5)+F.length*6;yanlis=0}
function tus(k){if(isim){var n=HARF.length,i=isim.k;if(k==='ok')return harfBas(i);if(k==='sol')i=(i+n-1)%n;else if(k==='sag')i=(i+1)%n;else if(k==='ust')i=i-11<0?i:i-11;else i=Math.min(n-1,i+11);isim.k=i;A.bip(520,.04);return}var a=18;if(k==='sol')cx=Math.max(8,cx-a);else if(k==='sag')cx=Math.min(W-8,cx+a);else if(k==='ust')cy=Math.max(8,cy-a);else if(k==='alt')cy=Math.min(H-8,cy+a);else sec()}
function sec(){for(var i=0;i<F.length;i++){var f=F[i],ax=Math.max(f.rx,12)+9,ay=Math.max(f.ry,12)+9;if(Math.pow((f.x-cx)/ax,2)+Math.pow((f.y-cy)/ay,2)<=1){if(f.b)continue;f.b=1;n++;seri=saat-son<7?seri+1:1;son=saat;var kz=15*A.seviye()*Math.min(seri,4);toplam+=kz;A.puan(kz);ucan.push({x:X2+f.x,y:Y0+f.y,t:1.3,s:'+'+kz+(seri>1?' SERİ x'+Math.min(seri,4):'')});A.bip(880+seri*90,.15,'triangle');K.patlat(X2+f.x,Y0+f.y,30,220);K.patlat(X1+f.x,Y0+f.y,18,180);if(n===F.length){var b=Math.ceil(sure);toplam+=b;A.puan(b);K.patlat(240,240,70,380);K.patlat(720,240,70,380);A.kazan('Bütün farkları buldunuz! Süre ödülü +'+b)}return}}
 yanlis=.5;sure-=5;seri=0;A.bip(160,.25,'sawtooth');A.salla(8)}
function dokun(tip,x,y){if(tip!=='bas')return;if(isim){for(var h=0;h<HARF.length;h++){var r=harfYer(h);if(x>=r[0]&&x<r[0]+60&&y>=r[1]&&y<r[1]+62){isim.k=h;harfBas(h)}}return}var ox=x>=X2?X2:X1;if(x<ox||x>ox+W||y<Y0||y>Y0+H)return;cx=x-ox;cy=y-Y0;sec()}
function ilerle(dt,uzun){saat+=dt;if(isim||!deg)return;sure-=dt;yanlis=Math.max(0,yanlis-dt);K.tekrar(uzun,function(k){tus(k)});if(sure<=0)sureBitti()}
function tuval(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
/* ikinci fotograf bir kez hazirlanir: her fark kenari yumusak bir parca olarak uzerine islenir (2 kat cozunurluk) */
function hazirla(){var b=tuval(904,800),bg=b.getContext('2d');bg.drawImage(img,0,0,904,800);var asil=tuval(904,800);asil.getContext('2d').drawImage(img,0,0,904,800);
 F.forEach(function(f){var x=f.x*2,y=f.y*2,rx=f.rx*2,ry=f.ry*2,w=Math.ceil(rx*2),h=Math.ceil(ry*2),p=tuval(w,h),g=p.getContext('2d'),sx=x-rx,sy=y-ry;
  if(f.t==='y')g.drawImage(asil,sx+f.p*2,sy+f.q*2,w,h,0,0,w,h);
  else if(f.t==='a'){g.translate(w,0);g.scale(-1,1);g.drawImage(asil,sx,sy,w,h,0,0,w,h);g.setTransform(1,0,0,1,0,0)}
  else if(f.t==='R'){g.drawImage(asil,sx,sy,w,h,0,0,w,h);g.globalCompositeOperation='hue';g.fillStyle=f.p;g.fillRect(0,0,w,h);bg.drawImage(p,sx,sy);return}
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
 K.yazi(g,'Yön tuşları: gez · OK: işaretle',480,523,14,'#b9c2d8');
 for(var u=ucan.length-1;u>=0;u--){var q=ucan[u];q.t-=.016;if(q.t<=0){ucan.splice(u,1);continue}g.save();g.shadowColor='#000';g.shadowBlur=8;K.yazi(g,q.s,q.x,q.y-(1.3-q.t)*50,24,'#ffd36b');g.restore()}
 var t=tablo();K.kutu(g,0,0,960,62,0,'#00000090');K.yazi(g,'FARKI BUL',20,24,24,'#ffd36b','left',1);K.yazi(g,'Bölüm '+A.seviye(),20,49,14,'#b9c2d8','left');
 for(var w=0;w<F.length;w++){g.fillStyle=w<n?'#7be08a':'#ffffff2e';g.beginPath();g.arc(480-(F.length-1)*17+w*34,31,12,0,7);g.fill();if(w<n)K.yazi(g,'✓',480-(F.length-1)*17+w*34,32,15,'#06210f')}
 K.yazi(g,'Puan '+toplam,840,22,24,'#fff','right');K.yazi(g,'Rekor '+Math.max(toplam,t.length?t[0][1]:0),840,47,14,'#ffd36b','right');K.yazi(g,String(Math.max(0,Math.ceil(sure))),912,32,34,sure<15?'#ff6b7a':'#fff');
 if(isim){g.fillStyle='rgba(6,9,22,.95)';g.fillRect(0,0,960,540);K.yazi(g,'Harika! '+isim.p+' puan',480,70,40,'#ffd36b','center',1);K.yazi(g,'İlk beşe girdiniz. Adınızı yazın.',480,120,19,'#dbe1ee');
  K.kutu(g,300,150,360,62,16,'#fff');K.yazi(g,isim.ad+(saat%1<.5?'|':' '),480,182,34,'#161b33');
  HARF.forEach(function(h,i){var r=harfYer(i),se=i===isim.k;K.kutu(g,r[0]+3,r[1]+3,54,54,12,se?'#ffd983':'#27305a');K.yazi(g,h,r[0]+30,r[1]+31,h.length>1?12:25,se?'#241600':'#fff')})}
 K.solen(g)}
OYUN.id='fark';OYUN.ad='Farkı Bul';OYUN.kur=kur;OYUN.tus=tus;OYUN.ilerle=ilerle;OYUN.ciz=ciz;OYUN.dokun=dokun;yazim();VXO(OYUN);
})();
