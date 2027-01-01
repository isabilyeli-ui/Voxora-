(function(){'use strict';
var A=VXO.api,K=KIT,D=['ust','sag','alt','sol'],R=[['#1f8f52','#5dffa0'],['#a8202f','#ff6b7b'],['#1f4fa8','#63a8ff'],['#a87a00','#ffd94d']],NOTA=[659,523,392,440],O=['▲','▶','▼','◀'];
var dizi,adim,mod,t,yan,hedef;
function kur(s){hedef=3+s;dizi=[];adim=0;yan=[0,0,0,0];ekle()}
function ekle(){dizi.push(Math.random()*4|0);mod='goster';t=-.9;adim=0}
function bas(i){yan[i]=.35;A.bip(NOTA[i],.35,'triangle',.18)}
function tus(k){var i=D.indexOf(k);if(i<0||mod!=='sira')return;bas(i);if(dizi[adim]!==i){mod='yok';A.kaybet((dizi.length-1)+' adımı doğru tekrarladınız.');return}adim++;
 if(adim===dizi.length){A.puan(10*dizi.length);if(dizi.length>=hedef){mod='yok';A.kazan(hedef+' adımın hepsini tekrarladınız!')}else{mod='ara';t=0}}}
var KONUM=[[480,140],[650,290],[480,440],[310,290]];
function dokun(tip,x,y){if(tip!=='bas')return;KONUM.forEach(function(p,i){if(Math.hypot(x-p[0],y-p[1])<80)tus(D[i])})}
function ilerle(dt){yan=yan.map(function(v){return Math.max(0,v-dt)});var hiz=Math.max(.34,.7-A.seviye()*.04);
 if(mod==='goster'){var o=Math.floor(t/hiz);t+=dt;var n=Math.floor(t/hiz);if(t>=0&&(n!==o||o<0)&&n<dizi.length)bas(dizi[n]);if(n>=dizi.length)mod='sira'}
 else if(mod==='ara'){t+=dt;if(t>.8)ekle()}}
function ciz(g){K.zemin(g,'1492684223066-81342ee5ff30',.86);
 KONUM.forEach(function(p,i){var on=yan[i]>0,x=p[0],y=p[1],r=on?82:74;g.save();if(on){g.shadowColor=R[i][1];g.shadowBlur=55}var d=g.createRadialGradient(x-r*.3,y-r*.35,6,x,y,r);d.addColorStop(0,on?'#fff':R[i][1]);d.addColorStop(.5,on?R[i][1]:R[i][0]);d.addColorStop(1,R[i][0]);g.fillStyle=d;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore();g.strokeStyle='#ffffff55';g.lineWidth=3;g.beginPath();g.arc(x,y,r-7,0,7);g.stroke();K.yazi(g,O[i],x,y+2,34,'#ffffffd0')});
 g.fillStyle='#0009';g.beginPath();g.arc(480,290,58,0,7);g.fill();K.yazi(g,String(dizi.length),480,282,34,'#e7c384','center',1);K.yazi(g,'/ '+hedef,480,314,15,'#b9c2d8');
 K.yazi(g,mod==='sira'?'Sıra sizde':mod==='goster'?'İzleyin ve dinleyin':'',160,290,22,'#fff');A.ust(mod==='sira'?adim+' / '+dizi.length:'')}
VXO({id:'ses-sirasi',ad:'Ses Sırası',nasil:'Yanan renkleri ve sesleri aklınızda tutun, sonra aynı sırayla yön tuşlarına basın. Sıra her turda bir uzar.',kur:kur,tus:tus,ilerle:ilerle,ciz:ciz,dokun:dokun});
})();
