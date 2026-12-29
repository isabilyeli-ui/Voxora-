(function(){'use strict';
var A=VXO.api,px,hx,pw,top,tuglalar,can,hiz,ek,genis;
var RENK=['#ff6f7d','#ffa64d','#ffd34d','#5ee0a0','#4db8ff','#b388ff'];
function yapis(){top={x:px,y:488,vx:0,vy:0,d:true}}
function kur(s){px=hx=480;pw=Math.max(80,170-s*10);can=3;hiz=Math.min(390+s*40,760);ek=[];genis=0;tuglalar=[];
 var sat=Math.min(3+Math.floor(s/2),7),i,j;
 for(j=0;j<sat;j++)for(i=0;i<12;i++){var d=(s-1)%4;if(d===1&&(i+j)%2)continue;if(d===2&&(i<j||i>11-j))continue;if(d===3&&(i%4===3))continue;
  tuglalar.push({x:30+i*75,y:66+j*30,c:RENK[j%6],h:s>1&&j<Math.min(s-1,3)?2:1})}
 yapis()}
function at(){if(!top.d)return;var a=-Math.PI/2+(Math.random()-.5)*.7;top.vx=Math.cos(a)*hiz;top.vy=Math.sin(a)*hiz;top.d=false;A.bip(420,.06)}
function tus(k){if(k==='sol')hx=Math.max(pw/2,hx-110);if(k==='sag')hx=Math.min(960-pw/2,hx+110);if(k==='ok'||k==='ust')at()}
function ilerle(dt,u){if(u.sol)hx-=dt*900;if(u.sag)hx+=dt*900;var w=genis>0?pw*1.5:pw;genis-=dt;hx=Math.max(w/2,Math.min(960-w/2,hx));px+=(hx-px)*Math.min(1,dt*16);
 ek.forEach(function(e){e.y+=170*dt;if(!e.a&&e.y>492&&e.y<520&&Math.abs(e.x-px)<w/2+10){e.a=1;genis=12;A.bip(900,.15)}});ek=ek.filter(function(e){return !e.a&&e.y<560});
 if(top.d){top.x=px;return}
 top.x+=top.vx*dt;top.y+=top.vy*dt;
 if(top.x<9){top.x=9;top.vx=Math.abs(top.vx)}if(top.x>951){top.x=951;top.vx=-Math.abs(top.vx)}if(top.y<53){top.y=53;top.vy=Math.abs(top.vy)}
 if(top.vy>0&&top.y>489&&top.y<510&&Math.abs(top.x-px)<w/2+9){var f=Math.max(-1,Math.min(1,(top.x-px)/(w/2))),a=-Math.PI/2+f*1.05;top.vx=Math.cos(a)*hiz;top.vy=Math.sin(a)*hiz;top.y=489;A.bip(330,.05)}
 for(var i=0;i<tuglalar.length;i++){var b=tuglalar[i],dx=top.x-(b.x+36),dy=top.y-(b.y+13);
  if(Math.abs(dx)<45&&Math.abs(dy)<22){if(45-Math.abs(dx)<22-Math.abs(dy))top.vx=Math.abs(top.vx)*(dx<0?-1:1);else top.vy=Math.abs(top.vy)*(dy<0?-1:1);
   b.h--;A.bip(560+b.y,.05,'square',.05);if(!b.h){tuglalar.splice(i,1);A.puan(10*A.seviye());if(Math.random()<.07)ek.push({x:b.x+36,y:b.y+13})}break}}
 if(!tuglalar.length)return A.kazan('Bütün tuğlaları kırdınız.');
 if(top.y>556){can--;A.bip(140,.2,'sawtooth');if(!can)A.kaybet('Top kalmadı.');else yapis()}}
function ciz(g){g.fillStyle='#0b0d1c';g.fillRect(0,0,960,540);
 tuglalar.forEach(function(b){g.fillStyle=b.c;g.fillRect(b.x,b.y,72,26);g.fillStyle='#ffffff45';g.fillRect(b.x,b.y,72,7);if(b.h>1){g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(b.x+2,b.y+2,68,22)}});
 ek.forEach(function(e){g.fillStyle='#5ee0a0';g.fillRect(e.x-18,e.y-9,36,18);g.fillStyle='#04150c';g.font='900 14px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('↔',e.x,e.y)});
 var w=genis>0?pw*1.5:pw;g.fillStyle='#e7c384';g.fillRect(px-w/2,498,w,16);g.fillStyle='#fff6';g.fillRect(px-w/2,498,w,5);
 g.fillStyle='#fff';g.beginPath();g.arc(top.x,top.y,9,0,7);g.fill();
 if(top.d){g.fillStyle='#b9c2d8';g.font='700 18px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('OK: topu fırlat · ◀ ▶ raket',480,400)}
 A.ust('Top '+can)}
VXO({id:'tugla',ad:'Tuğla Kır',nasil:'Sağ ve sol tuşla raketi oynatın, OK ile topu fırlatın. Bütün tuğlaları kırın. Her seviyede top hızlanır, raket kısalır.',kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
