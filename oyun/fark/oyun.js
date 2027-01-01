(function(){'use strict';
var A=VXO.api,K=KIT,W=452,H=400,X1=20,X2=488,Y0=74,img,F,n,cx,cy,sure,yanlis,saat=0;
var P=['1488459716781-31db52582fe9','1523906834658-6e24ef2386f9','1507608616759-54f48f0af0ee','1476514525535-07fb3b4ae5f1','1464822759023-fed622ff2c3b','1619566636858-adf3ef46400b','1477959858617-67f85cf4f1df','1546182990-dffeafbe841d','1564349683136-77e08dba1ef7','1511379938547-c1f69419868d'];
var sira=K.karistir(P.slice());
function kur(s){img=K.foto(sira[(s-1)%sira.length],904,800);var m=Math.min(2+s,8);F=[];var d=0;while(F.length<m&&d++<600){var r=24+Math.random()*10,x=r+14+Math.random()*(W-2*r-28),y=r+14+Math.random()*(H-2*r-28);
  if(F.every(function(f){return Math.hypot(f.x-x,f.y-y)>f.r+r+22}))F.push({x:x,y:y,r:r,t:Math.random()*4|0,a:Math.random()*6,b:0})}
 n=0;cx=W/2;cy=H/2;sure=60+m*10;yanlis=0}
function tus(k){var a=26;if(k==='sol')cx=Math.max(8,cx-a);else if(k==='sag')cx=Math.min(W-8,cx+a);else if(k==='ust')cy=Math.max(8,cy-a);else if(k==='alt')cy=Math.min(H-8,cy+a);else sec()}
function sec(){for(var i=0;i<F.length;i++){var f=F[i];if(Math.hypot(f.x-cx,f.y-cy)<f.r+14){if(f.b)return;f.b=1;n++;A.puan(15*A.seviye());A.bip(880,.15,'triangle');A.patla(X2+f.x,Y0+f.y,'#7be08a',26);if(n===F.length){A.puan(Math.ceil(sure));A.kazan('Bütün farkları buldunuz!')}return}}
 yanlis=.5;sure-=5;A.bip(160,.25,'sawtooth');A.salla(8)}
function dokun(tip,x,y){if(tip!=='bas')return;var ox=x>=X2?X2:X1;if(x<ox||x>ox+W||y<Y0||y>Y0+H)return;cx=x-ox;cy=y-Y0;sec()}
function ilerle(dt,uzun){saat+=dt;sure-=dt;yanlis=Math.max(0,yanlis-dt);K.tekrar(uzun,function(k){tus(k)});if(sure<=0)A.kaybet('Süre doldu.')}
function degis(g,f){var x=X2+f.x,y=Y0+f.y,r=f.r;g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();
 if(f.t===0){g.translate(2*x,0);g.scale(-1,1);resim(g,X2)}
 else if(f.t===1){var dx=f.x<W/2?r*2.3:-r*2.3;resim(g,X2+dx)}
 else if(f.t===2){g.globalCompositeOperation='color';var d=g.createRadialGradient(x,y,r*.4,x,y,r);d.addColorStop(0,f.a<3?'#ff2bd0':'#18e0ff');d.addColorStop(1,f.a<3?'rgba(255,43,208,0)':'rgba(24,224,255,0)');g.fillStyle=d;g.fillRect(x-r,y-r,2*r,2*r)}
 else{g.translate(x,y);g.rotate(Math.PI);g.translate(-x,-y);resim(g,X2)}
 g.restore()}
function resim(g,x){K.resim(g,img,x,Y0,W,H,0)}
function ciz(g){var d=g.createLinearGradient(0,0,960,540);d.addColorStop(0,'#1b2447');d.addColorStop(1,'#080b16');g.fillStyle=d;g.fillRect(0,0,960,540);
 if(!K.tamam(img)){K.yazi(g,'Fotoğraf yükleniyor… internet bağlantısı gerekir.',480,270,20,'#b9c2d8');A.ust('');sure+=1/60;return}
 resim(g,X1);resim(g,X2);F.forEach(function(f){degis(g,f)});
 g.strokeStyle='#e7c384';g.lineWidth=3;g.strokeRect(X1,Y0,W,H);g.strokeRect(X2,Y0,W,H);
 F.forEach(function(f){if(!f.b)return;[X1,X2].forEach(function(o){g.strokeStyle='#7be08a';g.lineWidth=4;g.beginPath();g.arc(o+f.x,Y0+f.y,f.r+4,0,7);g.stroke()})});
 [X1,X2].forEach(function(o){var x=o+cx,y=Y0+cy,p=1+Math.sin(saat*6)*.08;g.save();g.shadowColor='#000';g.shadowBlur=6;g.strokeStyle=yanlis>0?'#ff4d5e':'#fff';g.lineWidth=3.5;g.beginPath();g.arc(x,y,22*p,0,7);g.stroke();g.beginPath();g.moveTo(x-8,y);g.lineTo(x+8,y);g.moveTo(x,y-8);g.lineTo(x,y+8);g.stroke();g.restore()});
 K.kutu(g,20,492,920,14,7,'#ffffff1a');K.kutu(g,20,492,Math.max(14,920*sure/(60+F.length*10)),14,7,sure<15?'#ff4d5e':'#e7c384');
 K.yazi(g,'Yön tuşları: gez · OK: işaretle',480,523,14,'#b9c2d8');A.ust(n+' / '+F.length+' fark · '+Math.max(0,Math.ceil(sure))+' sn')}
VXO({id:'fark',ad:'Farkı Bul',nasil:'İki fotoğraf arasındaki farkları bulun. Yön tuşlarıyla gezin, OK ile işaretleyin. Yanlış işaret süreden yer.',kur:kur,tus:tus,ilerle:ilerle,ciz:ciz,dokun:dokun});
})();
