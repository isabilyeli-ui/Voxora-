(function(){'use strict';
var A=VXO.api,Z=440,PX=230,G=2100,m,parc,yazilar,sars,arka,orta,zaman=0;
var YON={sol:'◀',ust:'▲',sag:'▶',alt:'▼'},YK=['sol','ust','sag','alt'];
var TEMA=[['Giriş Salonu','#14092b','#3a1a3f','#7a3a2a','#6d4a35','#3b2233','#4f2f3f'],['Yeşil Mahzen','#03150f','#0c3a2a','#4a6a2a','#3f5a3a','#163324','#24503a'],['Buz Odaları','#061330','#1c4a7a','#7ab4d8','#5a7ea0','#1d3a5f','#35608c'],['Lav Yolu','#1a0303','#5a120a','#d9601c','#5a3028','#3a1410','#5a2018'],['Altın Hazine','#1a1203','#4a3408','#b8861c','#8a6a2a','#4a3610','#6a5018']],tema=TEMA[0],salon=1;
function R(a,b){return a+Math.random()*(b-a)}
function kur(s){var v=Math.min(330+(s-1)*55,560),uz=6800+Math.min(s,8)*1300,x=900,i;
 m={s:s,v:v,uz:uz,d:0,y:Z,vy:0,zip:0,kay:0,atil:0,dolum:0,kalp:3,dok:0,kaya:-45,tas:0,engel:[],tas_l:[],asama:'kos',kom:0};
 var tur=['cukur','diken','kiris'];if(s>1)tur.push('ates','yarasa');if(s>2)tur.push('ates','cukur');var onceki='';
 while(x<uz-500){var t;do{t=tur[Math.floor(Math.random()*tur.length)]}while(t===onceki&&Math.random()<.7);onceki=t;var w;
  if(t==='cukur')w=R(100,Math.min(150+s*18,230));else if(t==='diken')w=R(46,Math.min(70+s*14,130));else if(t==='kiris')w=R(80,150);else if(t==='ates')w=34;else w=46;
  m.engel.push({t:t,x:x,w:w,f:Math.random()*6});
  var n=t==='cukur'?5:3;for(i=0;i<n;i++){var u=i/(n-1);m.tas_l.push({x:x-40+u*(w+80),y:t==='kiris'?Z-20:t==='yarasa'?Z-24:Z-95-Math.sin(u*Math.PI)*70})}
  var bos=v*R(1.0,1.5)-Math.min(s*14,90);var bas=x+w;x=bas+Math.max(bos,v*.78);
  if(x-bas>v*1.05)for(i=0;i<3;i++)m.tas_l.push({x:bas+(x-bas)*.35+i*46,y:Z-34})}
 parc=[];yazilar=[];sars=0;tema=TEMA[(s-1)%5];salon=s;arka=null;yazilar.push({t:tema[0],c:'#ffe9a8',o:2.2})}
function toz(x,y,n,c,h){for(var i=0;i<n;i++)parc.push({x:x,y:y,vx:R(-h,h),vy:R(-h,h*.3),o:R(.3,.8),c:c,r:R(2,5)})}
function yazi(t,c){yazilar.push({t:t,c:c,o:1.1})}
function zipla(){if(m.zip>=2)return;m.vy=m.zip?-640:-760;m.zip++;m.kay=0;A.bip(m.zip>1?620:440,.09,'triangle',.12);toz(m.d+PX,m.y,8,'#d9c7a3',120)}
function vurul(cukurSonu){if(m.dok>0&&!cukurSonu)return;m.kalp--;m.dok=1.4;sars=.45;m.kom=0;A.bip(110,.35,'sawtooth',.2);toz(m.d+PX,m.y-40,18,'#ff6f7d',260);if(m.kalp<=0)A.kaybet('Tapınak sizi yuttu.')}
function tus(k){if(m.asama==='kos'){if(k==='ust'||k==='ok')zipla();if(k==='alt'){if(m.y<Z)m.vy=900;m.kay=.65;A.bip(200,.1,'sawtooth',.06)}
   if(k==='sag'&&m.dolum<=0){m.atil=.4;m.dolum=2.2;A.bip(900,.15,'square',.08);sars=.12}}
 else if(m.asama==='gir'&&YON[k]){var c=m.sifre[m.sira];m.bas=k;m.basT=.25;
   if(k===c){A.bip(500+YK.indexOf(k)*150,.14);m.sira++;if(m.sira>=m.sifre.length){m.asama='ac';m.ac=0;sars=.8;A.bip(80,1.1,'sawtooth',.2)}}
   else{m.kalp--;sars=.4;A.bip(110,.35,'sawtooth',.2);if(m.kalp<=0)A.kaybet('Kapı açılmadı.');else{yazi('Yanlış! Tekrar izleyin','#ff6f7d');m.asama='goster';m.g=-.8}}}}
function kapi(){m.asama='goster';m.g=-.9;m.sira=0;m.sifre=[];for(var i=0;i<Math.min(3+m.s,9);i++)m.sifre.push(YK[Math.floor(Math.random()*4)]);A.bip(330,.3)}
function ilerle(dt,u){zaman+=dt;sars=Math.max(0,sars-dt);m.basT-=dt;
 parc.forEach(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=700*dt;p.o-=dt});parc=parc.filter(function(p){return p.o>0});
 yazilar.forEach(function(y){y.o-=dt});yazilar=yazilar.filter(function(y){return y.o>0});
 if(m.asama==='goster'){var once=Math.floor(m.g/.65);m.g+=dt;var simdi=Math.floor(m.g/.65);if(m.g>0&&simdi!==once&&simdi<m.sifre.length)A.bip(500+YK.indexOf(m.sifre[simdi])*150,.2);if(m.g>m.sifre.length*.65){m.asama='gir';m.sira=0}return}
 if(m.asama==='ac'){m.ac+=dt;if(Math.random()<.5)toz(m.uz+R(-60,60),R(200,440),2,'#c9a45c',90);if(m.ac>1.5){A.puan(m.kalp*200);A.kazan('Kapı açıldı! Sıradaki salon daha tehlikeli.')}return}
 if(m.asama!=='kos')return;
 m.atil-=dt;m.dolum-=dt;m.dok-=dt;m.kay-=dt;
 var v=m.v*(m.atil>0?1.7:1);m.d+=v*dt;m.kaya+=(-45+(3-m.kalp)*48-m.kaya)*dt*1.2;
 var x=m.d+PX,alt=false,kirisAlt=false;
 m.engel.forEach(function(e){if(e.t==='cukur'&&x>e.x+12&&x<e.x+e.w-12)alt=true;if(e.t==='kiris'&&x+18>e.x&&x-18<e.x+e.w)kirisAlt=true;if(e.t==='yarasa'&&e.x-x<600)e.x-=110*dt});
 if(kirisAlt&&m.y>Z-20&&m.kay>0)m.kay=Math.max(m.kay,.05);
 m.vy+=G*dt;m.y+=m.vy*dt;
 if(m.y>=Z&&!alt){if(m.vy>600)toz(x,Z,6,'#d9c7a3',100);m.y=Z;m.vy=0;m.zip=0}
 else if(m.y>Z&&alt&&m.atil>0&&m.y<Z+30){m.y=Z;m.vy=0;m.zip=1}
 if(m.y>Z+130){var c=m.engel.filter(function(e){return e.t==='cukur'&&e.x<x&&e.x+e.w>x-60})[0];m.d=(c?c.x+c.w:x)-PX+30;m.y=Z-90;m.vy=0;m.zip=1;vurul(true);x=m.d+PX}
 var boy=(m.kay>0&&m.y>=Z-4)?36:80,ust=m.y-boy;
 m.engel.forEach(function(e){if(m.atil>0&&(e.t==='yarasa'||e.t==='ates'))return;if(x+16<e.x||x-16>e.x+e.w)return;
  if(e.t==='diken'&&m.y>Z-22)vurul();
  if(e.t==='kiris'&&ust<Z-48)vurul();
  if(e.t==='ates'&&Math.sin(zaman*3.2+e.f)>0&&m.y>Z-105)vurul();
  if(e.t==='yarasa'&&m.y>Z-118&&ust<Z-58)vurul()});
 m.tas_l.forEach(function(t){if(!t.a&&Math.abs(t.x-x)<28&&t.y>ust-20&&t.y<m.y+14){t.a=1;m.tas++;m.kom++;A.puan(10*m.s+Math.min(m.kom,30));A.bip(880+Math.min(m.kom,20)*40,.06,'sine',.07);toz(t.x,t.y,6,'#7df3ff',140);if(m.kom%15===0)yazi(m.kom+' taş üst üste!','#7df3ff')}});
 if(Math.random()<.6)parc.push({x:m.d+m.kaya+R(20,80),y:Z-R(0,14),vx:R(-60,120),vy:R(-160,-20),o:.5,c:'#8d7458',r:R(2,6)});
 if(x>=m.uz){m.y=Z;m.kay=0;m.atil=0;kapi()}}
/* cizim */
function tuval(f){var c=document.createElement('canvas');c.width=960;c.height=540;f(c.getContext('2d'));return c}
function hazirla(){
 arka=tuval(function(g){var r=g.createLinearGradient(0,0,0,540);r.addColorStop(0,tema[1]);r.addColorStop(.6,tema[2]);r.addColorStop(1,tema[3]);g.fillStyle=r;g.fillRect(0,0,960,540);
  for(var i=0;i<4;i++){var x=i*240+120;g.fillStyle='#ffb45a22';g.beginPath();g.moveTo(x-30,0);g.lineTo(x+30,0);g.lineTo(x+110,440);g.lineTo(x-20,440);g.fill()}
  g.fillStyle='#24102f';for(i=0;i<5;i++){x=i*192;g.beginPath();g.moveTo(x,440);g.lineTo(x+20,300);g.lineTo(x+60,300);g.lineTo(x+60,250);g.lineTo(x+130,250);g.lineTo(x+130,300);g.lineTo(x+172,300);g.lineTo(x+192,440);g.fill()}});
 orta=tuval(function(g){for(var i=0;i<3;i++){var x=i*320+60;g.fillStyle=tema[5];g.fillRect(x,40,70,400);g.fillStyle=tema[6];g.fillRect(x+8,40,18,400);
   g.fillStyle='#5d3b45';g.fillRect(x-16,40,102,30);g.fillRect(x-12,410,94,30);g.fillStyle='#e7c38466';for(var j=0;j<5;j++){g.fillRect(x+30,100+j*62,12,12);g.fillRect(x+22,122+j*62,28,6)}
   var y=190,k=x+200;g.fillStyle='#2e1a2e';g.beginPath();g.arc(k,y,46,0,7);g.fill();g.fillRect(k-52,y+30,104,220);g.fillStyle='#ffcf6b';g.fillRect(k-22,y-8,12,7);g.fillRect(k+10,y-8,12,7)}})}
function kayan(g,c,h){var o=-((m.d*h)%960);g.drawImage(c,o,0);g.drawImage(c,o+960,0)}
function daire(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function isik(g,x,y,r,renk){var a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,'rgba('+renk+',.55)');a.addColorStop(1,'rgba('+renk+',0)');g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r)}
function ok_(g,x,y,k,parlak){g.fillStyle=parlak?'#ffe9a8':'#ffffff1c';g.beginPath();g.arc(x,y,38,0,7);g.fill();g.fillStyle=parlak?'#3a1a05':'#ffffffaa';g.font='900 40px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(YON[k],x,y+2)}
function kahraman(g){var x=PX,y=m.y,kos=zaman*16,kayiyor=m.kay>0&&m.y>=Z-4;if(m.dok>0&&Math.floor(zaman*14)%2)return;
 if(m.atil>0){g.fillStyle='#7df3ff55';for(var i=1;i<5;i++)g.fillRect(x-30-i*34,y-62+i*7,60,7)}
 g.save();g.translate(x,y);if(kayiyor)g.rotate(-1.25);else if(m.zip>1)g.translate(0,-40),g.rotate(zaman*14),g.translate(0,40);
 g.lineCap='round';var b=m.y<Z?.9:Math.sin(kos);
 g.strokeStyle='#2b3f66';g.lineWidth=11;g.beginPath();g.moveTo(0,-32);g.lineTo(b*18,-2);g.moveTo(0,-32);g.lineTo(-b*18,m.y<Z?-14:-2);g.stroke();
 g.fillStyle='#d9642c';g.fillRect(-13,-62,26,34);g.fillStyle='#7a4a24';g.fillRect(-22,-60,11,24);
 g.strokeStyle='#e8b58a';g.lineWidth=8;g.beginPath();g.moveTo(0,-55);g.lineTo(-b*20,-36);g.moveTo(0,-55);g.lineTo(b*22,-40);g.stroke();
 daire(g,3,-74,13,'#e8b58a');daire(g,9,-76,2.4,'#1a1020');g.fillStyle='#8a5a2b';g.fillRect(-18,-88,42,7);g.fillRect(-9,-101,24,15);
 g.strokeStyle='#e8404f';g.lineWidth=6;g.beginPath();g.moveTo(-6,-60);g.quadraticCurveTo(-28,-62+Math.sin(kos)*7,-46,-54+Math.cos(kos)*9);g.stroke();g.restore()}
function ciz(g){if(!arka)hazirla();g.save();if(sars>0)g.translate(R(-9,9)*sars*2,R(-9,9)*sars*2);
 kayan(g,arka,.12);kayan(g,orta,.45);
 var d=m.d,i;for(i=0;i<3;i++){var tx=((i*380+200-d*.45)%1140+1140)%1140-90;isik(g,tx,150,95,'255,160,60');g.fillStyle='#ffb13d';g.beginPath();g.moveTo(tx-9,162);g.quadraticCurveTo(tx+Math.sin(zaman*11+i)*9,112,tx+9,162);g.fill();g.fillStyle='#5a3a20';g.fillRect(tx-7,162,14,26)}
 g.fillStyle=tema[4];g.fillRect(0,Z,960,100);g.fillStyle='#e7c384';g.fillRect(0,Z,960,5);g.fillStyle='#4a3024';for(i=-(d%80);i<960;i+=80){g.fillRect(i,Z+5,4,40);g.fillRect(i+40,Z+48,4,52)}g.fillRect(0,Z+45,960,3);
 m.engel.forEach(function(e){var x=e.x-d;if(x>1000||x+e.w<-60)return;
  if(e.t==='cukur'){var r=g.createLinearGradient(0,Z,0,540);r.addColorStop(0,'#1a0710');r.addColorStop(1,'#d9481c');g.fillStyle=r;g.fillRect(x,Z,e.w,100);isik(g,x+e.w/2,540,e.w*.7,'255,110,30')}
  if(e.t==='diken'){g.fillStyle='#dfe6ee';for(var k=0;k<e.w;k+=18){g.beginPath();g.moveTo(x+k,Z);g.lineTo(x+k+9,Z-28);g.lineTo(x+k+18,Z);g.fill()}}
  if(e.t==='kiris'){g.fillStyle='#8a6a55';g.fillRect(x,0,e.w,Z-48);g.fillStyle='#5d4337';for(var j=30;j<Z-70;j+=56)g.fillRect(x,j,e.w,5);g.fillStyle='#ffcf6b';g.fillRect(x,Z-60,e.w,12);g.fillStyle='#3a2018';for(k=6;k<e.w-10;k+=28){g.fillRect(x+k,Z-58,14,8)}}
  if(e.t==='ates'){var on=Math.sin(zaman*3.2+e.f);g.fillStyle='#3a2a30';g.fillRect(x-6,Z-8,e.w+12,10);if(on>0){isik(g,x+17,Z-50,80,'255,130,40');for(k=0;k<3;k++){g.fillStyle=['#ff5a1f','#ffa32b','#ffe27a'][k];var h=(100-k*28)*Math.min(1,on*3);g.beginPath();g.moveTo(x+k*5,Z-6);g.quadraticCurveTo(x+17+Math.sin(zaman*22+k*2)*13,Z-h*1.5,x+34-k*5,Z-6);g.fill()}}else if(on>-.45){daire(g,x+17,Z-10,5+Math.random()*4,'#ffb13d')}}
  if(e.t==='yarasa'){var bx=x+23,by=Z-88+Math.sin(zaman*5+e.f)*6,kn=Math.sin(zaman*18)*16;g.fillStyle='#1c0f2b';g.beginPath();g.moveTo(bx,by);g.lineTo(bx-40,by-14-kn);g.lineTo(bx-24,by+8);g.lineTo(bx,by+10);g.lineTo(bx+24,by+8);g.lineTo(bx+40,by-14-kn);g.fill();daire(g,bx,by,13,'#3a2150');daire(g,bx-5,by-2,3,'#ff4d6d');daire(g,bx+5,by-2,3,'#ff4d6d')}});
 /* kapi */
 var kx=m.uz-d+60;if(kx<1100){g.fillStyle='#3a2733';g.fillRect(kx-40,120,240,320);g.fillStyle='#ffd98a';g.fillRect(kx,170,160,270);var ac=m.asama==='ac'?Math.min(1,m.ac/1.3):0;g.fillStyle='#8a6a55';g.fillRect(kx,170-ac*262,160,270);g.strokeStyle='#e7c384';g.lineWidth=5;g.strokeRect(kx+18,190-ac*262,124,230);daire(g,kx+80,290-ac*262,30,'#e7c384');daire(g,kx+80,290-ac*262,13,'#7df3ff')}
 m.tas_l.forEach(function(t){var x=t.x-d;if(t.a||x>980||x<-20)return;var s=Math.abs(Math.cos(zaman*4+t.x))*7+3,y=t.y+Math.sin(zaman*5+t.x*.02)*3;g.fillStyle='#35d6ee';g.beginPath();g.moveTo(x,y-12);g.lineTo(x+s,y);g.lineTo(x,y+12);g.lineTo(x-s,y);g.fill();g.fillStyle='#e8fdff';g.fillRect(x-2,y-6,3,6)});
 /* dev kaya */
 var kyx=m.kaya,ky=Z-112;g.save();g.translate(kyx,ky);g.rotate(d/112);daire(g,0,0,112,'#6b5646');daire(g,0,0,98,'#7d6653');g.strokeStyle='#4a3a2f';g.lineWidth=7;g.beginPath();g.moveTo(-80,-30);g.lineTo(-20,-10);g.lineTo(0,50);g.lineTo(60,70);g.moveTo(-20,-10);g.lineTo(40,-60);g.stroke();daire(g,30,20,16,'#5a473a');daire(g,-50,40,11,'#5a473a');g.restore();
 kahraman(g);
 parc.forEach(function(p){g.globalAlpha=Math.min(1,p.o*2);daire(g,p.x-d,p.y,p.r,p.c)});g.globalAlpha=1;
 g.restore();
 var kenar=g.createRadialGradient(480,270,250,480,270,620);kenar.addColorStop(0,'rgba(0,0,0,0)');kenar.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=kenar;g.fillRect(0,0,960,540);
 g.textAlign='center';g.textBaseline='middle';
 if(m.asama==='goster'||m.asama==='gir'){g.fillStyle='#0a0614d0';g.fillRect(120,120,720,250);g.fillStyle='#e7c384';g.font='900 32px Georgia,serif';g.fillText(m.asama==='goster'?'Şifreyi aklınızda tutun':'Şimdi sıra sizde',480,165);
  if(m.asama==='goster'){var n=Math.floor(m.g/.65);if(m.g>0&&n<m.sifre.length&&(m.g%.65)<.5)ok_(g,480,262,m.sifre[n],true);g.fillStyle='#b9c2d8';g.font='700 18px system-ui';if(n>=0)g.fillText(Math.min(n+1,m.sifre.length)+' / '+m.sifre.length,480,335)}
  else{YK.forEach(function(k,j){ok_(g,330+j*100,252,k,m.basT>0&&m.bas===k)});for(i=0;i<m.sifre.length;i++)daire(g,480-(m.sifre.length-1)*13+i*26,332,8,i<m.sira?'#5ee0a0':'#ffffff30')}}
 yazilar.forEach(function(y,j){g.globalAlpha=Math.min(1,y.o*2);g.fillStyle=y.c;g.font='900 34px Georgia,serif';g.fillText(y.t,480,95+j*40)});g.globalAlpha=1;
 A.ust('♥'.repeat(Math.max(0,m.kalp))+'   💎 '+m.tas);
 g.fillStyle='#ffffff22';g.fillRect(330,520,300,8);g.fillStyle='#e7c384';g.fillRect(330,520,300*Math.min(1,(m.d+PX)/m.uz),8);
 g.fillStyle=m.dolum<=0?'#7df3ff':'#ffffff40';g.font='800 16px system-ui';g.textAlign='right';g.fillText('▶ Atılma'+(m.dolum<=0?' hazır':''),938,522)}
VXO({id:'tapinak',ad:'Kayıp Tapınak',nasil:'OK veya yukarı: zıpla (iki kez basınca çift zıplar). Aşağı: kay. Sağ: atıl. Dev kayadan kaçın, taşları toplayın, sondaki kapının şifresini çözün.',kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
