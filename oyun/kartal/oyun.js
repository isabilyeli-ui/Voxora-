(function(){'use strict';
var A=VXO.api,p,mermi,dusman,dm,ek,patlama,boss,saat,sure,dalga,sira,bomba,flas,uyari,uyariT,fonlar={},tema,kay,basT=null,otoAt;
var GOREV=[
 ['GÖREV 1 · Kıyı devriyesi','gun'],['GÖREV 2 · Gün batımı baskını','aksam'],['GÖREV 3 · Gece avı','gece'],['GÖREV 4 · Fırtına hattı','firtina']];
var TEMA={gun:['#3f8fd6','#bfe3f7','#1d5f8c','#0d3550','#ffffff'],aksam:['#3a2258','#ff9a5a','#6b2f4a','#1e0f24','#ffc9a0'],gece:['#02040f','#1d2b55','#0a1530','#02060f','#6d7fb0'],firtina:['#1c232e','#6f7f8c','#233445','#0a1017','#aab8c2']};
function fonCiz(ad){if(fonlar[ad])return fonlar[ad];var t=TEMA[ad],c=document.createElement('canvas');c.width=960;c.height=540;var f=c.getContext('2d');
 var g=f.createLinearGradient(0,0,0,540);g.addColorStop(0,t[0]);g.addColorStop(.55,t[1]);g.addColorStop(.56,t[2]);g.addColorStop(1,t[3]);f.fillStyle=g;f.fillRect(0,0,960,540);
 if(ad==='gece'){for(var i=0;i<120;i++){f.fillStyle='rgba(255,255,255,'+Math.random()+')';f.fillRect(Math.random()*960,Math.random()*280,1.6,1.6)}f.fillStyle='#f4efd0';f.beginPath();f.arc(780,90,34,0,7);f.fill()}
 else{var r=f.createRadialGradient(700,270,5,700,270,220);r.addColorStop(0,'#fff6d0cc');r.addColorStop(1,'#fff6d000');f.fillStyle=r;f.fillRect(400,40,560,460)}
 return fonlar[ad]=c}
function kur(s){p={x:150,y:270,hx:150,hy:270,can:100,kalkan:0,silah:1,don:0,vur:0};mermi=[];dusman=[];dm=[];ek=[];patlama=[];boss=null;saat=0;sure=28+Math.min(s,6)*4;dalga=1.2;sira=0;bomba=2;flas=0;kay=0;basT=null;tema=GOREV[(s-1)%4];uyari=tema[0];uyariT=2.6}
function zorluk(){return 1+(A.seviye()-1)*.16}
function yeni(tip,y,x){var T={dron:[1,22,190,20],avci:[3,30,150,50],kamikaze:[1,18,330,30],agir:[10,48,80,150]}[tip];
 dusman.push({t:tip,x:x||1000,y:y,y0:y,c:Math.ceil(T[0]*(1+(A.seviye()-1)*.2)),r:T[1],v:T[2]*Math.min(1.7,zorluk()),p:T[3],a:Math.random()*6,at:1+Math.random(),v2:0})}
function filo(){var s=A.seviye(),y=90+Math.random()*360,k=sira++%(s<2?3:5);
 if(k===0)for(var i=0;i<5;i++)yeni('dron',y,1000+i*60);
 else if(k===1){yeni('avci',Math.max(70,y-90));yeni('avci',Math.min(480,y+90),1090)}
 else if(k===2){yeni('dron',120);yeni('dron',220,1060);yeni('dron',320,1120);yeni('dron',420,1180);if(s>1)yeni('kamikaze',p.y,1300)}
 else if(k===3)yeni('agir',y);
 else for(var j=0;j<3;j++)yeni('kamikaze',90+Math.random()*360,1000+j*170)}
function ates(x,y,vx,vy,r){dm.push({x:x,y:y,vx:vx,vy:vy,r:r||6})}
function nisanli(x,y,h,sap){var a=Math.atan2(p.y-y,p.x-x)+(sap||0);ates(x,y,Math.cos(a)*h,Math.sin(a)*h)}
function bom(x,y,b){patlama.push({x:x,y:y,r:b*.4,m:b*1.6,o:1});A.patla(x,y,'#ffb347',b>40?40:14,b>40?420:260);A.patla(x,y,'#ff5a3c',b>40?20:6,200);A.bip(b>40?70:120,b>40?.45:.18,'sawtooth',.11);if(b>40)A.salla(18)}
function yaralan(n){if(p.don>0||p.can<=0)return;if(p.kalkan>0){p.kalkan=0;p.don=1;A.bip(500,.2);return}p.can-=n;p.don=1;p.silah=Math.max(1,p.silah-1);flas=.35;A.salla(14);A.bip(90,.3,'square',.12);if(p.can<=0){p.can=0;bom(p.x,p.y,60);A.kaybet('Uçağınız düştü.')}}
function oldur(d){var i=dusman.indexOf(d);if(i<0)return;dusman.splice(i,1);A.puan(d.p);bom(d.x,d.y,d.r);
 var z=Math.random();if(d.t==='agir'||z<.08){var T=['silah','silah','can','kalkan','bomba'];ek.push({x:d.x,y:d.y,t:T[Math.floor(Math.random()*T.length)],a:0})}}
function bombaAt(){if(bomba<=0)return;bomba--;flas=.5;A.salla(24);A.bip(60,.7,'sawtooth',.15);dm=[];dusman.slice().forEach(function(d){d.c-=8;if(d.c<=0)oldur(d)});if(boss)boss.c-=boss.m*.08}
function bossGel(){boss={x:1100,y:270,m:Math.round(90+A.seviye()*45),at:2,a:0,f:0};boss.c=boss.m;uyari='⚠ AMİRAL GEMİSİ YAKLAŞIYOR';uyariT=2.4;A.bip(150,.8,'square',.1)}
function tus(k){if(k==='sol')p.hx-=70;if(k==='sag')p.hx+=70;if(k==='ust')p.hy-=70;if(k==='alt')p.hy+=70;if(k==='ok')bombaAt()}
function dokun(tip,x,y){if(tip==='bas'){if(x>850&&y>440){bombaAt();basT=null;return}basT={x:x,y:y,px:p.hx,py:p.hy};return}if(!basT)return;if(tip==='birak'){basT=null;return}p.hx=basT.px+(x-basT.x)*1.35;p.hy=basT.py+(y-basT.y)*1.35}
function ilerle(dt,u){saat+=dt;kay+=dt;uyariT-=dt;flas-=dt;p.don-=dt;
 var h=460*dt;if(u.sol)p.hx-=h;if(u.sag)p.hx+=h;if(u.ust)p.hy-=h;if(u.alt)p.hy+=h;p.hx=Math.max(50,Math.min(820,p.hx));p.hy=Math.max(74,Math.min(505,p.hy));
 var ey=p.y;p.x+=(p.hx-p.x)*Math.min(1,dt*14);p.y+=(p.hy-p.y)*Math.min(1,dt*14);p.yat=Math.max(-.35,Math.min(.35,(p.y-ey)/dt/900));
 p.vur-=dt;if(p.vur<=0){p.vur=.15;mermi.push({x:p.x+46,y:p.y,vy:0});if(p.silah>1){mermi.push({x:p.x+20,y:p.y-18,vy:p.silah>2?-110:0},{x:p.x+20,y:p.y+18,vy:p.silah>2?110:0})}A.bip(1300,.025,'square',.012)}
 if(!boss){if(saat>sure&&!dusman.length)bossGel();else if(saat<=sure){dalga-=dt;if(dalga<=0){filo();dalga=Math.max(1.7,3.4-A.seviye()*.2)}}}
 mermi.forEach(function(m){m.x+=900*dt;m.y+=m.vy*dt});
 dusman.forEach(function(d){d.a+=dt;d.at-=dt;
  if(d.t==='dron'){d.x-=d.v*dt;d.y=d.y0+Math.sin(d.a*3)*45}
  else if(d.t==='kamikaze'){d.x-=d.v*dt;if(d.x>p.x+120)d.y+=Math.max(-130,Math.min(130,p.y-d.y))*dt*1.4}
  else{d.x-=d.v*dt*(d.x<700?.35:1);if(d.t==='avci')d.y=d.y0+Math.sin(d.a*1.6)*70;
   if(d.at<=0&&d.x<930&&d.x>p.x+120){if(d.t==='avci'){nisanli(d.x-25,d.y,300*Math.min(1.5,zorluk()));d.at=Math.max(.8,1.9-A.seviye()*.12)}else{[-.3,0,.3].forEach(function(s){nisanli(d.x-40,d.y,260,s)});d.at=2}}}});
 if(boss){var b=boss;b.a+=dt;b.at-=dt;b.x+=(770-b.x)*Math.min(1,dt*1.2);b.y=270+Math.sin(b.a*.8)*150;
  if(b.at<=0&&b.x<860){var kizgin=b.c<b.m*.5;b.f++;if(b.f%3===0){for(var a=0;a<(kizgin?16:11);a++){var aa=Math.PI*.55+a*(Math.PI*.9/(kizgin?15:10));ates(b.x-60,b.y,Math.cos(aa)*240,Math.sin(aa)*240)}}else if(b.f%3===1){[-.16,0,.16].forEach(function(s){nisanli(b.x-80,b.y,330,s)})}else{yeni('kamikaze',b.y-80,b.x);if(kizgin)yeni('kamikaze',b.y+80,b.x)}b.at=kizgin?.85:1.35}}
 dm.forEach(function(m){m.x+=m.vx*dt;m.y+=m.vy*dt;if(Math.hypot(m.x-p.x,(m.y-p.y)*1.5)<m.r+17){m.x=-99;yaralan(14)}});
 mermi.forEach(function(m){for(var i=0;i<dusman.length;i++){var d=dusman[i];if(Math.abs(m.x-d.x)<d.r&&Math.abs(m.y-d.y)<d.r){m.x=2000;d.c--;A.patla(d.x-d.r*.6,m.y,'#fff0a0',3,120);if(d.c<=0)oldur(d);return}}
  if(boss&&Math.abs(m.x-boss.x)<85&&Math.abs(m.y-boss.y)<55){m.x=2000;boss.c--;A.puan(2);A.patla(boss.x-70,m.y,'#fff0a0',3,140)}});
 dusman.slice().forEach(function(d){if(Math.hypot(d.x-p.x,(d.y-p.y)*1.3)<d.r+24){oldur(d);yaralan(24)}});
 if(boss&&Math.abs(boss.x-p.x)<100&&Math.abs(boss.y-p.y)<65)yaralan(30);
 ek.forEach(function(e){e.x-=95*dt;e.a+=dt;if(Math.hypot(e.x-p.x,e.y-p.y)<46){e.x=-99;A.bip(1000,.18,'triangle');if(e.t==='silah')p.silah=Math.min(3,p.silah+1);if(e.t==='can')p.can=Math.min(100,p.can+35);if(e.t==='kalkan')p.kalkan=12;if(e.t==='bomba')bomba=Math.min(4,bomba+1)}});
 if(p.kalkan>0)p.kalkan-=dt;
 patlama.forEach(function(q){q.o-=dt*2.4;q.r+=(q.m-q.r)*dt*9});patlama=patlama.filter(function(q){return q.o>0});
 mermi=mermi.filter(function(m){return m.x<990});dm=dm.filter(function(m){return m.x>-20&&m.x<980&&m.y>-20&&m.y<560});dusman=dusman.filter(function(d){return d.x>-70});ek=ek.filter(function(e){return e.x>-40});
 if(boss&&boss.c<=0&&p.can>0){for(var i=0;i<6;i++)bom(boss.x+Math.random()*120-60,boss.y+Math.random()*80-40,60);A.puan(500*A.seviye());boss=null;dm=[];dusman=[];sure=1e9;A.kazan('Amiral gemisi düştü!')}}
function cokgen(g,n,c){g.fillStyle=c;g.beginPath();g.moveTo(n[0],n[1]);for(var i=2;i<n.length;i+=2)g.lineTo(n[i],n[i+1]);g.closePath();g.fill()}
function daire(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(.1,r),0,7);g.fill()}
function jet(g,govde,kanat,cam){cokgen(g,[4,-6,-22,-34,-32,-34,-20,-6],kanat);cokgen(g,[4,6,-22,34,-32,34,-20,6],kanat);cokgen(g,[-30,-5,-44,-19,-50,-19,-44,-3],kanat);cokgen(g,[-30,5,-44,19,-50,19,-44,3],kanat);
 cokgen(g,[52,0,30,-7,-40,-9,-48,-4,-48,4,-40,9,30,7],govde);cokgen(g,[26,-4,10,-5,4,0,10,5,26,4,34,0],cam);cokgen(g,[-14,-2,26,-1,-14,2],'#ffffff30')}
function ciz(g){g.drawImage(fonCiz(tema[1]),0,0);var t=TEMA[tema[1]];
 for(var k=0;k<2;k++){g.fillStyle=t[4];g.globalAlpha=k?.22:.12;for(var i=0;i<6;i++){var x=1100-((kay*(30+k*55)+i*230+k*90)%1250),y=70+(i*97+k*140)%260;g.beginPath();g.ellipse(x,y,70+k*30,16+k*6,0,0,7);g.ellipse(x+40,y-10,45,20,0,0,7);g.fill()}}
 g.globalAlpha=.55;for(var i=0;i<4;i++){var x=1150-((kay*75+i*330)%1350);g.fillStyle=t[3];g.beginPath();g.moveTo(x-110,420+i%2*40);g.quadraticCurveTo(x-20,330+i%2*55,x+30,380+i%2*40);g.quadraticCurveTo(x+70,360+i%3*20,x+140,420+i%2*40);g.fill()}
 g.strokeStyle=t[4];g.lineWidth=1.5;g.globalAlpha=.25;for(var i=0;i<22;i++){var x=1000-((kay*(240+i*9)+i*131)%1060),y=420+i*53%120;g.beginPath();g.moveTo(x,y);g.lineTo(x+40,y);g.stroke()}g.globalAlpha=1;
 if(tema[1]==='firtina'){g.strokeStyle='#cfe2ff55';for(var i=0;i<40;i++){var x=(i*137-kay*420)%1000,y=(i*89+kay*700)%540;if(x<0)x+=1000;g.beginPath();g.moveTo(x,y);g.lineTo(x-8,y+22);g.stroke()}}
 ek.forEach(function(e){var E={silah:['#ffb000','»'],can:['#2fbf71','✚'],kalkan:['#38b6ff','◈'],bomba:['#ff5d7a','✹']}[e.t],y=e.y+Math.sin(e.a*4)*5;daire(g,e.x,y,23,E[0]+'44');daire(g,e.x,y,16,E[0]);g.fillStyle='#fff';g.font='900 18px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(E[1],e.x,y+1)});
 mermi.forEach(function(m){g.fillStyle='#ffd36b';g.fillRect(m.x-14,m.y-2.5,20,5);g.fillStyle='#fff';g.fillRect(m.x-2,m.y-1.5,9,3)});
 dusman.forEach(function(d){g.save();g.translate(d.x,d.y);
  if(d.t==='dron'){cokgen(g,[-22,0,0,-14,22,0,0,14],'#49515f');cokgen(g,[-4,-24,10,-10,-4,-8],'#2c313b');cokgen(g,[-4,24,10,10,-4,8],'#2c313b');daire(g,-8,0,5,'#ff3b4e')}
  else if(d.t==='kamikaze'){cokgen(g,[-24,0,6,-9,20,-7,20,7,6,9],'#b0303c');cokgen(g,[8,-8,22,-18,22,-7],'#6d1b24');cokgen(g,[8,8,22,18,22,7],'#6d1b24');daire(g,27,0,6+Math.random()*4,'#ffb347')}
  else{var k=d.t==='agir'?1.55:.9;g.scale(-k,k);jet(g,d.t==='agir'?'#4a5340':'#5c2f3a',d.t==='agir'?'#2f3628':'#3a1b24','#ffcf5a')}g.restore()});
 if(boss){g.save();g.translate(boss.x,boss.y);cokgen(g,[-100,0,-55,-34,60,-42,96,-18,96,18,60,42,-55,34],'#3b4152');cokgen(g,[-10,-36,40,-92,72,-92,56,-38],'#262b38');cokgen(g,[-10,36,40,92,72,92,56,38],'#262b38');cokgen(g,[-80,-6,-40,-22,40,-22,60,0,40,22,-40,22,-80,6],'#555d73');
  daire(g,-48,0,13,'#1a0a0e');daire(g,-48,0,8+Math.sin(saat*9)*2,'#ff3b4e');[-28,28].forEach(function(y){daire(g,20,y,9,'#20242f');g.fillStyle='#20242f';g.fillRect(-14,y-3,34,6);daire(g,100,y*.6,7+Math.random()*5,'#ffb347')});g.restore();
  g.fillStyle='#000a';g.fillRect(280,52,400,14);g.fillStyle='#ff3b4e';g.fillRect(282,54,396*Math.max(0,boss.c/boss.m),10)}
 dm.forEach(function(m){daire(g,m.x,m.y,m.r+4,'#ff2e6355');daire(g,m.x,m.y,m.r,'#ff4d6d');daire(g,m.x,m.y,m.r*.45,'#fff')});
 if(p.can>0&&!(p.don>0&&Math.floor(saat*14)%2)){g.save();g.translate(p.x,p.y);g.scale(1,1-Math.abs(p.yat||0));g.rotate((p.yat||0)*.5);
  cokgen(g,[-48,-5,-78-Math.random()*22,0,-48,5],'#ff9a2e');cokgen(g,[-48,-3,-62-Math.random()*10,0,-48,3],'#fff2b0');jet(g,'#c9d3e6','#7d8aa8','#38d5ff');g.restore();
  if(p.kalkan>0){g.strokeStyle='#38d5ffaa';g.lineWidth=3;g.beginPath();g.ellipse(p.x,p.y,66,44,0,0,7);g.stroke()}}
 patlama.forEach(function(q){g.globalAlpha=q.o;daire(g,q.x,q.y,q.r,'#ff7a2e');daire(g,q.x,q.y,q.r*.55,'#ffe27a');g.globalAlpha=1});
 if(flas>0){g.fillStyle='rgba(255,'+(p.don>0?'60,60':'240,200')+','+Math.min(.45,flas)+')';g.fillRect(0,0,960,540)}
 g.fillStyle='#000a';g.fillRect(20,508,224,18);g.fillStyle=p.can>50?'#2fbf71':p.can>25?'#ffb000':'#ff3b4e';g.fillRect(22,510,220*p.can/100,14);
 daire(g,900,486,36,bomba?'#b3261eee':'#444a');g.strokeStyle='#e7c384';g.lineWidth=3;g.beginPath();g.arc(900,486,36,0,7);g.stroke();g.fillStyle='#fff';g.font='900 14px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('BOMBA',900,478);g.font='900 18px system-ui';g.fillText('×'+bomba,900,498);
 if(uyariT>0){g.fillStyle='#000a';g.fillRect(200,110,560,54);g.fillStyle='#ffd36b';g.font='900 24px system-ui';g.fillText(uyari,480,138)}
 A.ust(boss?'AMİRAL GEMİSİ':'Hedefe %'+Math.min(100,Math.round(saat/sure*100)))}
VXO({id:'kartal',ad:'Gök Kartalı',nasil:'Uçağı parmağınla sürükle ya da yön tuşlarını kullan; ateş kendiliğinden. Sıkışınca BOMBA (kumandada OK). Her görevin sonunda amiral gemisi seni bekliyor.',kur:kur,tus:tus,dokun:dokun,ilerle:ilerle,ciz:ciz});
})();
