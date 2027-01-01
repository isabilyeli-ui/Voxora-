(function(){'use strict';
var A=VXO.api,K=KIT;
var W=452,H=400,X1=20,X2=488,Y0=74,img,deg,F,n,cx,cy,sure,tam,yanlis,saat=0;
/* Sahneler cizimle kurulur: iki resim ayni nesnelerden olusur, fark olan nesnenin yalniz bir ozelligi degisir.
   Boylece silme izi olmaz. Nesne: {x,y,rx,ry,v:{...},f:cizim,d:[degisebilen ozellikler]} */
var R=['#d7263d','#1b6fd1','#2f9e44','#f2a900','#8e44ad','#e8590c','#0c8599','#c2255c'];
function ri(n){return Math.random()*n|0}
function renk(i){return R[((i%R.length)+R.length)%R.length]}
function dol(g,c){g.fillStyle=c;g.fill()}
function da(g,x,y,r,c){g.beginPath();g.arc(x,y,r,0,7);dol(g,c)}
function ku(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function ko(g,p,c){g.beginPath();g.moveTo(p[0],p[1]);for(var i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();dol(g,c)}
function ci(g,p,c,w){g.strokeStyle=c;g.lineWidth=w||2;g.beginPath();g.moveTo(p[0],p[1]);for(var i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()}
function gr(g,y0,y1,a,b){var d=g.createLinearGradient(0,y0,0,y1);d.addColorStop(0,a);d.addColorStop(1,b);return d}
/* ozellik: [ad, secenek sayisi, zorluk 1 kolay - 3 zor] */
function N(x,y,rx,ry,v,d,f){return{x:x,y:y,rx:rx,ry:ry,v:v,d:d,f:f}}
function bogaz(){var o=[],i;
 function zemin(g){ku(g,0,0,452,170,gr(g,0,170,'#7fc4f2','#fde7c3'));g.beginPath();g.moveTo(0,168);g.bezierCurveTo(90,96,190,120,260,168);g.moveTo(220,168);g.bezierCurveTo(300,112,390,108,452,150);g.lineTo(452,172);g.lineTo(0,172);dol(g,'#6f9a5b');
  ku(g,0,170,452,230,gr(g,170,400,'#3d9ac4','#124c78'));for(var j=0;j<70;j++){var wx=(j*83)%452,wy=184+(j*47)%210;ci(g,[wx,wy,wx+9,wy-3,wx+18,wy],'#ffffff40',1.6)}}
 o.push(N(50+ri(40),34,22,22,{c:0,t:ri(2)},[['t',2,1]],function(g,n,v){if(v.t){da(g,n.x,n.y,18,'#fff3c4');da(g,n.x+8,n.y-5,15,'#8fcaf2')}else{for(var a=0;a<8;a++)ci(g,[n.x,n.y,n.x+Math.cos(a*.785)*26,n.y+Math.sin(a*.785)*26],'#ffd23f',3);da(g,n.x,n.y,17,'#ffd23f')}}));
 [170,310,404].forEach(function(x,k){o.push(N(x+ri(20)-10,28+ri(26),30,16,{n:3,u:0},[['n',2,2],['u',2,1]],function(g,n,v){if(v.u){ci(g,[n.x,n.y+14,n.x-3,n.y+34],'#555',1);g.beginPath();g.ellipse(n.x,n.y,13,17,0,0,7);dol(g,renk(k));return}for(var a=0;a<(v.n?4:3);a++)da(g,n.x-18+a*13,n.y+(a%2?-6:2),12,'#fff')}))});
 o.push(N(112,104,34,48,{m:2,c:0},[['m',3,2],['c',8,1]],function(g,n,v){var x=n.x;ku(g,x-24,128,48,22,'#d9cbb0');g.beginPath();g.arc(x,128,22,Math.PI,0);dol(g,renk(v.c+1));ci(g,[x,106,x,94],'#caa53a',2);for(var a=0;a<v.m+1;a++){var mx=x+[-32,32,-44][a];ku(g,mx-3,86,6,64,'#e8ddc6');ko(g,[mx-5,86,mx,70,mx+5,86],'#5c6b7a')}}));
 for(i=0;i<5;i++)(function(i){var x=196+i*52+ri(8);o.push(N(x,140,22,30,{c:ri(8),b:ri(8),w:1,z:1},[['c',8,1],['b',8,2],['w',3,3],['z',2,3]],function(g,n,v){var h=34+(i%3)*6,y=170-h;ku(g,x-20,y,40,h,'#f3e7d3');ku(g,x-20,y+h-9,40,9,renk(v.c));ko(g,[x-23,y,x,y-18,x+23,y],renk(v.b));if(v.z)ku(g,x+9,y-19,6,12,'#6b4a3a');for(var a=0;a<v.w+1;a++){var wx=x-((v.w+1)*11)/2+a*11+2;ku(g,wx,y+8,7,10,'#33536e')}}))})(i);
 var yer=[[82,232],[232,212],[372,236],[128,312],[300,330],[404,372]];
 K.karistir(yer).forEach(function(p,k){var olc=.62+(p[1]-200)/330;o.push(N(p[0],p[1],36*olc,34*olc,{t:k%3,c:ri(8),b:1,p:3,y:1},[['t',3,1],['c',8,1],['b',2,2],['p',3,3],['y',2,2]],function(g,n,v){g.save();g.translate(n.x,n.y);g.scale(olc,olc);if(!v.y)g.scale(-1,1);
  ci(g,[-44,22,-22,25,0,22,22,25,44,22],'#ffffff77',2);ko(g,[-38,4,38,4,26,20,-28,20],renk(v.c));ku(g,-36,8,70,3,'#fff');
  if(v.t===0){ci(g,[0,4,0,-40],'#5b3a1e',3);ko(g,[3,-38,3,0,30,0],'#fffaf0');ko(g,[-3,-30,-3,0,-22,0],'#ffe3a3')}
  else if(v.t===1){ku(g,-14,-12,28,16,'#fff');ku(g,-9,-8,8,7,'#33536e');ku(g,3,-8,8,7,'#33536e');ci(g,[8,-12,8,-28],'#444',2)}
  else{ku(g,-24,-10,50,14,'#fff');ku(g,-14,-22,30,12,'#f1ede4');ku(g,2,-36,9,15,renk(v.c+3));for(var a=0;a<5;a++)ku(g,-20+a*9,-6,5,6,'#33536e')}
  if(v.b)ko(g,[v.t===0?0:8,v.t===0?-40:v.t===1?-28:-36,(v.t===0?0:8)+15,v.t===0?-36:v.t===1?-24:-32,v.t===0?0:8,v.t===0?-32:v.t===1?-20:-28],'#d7263d');
  for(var a2=0;a2<v.p;a2++)da(g,-16+a2*13,13,3,'#123');g.restore()}))});
 for(i=0;i<5;i++)(function(i){var x=200+i*46+ri(20),y=54+ri(38);o.push(N(x,y,15,11,{k:i%2,y:1},[['k',2,2],['y',2,3]],function(g,n,v){if(!v.y)return;var u=v.k?-8:7;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(x-13,y+u);g.quadraticCurveTo(x-6,y-6,x,y);g.quadraticCurveTo(x+6,y-6,x+13,y+u);g.stroke()}))})(i);
 [[40,372],[196,378]].forEach(function(p){o.push(N(p[0],p[1],20,16,{c:5,y:1},[['c',8,1],['y',2,2]],function(g,n,v){g.save();g.translate(n.x,n.y);if(!v.y)g.scale(-1,1);g.beginPath();g.ellipse(0,0,13,8,-.3,0,7);dol(g,renk(v.c));ko(g,[-11,2,-22,-6,-20,11],renk(v.c));da(g,7,-4,2.4,'#fff');da(g,7.5,-4,1.2,'#000');ci(g,[-18,16,-6,13,6,16,18,13],'#ffffff66',2);g.restore()}))});
 return{zemin:zemin,o:o}}
function mahalle(){var o=[];
 function zemin(g){ku(g,0,0,452,300,gr(g,0,300,'#9fd3f5','#ffe9d0'));ku(g,0,300,452,100,'#b9a898');for(var j=0;j<60;j++)ku(g,(j*61)%452,306+(j*29)%90,18,7,'#a8968a')}
 var ev=[8,158,308];
 ev.forEach(function(ex,k){var govde=['#f4b183','#a9d18e','#ffd966'][(k+ri(3))%3],h=190+ri(30),y=300-h;
  o.push(N(ex+68,y-14,70,18,{c:ri(8),z:1},[['c',8,1],['z',2,2]],function(g,n,v){if(v.z){ku(g,ex+100,y-34,15,28,'#8a5a44');ku(g,ex+97,y-38,21,6,'#5c3a2c')}ko(g,[ex-4,y,ex+68,y-32,ex+140,y],renk(v.c));ku(g,ex,y,136,h,govde);ku(g,ex,y,136,5,'#00000022')}));
  [0,1].forEach(function(s){[0,1].forEach(function(t){var wx=ex+16+t*66,wy=y+18+s*66;o.push(N(wx+21,wy+23,24,28,{k:ri(8),c:ri(8),s:ri(2),m:1,t:ri(3)},[['k',8,1],['c',8,2],['s',2,3],['m',3,3]],function(g,n,v){ku(g,wx,wy,42,40,'#fff');ku(g,wx+3,wy+3,36,34,'#5b86a8');ci(g,[wx+21,wy+3,wx+21,wy+37],'#fff',2);if(v.s)ci(g,[wx+3,wy+20,wx+39,wy+20],'#fff',2);
     if(v.t===1){ko(g,[wx+3,wy+3,wx+17,wy+3,wx+3,wy+30],renk(v.k));ko(g,[wx+39,wy+3,wx+25,wy+3,wx+39,wy+30],renk(v.k))}else if(v.t===2){ku(g,wx-8,wy,8,40,renk(v.k));ku(g,wx+42,wy,8,40,renk(v.k))}else ku(g,wx+3,wy+3,36,10,renk(v.k));
     ku(g,wx-2,wy+40,46,5,'#7a6a5a');for(var a=0;a<v.m+1;a++){var sx=wx+21-v.m*7+a*14;ko(g,[sx-5,wy+40,sx+5,wy+40,sx+3,wy+49,sx-3,wy+49],'#b5562b');da(g,sx,wy+36,4.5,renk(v.c))}}))})});
  o.push(N(ex+68,272,22,30,{c:ri(8),t:1,h:0},[['c',8,1],['t',2,2],['h',2,3]],function(g,n,v){var x=ex+50;ku(g,x,246,36,54,renk(v.c));if(v.t){g.beginPath();g.arc(x+18,246,18,Math.PI,0);dol(g,renk(v.c))}ci(g,[x+18,250,x+18,296],'#00000044',1.5);da(g,v.h?x+7:x+29,276,3,'#ffe08a')}))});
 o.push(N(34,356,30,24,{c:ri(8),k:1,y:1},[['c',8,1],['k',2,3],['y',2,2]],function(g,n,v){g.save();g.translate(n.x,n.y);if(!v.y)g.scale(-1,1);var c=renk(v.c);g.beginPath();g.ellipse(0,8,18,12,0,0,7);dol(g,c);da(g,14,-6,11,c);ko(g,[6,-12,8,-23,14,-15],c);ko(g,[15,-15,22,-23,23,-11],c);da(g,11,-7,2,'#111');da(g,19,-7,2,'#111');if(v.k){ci(g,[-16,6,-28,-2,-24,-14],c,5)}else ci(g,[-16,12,-30,18],c,5);g.restore()}));
 o.push(N(126,354,42,28,{c:ri(8),s:1,p:1},[['c',8,1],['s',2,2],['p',2,3]],function(g,n,v){var x=n.x,y=n.y+8;[x-24,x+24].forEach(function(cx){g.strokeStyle='#222';g.lineWidth=4;g.beginPath();g.arc(cx,y,16,0,7);g.stroke();da(g,cx,y,3,'#555')});ci(g,[x-24,y,x-6,y-24,x+18,y-22,x+2,y,x-24,y],renk(v.c),4);ci(g,[x+18,y-22,x+24,y],renk(v.c),4);ci(g,[x+15,y-30,x+18,y-22],'#222',3);ku(g,x-13,y-29,14,5,'#222');if(v.s)ku(g,x+20,y-34,17,11,'#c9a064');if(v.p)da(g,x+2,y,5,'#222')}));
 o.push(N(236,352,20,44,{c:0,n:1},[['c',8,2],['n',2,2]],function(g,n,v){ku(g,233,318,6,70,'#33383f');ku(g,222,388,28,6,'#33383f');da(g,236,316,v.n?11:7,v.c?renk(v.c):'#fff3a8');ko(g,[222,306,250,306,236,296],'#33383f')}));
 o.push(N(330,348,44,30,{a:ri(8),b:ri(8),c:ri(8),n:1},[['a',8,1],['b',8,2],['c',8,2],['n',2,3]],function(g,n,v){ci(g,[280,326,380,326],'#555',1.5);[[290,v.a],[322,v.b],[354,v.c]].forEach(function(s,i){if(i===2&&!v.n)return;var x=s[0];ko(g,[x,326,x+8,326,x+12,332,x+16,326,x+24,326,x+28,340,x+22,342,x+21,362,x+3,362,x+2,342,x-4,340],renk(s[1]))})}));
 o.push(N(418,348,28,46,{t:0,m:3},[['t',2,2],['m',3,3]],function(g,n,v){ku(g,414,350,9,44,'#6b4423');if(v.t){ko(g,[392,368,418,306,444,368],'#2f7d3a')}else{da(g,418,336,24,'#2f8f46');da(g,403,350,15,'#3aa556');da(g,434,350,15,'#3aa556')}for(var a=0;a<v.m+1;a++)da(g,408+a*8,332+(a%2)*12,3.5,'#e03131')}));
 return{zemin:zemin,o:o}}
function kahvehane(){var o=[],adlar=K.karistir(['Hüsnü Amca','Nermin Teyze','Şevket','Fıkracı Cemil','Fatma Abla','Rıza Usta','Labali Nuri']);
 function zemin(g){ku(g,0,0,452,262,gr(g,0,262,'#c98f5a','#a86c3e'));for(var j=0;j<12;j++)ku(g,j*40,0,2,262,'#00000018');ku(g,0,262,452,138,'#6b4226');for(var k=0;k<7;k++)ci(g,[0,268+k*22,452,268+k*22],'#00000030',1.5)}
 o.push(N(48,48,36,36,{h:ri(12),c:ri(8),n:1},[['h',12,2],['c',8,1],['n',2,3]],function(g,n,v){da(g,48,48,32,renk(v.c));da(g,48,48,26,'#fffaf0');for(var a=0;a<(v.n?12:4);a++){var q=a*6.283/(v.n?12:4);ci(g,[48+Math.cos(q)*21,48+Math.sin(q)*21,48+Math.cos(q)*25,48+Math.sin(q)*25],'#333',2)}var h=v.h*.524-1.571;ci(g,[48,48,48+Math.cos(h)*14,48+Math.sin(h)*14],'#111',4);ci(g,[48,48,48,28],'#111',2)}));
 [140,300].forEach(function(x,i){o.push(N(x,52,38,32,{t:i,c:ri(8)},[['t',3,1],['c',8,2]],function(g,n,v){ku(g,x-34,24,68,56,'#5c3a1a');ku(g,x-29,29,58,46,'#bfe3f5');if(v.t===0){ko(g,[x-29,75,x-6,44,x+14,75],'#5f8d4e');ko(g,[x,75,x+16,52,x+29,75],'#7aa35f');da(g,x+16,39,7,renk(v.c))}else if(v.t===1){ku(g,x-29,58,58,17,'#2f7fb0');ko(g,[x-14,56,x+14,56,x+9,64,x-9,64],renk(v.c));ko(g,[x,34,x,55,x+13,55],'#fff')}else{ku(g,x-29,62,58,13,'#6a9a4a');ku(g,x-9,46,18,18,'#f3e7d3');ko(g,[x-13,46,x,33,x+13,46],renk(v.c))}}))});
 [220,392].forEach(function(x){o.push(N(x,30,28,30,{c:ri(8),y:1},[['c',8,1],['y',2,2]],function(g,n,v){ci(g,[x,0,x,20],'#222',2);ko(g,[x-24,40,x-9,18,x+9,18,x+24,40],renk(v.c));if(v.y){da(g,x,44,8,'#fff3a8')}}))});
 for(var r=0;r<9;r++)(function(r){var x=32+r*48;o.push(N(x,114,18,22,{t:ri(3),c:ri(8),y:1},[['t',3,2],['c',8,2],['y',2,2]],function(g,n,v){if(!v.y)return;if(v.t===0){ku(g,x-11,106,22,24,renk(v.c));ku(g,x-8,101,16,5,'#444')}else if(v.t===1){da(g,x,118,13,renk(v.c));ku(g,x-5,100,10,8,renk(v.c));ci(g,[x+12,112,x+20,108],renk(v.c),4)}else{ko(g,[x-9,106,x+9,106,x+5,118,x+9,130,x-9,130,x-5,118],'#ffffffcc');ko(g,[x-6,116,x+6,116,x+8,128,x-8,128],renk(v.c))}}))})(r);
 o.push(N(226,134,8,8,{},[],function(g){ku(g,6,132,440,8,'#4a2a10')}));
 [62,172,284,394].forEach(function(x,i){o.push(N(x,204,40,44,{a:i},[['a',7,1]],function(g,n,v){K.yuz(g,adlar[v.a%7],x,204,40)}))});
 [118,336].forEach(function(x,s){ [-52,0,52].forEach(function(dx,i){o.push(N(x+dx,296,17,22,{d:2,t:1,y:1},[['d',3,2],['t',2,2],['y',2,2]],function(g,n,v){var cx=x+dx;if(!v.y)return;g.beginPath();g.ellipse(cx,312,17,5,0,0,7);dol(g,v.t?'#fff':'#d7263d');ko(g,[cx-10,282,cx+10,282,cx+5,296,cx+9,311,cx-9,311,cx-5,296],'#ffffff66');if(v.d){var u=v.d===2?286:298;ko(g,[cx-(u<296?9:6),u,cx+(u<296?9:6),u,cx+4,296,cx+8,310,cx-8,310,cx-4,296],'#a8260c')}ci(g,[cx-10,282,cx+10,282],'#fff',2)}))});
  o.push(N(x,352,56,22,{c:ri(8),k:1},[['c',8,1],['k',2,2]],function(g,n,v){ku(g,x-74,316,148,12,'#8a5a2b');ku(g,x-66,328,10,64,'#5c3614');ku(g,x+56,328,10,64,'#5c3614');ku(g,x-54,328,108,v.k?42:26,renk(v.c));for(var a=0;a<9;a++)ku(g,x-54+a*13,328,6,v.k?42:26,'#ffffff2e')}))});
 o.push(N(226,372,26,20,{c:ri(8),y:1},[['c',8,1],['y',2,3]],function(g,n,v){var c=renk(v.c);g.beginPath();g.ellipse(226,378,22,13,0,0,7);dol(g,c);var s=v.y?1:-1;da(g,226+s*18,364,10,c);ko(g,[226+s*10,358,226+s*12,348,226+s*19,356],c);ko(g,[226+s*20,356,226+s*27,348,226+s*27,361],c);da(g,226+s*22,363,1.8,'#111')}));
 return{zemin:zemin,o:o}}
var SAHNE=[bogaz,mahalle,kahvehane],SADI=['Boğaz','Mahalle','Kahvehane'];
var sahne,ilkS=Math.random()*3|0;
var toplam=0,son=-99,seri=0,ucan=[],isim=null;
var HARF='ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'.split('').concat(['SİL','KAYDET','ATLA']);
function tablo(){try{return JSON.parse(localStorage.getItem('vx-fark-skor')||'[]')}catch(e){return[]}}
function kaydet(ad,p){var t=tablo();t.push([ad,p]);t.sort(function(a,b){return b[1]-a[1]});t=t.slice(0,5);try{localStorage.setItem('vx-fark-skor',JSON.stringify(t));localStorage.setItem('vx-fark-ad',ad)}catch(e){}yazim()}
var OYUN={};
function yazim(){var t=tablo();OYUN.nasil='İki resim arasındaki farkları bulun. Arka arkaya hızlı bulursanız puan katlanır. Yanlış işaret süreden yer.'+(t.length?' En iyiler: '+t.slice(0,3).map(function(x,i){return(i+1)+'. '+x[0]+' '+x[1]}).join('  ·  '):'')}
function bitti(){if(isim){var a=isim.ad.trim(),p=isim.p;isim=null;if(a)kaydet(a,p)}A.kaybet('Süre doldu.')}
function sureBitti(){var t=tablo();deg=deg||1;if(toplam>0&&(t.length<5||toplam>t[t.length-1][1])){var ad='';try{ad=localStorage.getItem('vx-fark-ad')||''}catch(e){}isim={ad:ad,p:toplam,k:ad?HARF.length-2:0};A.bip(880,.2)}else bitti()}
function harfYer(i){return[150+(i%11)*60,250+(i/11|0)*62]}
function harfBas(i){var h=HARF[i];if(h==='SİL')isim.ad=isim.ad.slice(0,-1);else if(h==='KAYDET'){if(isim.ad.trim())bitti();return}else if(h==='ATLA'){isim.ad='';bitti();return}else if(isim.ad.length<10)isim.ad+=h;A.bip(660,.05)}
/* ilk bolumde az ve belirgin; ilerledikce fark sayisi artar, farklar incelir */
function kur(s){if(s===1){toplam=0}isim=null;son=-99;seri=0;ucan=[];var tip=(ilkS+s-1)%3;sahne=SAHNE[tip]();sahne.ad=SADI[tip];img=deg=null;
 var m=Math.min(3+s,10),enAz=s<3?1:s<5?1:2,enCok=s<2?1:s<3?2:3,aday=[];
 sahne.o.forEach(function(o){var d=o.d.filter(function(x){return x[2]>=enAz&&x[2]<=enCok});if(d.length)aday.push([o,d])});
 if(aday.length<m)sahne.o.forEach(function(o){if(o.d.length&&!aday.some(function(a){return a[0]===o}))aday.push([o,o.d])});
 K.karistir(aday);F=[];aday.forEach(function(a){var o=a[0];if(F.length>=m||F.some(function(f){return Math.hypot(f.x-o.x,f.y-o.y)<34}))return;
  var x=a[1][ri(a[1].length)],k=x[0],v2={};for(var q in o.v)v2[q]=o.v[q];v2[k]=(o.v[k]+1+ri(x[1]-1))%x[1];if(k==='c'||k==='b'||k==='k'&&x[1]===8)v2[k]=(o.v[k]+2+ri(4))%8;F.push({o:o,v2:v2,x:o.x,y:o.y,rx:o.rx,ry:o.ry,b:0})});
 n=0;cx=W/2;cy=H/2;tam=sure=Math.max(60,110-s*6)+F.length*7;yanlis=0}
function resim(fark){var b=tuval(904,800),g=b.getContext('2d');g.scale(2,2);g.lineJoin='round';sahne.zemin(g);sahne.o.forEach(function(o){var v=o.v;if(fark)F.forEach(function(f){if(f.o===o)v=f.v2});g.save();o.f(g,o,v);g.restore()});return b}
function tus(k){if(isim){var n=HARF.length,i=isim.k;if(k==='ok')return harfBas(i);if(k==='sol')i=(i+n-1)%n;else if(k==='sag')i=(i+1)%n;else if(k==='ust')i=i-11<0?i:i-11;else i=Math.min(n-1,i+11);isim.k=i;A.bip(520,.04);return}var a=18;if(k==='sol')cx=Math.max(8,cx-a);else if(k==='sag')cx=Math.min(W-8,cx+a);else if(k==='ust')cy=Math.max(8,cy-a);else if(k==='alt')cy=Math.min(H-8,cy+a);else sec()}
function sec(){for(var i=0;i<F.length;i++){var f=F[i],ax=Math.max(f.rx,12)+9,ay=Math.max(f.ry,12)+9;if(Math.pow((f.x-cx)/ax,2)+Math.pow((f.y-cy)/ay,2)<=1){if(f.b)continue;f.b=1;n++;seri=saat-son<7?seri+1:1;son=saat;var kz=15*A.seviye()*Math.min(seri,4);toplam+=kz;A.puan(kz);ucan.push({x:X2+f.x,y:Y0+f.y,t:1.3,s:'+'+kz+(seri>1?' SERİ x'+Math.min(seri,4):'')});A.bip(880+seri*90,.15,'triangle');K.patlat(X2+f.x,Y0+f.y,30,220);K.patlat(X1+f.x,Y0+f.y,18,180);if(n===F.length){var b=Math.ceil(sure);toplam+=b;A.puan(b);K.patlat(240,240,70,380);K.patlat(720,240,70,380);A.kazan('Bütün farkları buldunuz! Süre ödülü +'+b)}return}}
 yanlis=.5;sure-=5;seri=0;A.bip(160,.25,'sawtooth');A.salla(8)}
function dokun(tip,x,y){if(tip!=='bas')return;if(isim){for(var h=0;h<HARF.length;h++){var r=harfYer(h);if(x>=r[0]&&x<r[0]+60&&y>=r[1]&&y<r[1]+62){isim.k=h;harfBas(h)}}return}var ox=x>=X2?X2:X1;if(x<ox||x>ox+W||y<Y0||y>Y0+H)return;cx=x-ox;cy=y-Y0;sec()}
function ilerle(dt,uzun){saat+=dt;if(isim||!deg)return;sure-=dt;yanlis=Math.max(0,yanlis-dt);K.tekrar(uzun,function(k){tus(k)});if(sure<=0)sureBitti()}
function tuval(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
function ciz(g){var d=g.createLinearGradient(0,0,960,540);d.addColorStop(0,'#1b2447');d.addColorStop(1,'#080b16');g.fillStyle=d;g.fillRect(0,0,960,540);
 if(!deg){img=resim(false);deg=resim(true)}
 g.drawImage(img,X1,Y0,W,H);g.drawImage(deg,X2,Y0,W,H);
 g.strokeStyle='#e7c384';g.lineWidth=3;g.strokeRect(X1,Y0,W,H);g.strokeRect(X2,Y0,W,H);
 F.forEach(function(f){if(!f.b)return;[X1,X2].forEach(function(o){g.strokeStyle='#7be08a';g.lineWidth=4;g.beginPath();g.arc(o+f.x,Y0+f.y,Math.max(f.rx,f.ry,14)+3,0,7);g.stroke()})});
 [X1,X2].forEach(function(o){var x=o+cx,y=Y0+cy,p=1+Math.sin(saat*6)*.08;g.save();g.shadowColor='#000';g.shadowBlur=6;g.strokeStyle=yanlis>0?'#ff4d5e':'#fff';g.lineWidth=3;g.beginPath();g.arc(x,y,18*p,0,7);g.stroke();g.beginPath();g.moveTo(x-6,y);g.lineTo(x+6,y);g.moveTo(x,y-6);g.lineTo(x,y+6);g.stroke();g.restore()});
 K.kutu(g,20,492,920,14,7,'#ffffff1a');K.kutu(g,20,492,Math.max(14,920*sure/tam),14,7,sure<15?'#ff4d5e':'#e7c384');
 K.yazi(g,'Yön tuşları: gez · OK: işaretle',480,523,14,'#b9c2d8');
 for(var u=ucan.length-1;u>=0;u--){var q=ucan[u];q.t-=.016;if(q.t<=0){ucan.splice(u,1);continue}g.save();g.shadowColor='#000';g.shadowBlur=8;K.yazi(g,q.s,q.x,q.y-(1.3-q.t)*50,24,'#ffd36b');g.restore()}
 var t=tablo();K.kutu(g,0,0,960,62,0,'#00000090');K.yazi(g,'FARKI BUL',20,24,24,'#ffd36b','left',1);K.yazi(g,'Bölüm '+A.seviye()+' · '+sahne.ad,20,49,14,'#b9c2d8','left');
 for(var w=0;w<F.length;w++){g.fillStyle=w<n?'#7be08a':'#ffffff2e';g.beginPath();g.arc(480-(F.length-1)*17+w*34,31,12,0,7);g.fill();if(w<n)K.yazi(g,'✓',480-(F.length-1)*17+w*34,32,15,'#06210f')}
 K.yazi(g,'Puan '+toplam,840,22,24,'#fff','right');K.yazi(g,'Rekor '+Math.max(toplam,t.length?t[0][1]:0),840,47,14,'#ffd36b','right');K.yazi(g,String(Math.max(0,Math.ceil(sure))),912,32,34,sure<15?'#ff6b7a':'#fff');
 if(isim){g.fillStyle='rgba(6,9,22,.95)';g.fillRect(0,0,960,540);K.yazi(g,'Harika! '+isim.p+' puan',480,70,40,'#ffd36b','center',1);K.yazi(g,'İlk beşe girdiniz. Adınızı yazın.',480,120,19,'#dbe1ee');
  K.kutu(g,300,150,360,62,16,'#fff');K.yazi(g,isim.ad+(saat%1<.5?'|':' '),480,182,34,'#161b33');
  HARF.forEach(function(h,i){var r=harfYer(i),se=i===isim.k;K.kutu(g,r[0]+3,r[1]+3,54,54,12,se?'#ffd983':'#27305a');K.yazi(g,h,r[0]+30,r[1]+31,h.length>1?12:25,se?'#241600':'#fff')})}
 K.solen(g)}
OYUN.id='fark';OYUN.ad='Farkı Bul';OYUN.kur=kur;OYUN.tus=tus;OYUN.ilerle=ilerle;OYUN.ciz=ciz;OYUN.dokun=dokun;yazim();VXO(OYUN);
})();
