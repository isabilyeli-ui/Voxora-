(function(){'use strict';
var A=VXO.api,H=40,SU=24,SA=12,UST=52,yil,onceki,yon,sira,yem,altin,engel,hiz,t,yenen,hedef,duvar,fon,saat=0,buyu;
var V={sol:[-1,0],sag:[1,0],ust:[0,-1],alt:[0,1]};
function dolu(x,y){return yil.some(function(p){return p[0]===x&&p[1]===y})||engel.some(function(p){return p[0]===x&&p[1]===y})}
function bos(){var x,y,n=0;do{x=1+Math.floor(Math.random()*(SU-2));y=1+Math.floor(Math.random()*(SA-2))}while(dolu(x,y)&&++n<400);return[x,y]}
function zemin(){fon=document.createElement('canvas');fon.width=960;fon.height=540;var f=fon.getContext('2d');
 var r=f.createRadialGradient(480,290,40,480,290,620);r.addColorStop(0,'#17503f');r.addColorStop(1,'#04140f');f.fillStyle=r;f.fillRect(0,0,960,540);
 for(var i=0;i<SU;i++)for(var j=0;j<SA;j++)if((i+j)%2){f.fillStyle='#ffffff08';f.fillRect(i*H,UST+j*H,H,H)}}
function kur(s){yil=[[7,6],[6,6],[5,6],[4,6]];onceki=yil.slice();yon=[1,0];sira=[];engel=[];altin=null;buyu=0;hiz=Math.min(6+s*.6,13);t=0;yenen=0;hedef=6+Math.min(s,8);duvar=s>=4;
 var n=s<2?0:Math.min((s-1)*3,30);while(engel.length<n){var b=bos();if(Math.abs(b[1]-6)>1)engel.push(b)}yem=bos();if(!fon)zemin()}
function tus(k){var v=V[k];if(!v)return;var o=sira.length?sira[sira.length-1]:yon;if(v[0]*o[0]+v[1]*o[1]!==0)return;if(sira.length<2){sira.push(v);if(t<.45&&sira.length===1)t=Math.max(t,.45)}}
function adim(){if(sira.length)yon=sira.shift();var x=yil[0][0]+yon[0],y=yil[0][1]+yon[1];
 if(x<0||x>=SU||y<0||y>=SA){if(duvar)return A.kaybet('Duvara çarptınız.');x=(x+SU)%SU;y=(y+SA)%SA}
 var ye=x===yem[0]&&y===yem[1],al=altin&&x===altin.x&&y===altin.y;onceki=yil.slice();
 var kalan=(ye||al||buyu>0)?yil:yil.slice(0,-1);if(kalan.some(function(p){return p[0]===x&&p[1]===y})||engel.some(function(p){return p[0]===x&&p[1]===y}))return A.kaybet('Yılan bir yere çarptı.');
 if(!ye&&!al){if(buyu>0)buyu--;else yil.pop()}yil.unshift([x,y]);
 if(ye){yenen++;A.puan(10*A.seviye());A.bip(600+yenen*45,.08,'triangle');A.patla(x*H+20,UST+y*H+20,'#ff7a6b',16);if(yenen>=hedef)return A.kazan();yem=bos();if(yenen%4===0){var b=bos();altin={x:b[0],y:b[1],s:7}}}
 if(al){altin=null;buyu=1;A.puan(50*A.seviye());A.bip(1200,.18,'triangle');A.patla(x*H+20,UST+y*H+20,'#ffd36b',30,300)}}
function ilerle(dt){saat+=dt;if(altin){altin.s-=dt;if(altin.s<=0)altin=null}t+=dt*hiz;if(t>=1){t-=1;adim()}}
function yer(k){var a=onceki[Math.min(k,onceki.length-1)],b=yil[k],u=Math.min(1,t);if(Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])>1)a=b;return[(a[0]+(b[0]-a[0])*u)*H+20,UST+(a[1]+(b[1]-a[1])*u)*H+20]}
function daire(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function govde(g,n,en,renk,dy){g.strokeStyle=renk;g.lineCap='round';g.lineJoin='round';for(var k=n.length-1;k>0;k--){var a=n[k],b=n[k-1];if(Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])>H*2)continue;g.lineWidth=en*(1-.45*k/n.length);g.beginPath();g.moveTo(a[0],a[1]+dy);g.lineTo(b[0],b[1]+dy);g.stroke()}}
function ciz(g){g.drawImage(fon,0,0);
 if(duvar){g.strokeStyle='#e7c384';g.lineWidth=4;g.strokeRect(2,UST+2,956,SA*H-4)}
 engel.forEach(function(p){var x=p[0]*H+20,y=UST+p[1]*H+20;daire(g,x+3,y+6,18,'#0006');daire(g,x,y,18,'#6d6257');daire(g,x-4,y-5,10,'#8d8072');daire(g,x-7,y-8,4,'#b0a494')});
 var yx=yem[0]*H+20,yy=UST+yem[1]*H+20+Math.sin(saat*4)*2;daire(g,yx,yy,24,'#ff5d5d22');daire(g,yx,yy+1,13,'#d92f3c');daire(g,yx-4,yy-4,5,'#ff8d80');g.fillStyle='#5ee06a';g.beginPath();g.ellipse(yx+6,yy-14,7,3.5,-.6,0,7);g.fill();
 if(altin){var ax=altin.x*H+20,ay=UST+altin.y*H+20;g.strokeStyle='#ffd36b';g.lineWidth=3;g.beginPath();g.arc(ax,ay,19,-1.57,-1.57+6.28*altin.s/7);g.stroke();daire(g,ax,ay,12,'#e0a521');daire(g,ax-3,ay-3,5,'#ffe9a0')}
 var n=yil.map(function(_,k){return yer(k)});govde(g,n,34,'#0005',7);govde(g,n,34,'#1f8f5c',0);govde(g,n,24,'#3fd08a',-2);
 for(var k=2;k<n.length;k+=2)daire(g,n[k][0],n[k][1]-2,5*(1-.5*k/n.length),'#f3e28a');
 var b=n[0],dx=yon[0],dy=yon[1];
 if(saat%2<.35){g.strokeStyle='#ff5d7a';g.lineWidth=3;g.beginPath();g.moveTo(b[0]+dx*18,b[1]+dy*18);g.lineTo(b[0]+dx*30,b[1]+dy*30);g.lineTo(b[0]+dx*36+dy*5,b[1]+dy*36+dx*5);g.moveTo(b[0]+dx*30,b[1]+dy*30);g.lineTo(b[0]+dx*36-dy*5,b[1]+dy*36-dx*5);g.stroke()}
 daire(g,b[0],b[1],20,'#2fb576');daire(g,b[0]-3,b[1]-4,13,'#5fe3a2');
 [-1,1].forEach(function(i){var ex=b[0]+dx*7+Math.abs(dy)*i*9,ey=b[1]+dy*7+Math.abs(dx)*i*9;daire(g,ex,ey,6,'#fff');daire(g,ex+dx*2,ey+dy*2,3.2,'#08150f')});
 A.ust('Elma '+yenen+' / '+hedef)}
VXO({id:'yilan',ad:'Yılan',nasil:'Parmağını kaydır ya da yön tuşlarını kullan. Elmaları ye, altın meyveyi kaçırma. Seviye ilerledikçe hız ve engeller artar.',kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
