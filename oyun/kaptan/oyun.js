(function(){'use strict';
var A=VXO.api,m,zaman=0,yildiz=[];
var DUNYA=[['Mavi Nebula','#050a24','#12306a','#4db8ff'],['Mor Kuşak','#12052a','#431a70','#c58bff'],['Kızıl Gezegen','#1c0505','#6a1c12','#ff8a4d'],['Zümrüt Halkalar','#02150f','#0f4a38','#5ee0a0'],['Kara Güneş','#08060c','#2a2130','#ffd34d']];
function R(a,b){return a+Math.random()*(b-a)}
for(var i=0;i<90;i++)yildiz.push({x:R(0,960),y:R(0,540),h:R(.15,1)});
window.VXO_hemen=true;
function kur(s){m={s:s,d:DUNYA[(s-1)%5],x:130,y:270,can:4,dok:1.5,silah:1,kalkan:0,bomba:2,ates:0,dalga:0,dalgaN:Math.min(5+s,11),sonra:1.2,dus:[],mermi:[],kotu:[],guc:[],parc:[],boss:null,sars:0,isik:0,mesaj:'',mt:0};m.mesaj=m.d[0];m.mt=2.4}
function patla(x,y,n,c){for(var i=0;i<n;i++){var a=R(0,6.28),h=R(40,320);m.parc.push({x:x,y:y,vx:Math.cos(a)*h,vy:Math.sin(a)*h,o:R(.3,.8),c:i%3?c:'#fff',r:R(2,5)})}}
function dalga(){var s=m.s,tip=Math.floor(Math.random()*Math.min(3,1+s)),n=Math.min(4+Math.floor(s/2),8),y=R(100,440),i;m.dalga++;
 for(i=0;i<n;i++){if(tip===0)m.dus.push({t:0,x:990+i*62,y:y,y0:y,f:i*.5,can:1,r:18,h:190+s*12});
  else if(tip===1)m.dus.push({t:1,x:990+(i%2)*80,y:70+i*(420/n),can:2,r:20,h:130+s*10,at:R(1,2.5)});
  else m.dus.push({t:2,x:990+i*150,y:R(80,480),can:3+Math.floor(s/3),r:30,h:110+s*8,don:R(0,6)})}
 m.sonra=Math.max(1.7,3.4-s*.15)}
function patron(){var can=70+m.s*35;m.boss={x:1100,y:270,can:can,top:can,at:1.5,f:0,dal:0};m.mesaj='DEV GEMİ GELİYOR!';m.mt=2;A.bip(90,1,'sawtooth',.2)}
function mermiAt(x,y,a,h){m.kotu.push({x:x,y:y,vx:Math.cos(a)*h,vy:Math.sin(a)*h})}
function vur(){if(m.dok>0)return;m.sars=.4;m.dok=1.6;if(m.kalkan){m.kalkan=0;A.bip(300,.2,'square');return}m.can--;m.silah=Math.max(1,m.silah-1);patla(m.x,m.y,26,'#ff6f7d');A.bip(100,.4,'sawtooth',.2);if(m.can<=0)A.kaybet('Geminiz parçalandı.')}
function yokEt(e){A.puan(e.t*15+20);patla(e.x,e.y,20,m.d[3]);A.bip(160+R(0,60),.12,'square',.08);if(Math.random()<.13)m.guc.push({x:e.x,y:e.y,t:['silah','silah','kalkan','can','bomba'][Math.floor(Math.random()*5)]})}
function bombala(){if(m.bomba<=0)return;m.bomba--;m.isik=.5;m.sars=.6;m.kotu=[];m.dus.forEach(function(e){e.can-=6;if(e.can<=0)yokEt(e)});m.dus=m.dus.filter(function(e){return e.can>0});if(m.boss)m.boss.can-=25;A.bip(60,.8,'sawtooth',.25)}
function tus(k){if(k==='ok')bombala()}
function ilerle(dt){zaman+=dt;var t=VXO.api.tut,h=430;
 if(t.sol)m.x-=h*dt;if(t.sag)m.x+=h*dt;if(t.ust)m.y-=h*dt;if(t.alt)m.y+=h*dt;m.x=Math.max(40,Math.min(560,m.x));m.y=Math.max(70,Math.min(505,m.y));
 yildiz.forEach(function(y){y.x-=y.h*260*dt;if(y.x<0){y.x=960;y.y=R(0,540)}});
 m.dok-=dt;m.sars-=dt;m.isik-=dt;m.mt-=dt;m.ates-=dt;
 if(m.ates<=0){m.ates=.17;var sl=m.silah;(sl===1?[0]:sl===2?[-8,8]:[-12,0,12]).forEach(function(d,i){m.mermi.push({x:m.x+34,y:m.y+d,vy:sl>2?(i-1)*90:0})})}
 if(!m.boss&&!m.bitti){m.sonra-=dt;if(m.sonra<=0){if(m.dalga<m.dalgaN)dalga();else if(!m.dus.length)patron()}}
 m.mermi.forEach(function(b){b.x+=900*dt;b.y+=b.vy*dt});
 m.dus.forEach(function(e){e.x-=e.h*dt;if(e.t===0){e.f+=dt*3;e.y=e.y0+Math.sin(e.f)*60}if(e.t===1){e.at-=dt;if(e.at<=0&&e.x<930&&e.x>m.x+120){e.at=Math.max(1.3,3-m.s*.15);mermiAt(e.x-20,e.y,Math.atan2(m.y-e.y,m.x-e.x),230+m.s*14)}}if(e.t===2)e.don+=dt*2});
 var B=m.boss;if(B){B.f+=dt;B.x+=((760)-B.x)*dt*1.2;B.y=270+Math.sin(B.f*(.9+m.s*.05))*170;B.at-=dt;
  if(B.at<=0&&B.x<900){B.dal++;var tur=B.dal%3,i,hiz=200+m.s*14;if(tur===0)for(i=0;i<9+Math.min(m.s,8);i++)mermiAt(B.x-60,B.y,Math.PI+(i-(8+Math.min(m.s,8))/2)*.17,hiz);else if(tur===1){var a=Math.atan2(m.y-B.y,m.x-B.x);[-.14,0,.14].forEach(function(d){mermiAt(B.x-60,B.y,a+d,hiz*1.5)})}else for(i=0;i<14;i++)mermiAt(B.x,B.y,i*.449+B.f,hiz*.8);B.at=Math.max(.85,1.7-m.s*.08);A.bip(240,.08,'square',.05)}}
 m.mermi.forEach(function(b){m.dus.forEach(function(e){if(!b.g&&e.can>0&&Math.abs(b.x-e.x)<e.r+6&&Math.abs(b.y-e.y)<e.r+4){b.g=1;e.can--;if(e.can<=0)yokEt(e);else patla(b.x,b.y,3,'#fff')}});
  if(B&&!b.g&&Math.hypot(b.x-B.x,b.y-B.y)<72){b.g=1;B.can--;if(Math.random()<.3)patla(b.x,b.y,3,m.d[3])}});
 if(B&&B.can<=0){for(var k=0;k<5;k++)patla(B.x+R(-60,60),B.y+R(-60,60),40,['#ffd34d','#ff6f7d',m.d[3]][k%3]);m.boss=null;m.sars=1;m.kotu=[];A.puan(500*m.s);A.bip(60,1.2,'sawtooth',.25);m.bitti=1.6}
 if(m.bitti){m.bitti-=dt;if(m.bitti<=0){m.bitti=0;A.kazan(m.d[0]+' yayını kurtarıldı!')}}
 m.dus.forEach(function(e){if(e.can>0&&Math.hypot(e.x-m.x,e.y-m.y)<e.r+17){e.can=0;yokEt(e);vur()}});
 if(B&&Math.hypot(B.x-m.x,B.y-m.y)<85)vur();
 m.kotu.forEach(function(b){b.x+=b.vx*dt;b.y+=b.vy*dt;if(Math.hypot(b.x-m.x,b.y-m.y)<15){b.g=1;vur()}});
 m.guc.forEach(function(p){p.x-=120*dt;var dx=m.x-p.x,dy=m.y-p.y,u=Math.hypot(dx,dy);if(u<130){p.x+=dx/u*300*dt;p.y+=dy/u*300*dt}if(u<30){p.g=1;if(p.t==='silah')m.silah=Math.min(3,m.silah+1);if(p.t==='kalkan')m.kalkan=1;if(p.t==='can')m.can=Math.min(5,m.can+1);if(p.t==='bomba')m.bomba=Math.min(5,m.bomba+1);m.mesaj={silah:'Silah güçlendi!',kalkan:'Kalkan!',can:'+1 can',bomba:'+1 bomba'}[p.t];m.mt=1;A.bip(1000,.2)}});
 m.parc.forEach(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;p.o-=dt});
 m.mermi=m.mermi.filter(function(b){return !b.g&&b.x<980});m.kotu=m.kotu.filter(function(b){return !b.g&&b.x>-20&&b.x<990&&b.y>-20&&b.y<560});m.dus=m.dus.filter(function(e){return e.can>0&&e.x>-50});m.guc=m.guc.filter(function(p){return !p.g&&p.x>-30});m.parc=m.parc.filter(function(p){return p.o>0})}
function daire(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function cok(g,n,c){g.fillStyle=c;g.beginPath();g.moveTo(n[0],n[1]);for(var i=2;i<n.length;i+=2)g.lineTo(n[i],n[i+1]);g.closePath();g.fill()}
function ciz(g){g.textBaseline='middle';g.save();if(m.sars>0)g.translate(R(-10,10)*m.sars,R(-10,10)*m.sars);
 var r=g.createLinearGradient(0,0,960,540);r.addColorStop(0,m.d[1]);r.addColorStop(1,m.d[2]);g.fillStyle=r;g.fillRect(-10,-10,980,560);
 var px=((-zaman*18)%1400+1400)%1400-220;daire(g,px,400,150,m.d[2]);daire(g,px-35,370,110,'#ffffff10');g.strokeStyle='#ffffff30';g.lineWidth=10;g.beginPath();g.ellipse(px,400,235,38,-.25,0,7);g.stroke();
 yildiz.forEach(function(y){g.fillStyle='rgba(255,255,255,'+y.h+')';g.fillRect(y.x,y.y,y.h*7,y.h*1.6)});
 m.mermi.forEach(function(b){g.fillStyle='#7df3ff55';g.fillRect(b.x-22,b.y-3,30,6);g.fillStyle='#e8fdff';g.fillRect(b.x-6,b.y-2,14,4)});
 m.dus.forEach(function(e){var x=e.x,y=e.y;if(e.t===0){cok(g,[x-22,y,x+10,y-18,x+4,y,x+10,y+18],'#ff5d8f');daire(g,x-4,y,6,'#ffe27a')}else if(e.t===1){g.fillStyle='#8fe36a';g.beginPath();g.ellipse(x,y,26,11,0,0,7);g.fill();daire(g,x,y-6,11,'#d8ffc8');for(var i=-1;i<2;i++)daire(g,x+i*15,y+4,3,(Math.floor(zaman*8)+i)%2?'#fff':'#ff5d5d')}else{g.save();g.translate(x,y);g.rotate(e.don);cok(g,[-30,-8,-12,-30,18,-24,32,0,20,26,-14,30],'#8a7a70');daire(g,6,6,8,'#66584f');daire(g,-12,-8,5,'#66584f');g.restore()}});
 var B=m.boss;if(B){var x=B.x,y=B.y;var a=g.createRadialGradient(x,y,20,x,y,150);a.addColorStop(0,'#ff5d8f66');a.addColorStop(1,'#ff5d8f00');g.fillStyle=a;g.fillRect(x-150,y-150,300,300);
  cok(g,[x-90,y,x-20,y-40,x+30,y-95,x+55,y-40,x+90,y-25,x+90,y+25,x+55,y+40,x+30,y+95,x-20,y+40],'#5a3a78');cok(g,[x-70,y,x-10,y-28,x+60,y-18,x+60,y+18,x-10,y+28],'#8a5ab0');daire(g,x-12,y,24,'#ffe27a');daire(g,x-16,y,11+Math.sin(zaman*9)*3,'#d8383a');daire(g,x+40,y-52,9,'#7df3ff');daire(g,x+40,y+52,9,'#7df3ff');
  g.fillStyle='#ffffff30';g.fillRect(280,54,400,12);g.fillStyle='#ff5d6c';g.fillRect(280,54,400*Math.max(0,B.can/B.top),12)}
 m.kotu.forEach(function(b){daire(g,b.x,b.y,9,'#ff3d6e88');daire(g,b.x,b.y,5,'#ffe9a8')});
 m.guc.forEach(function(p){daire(g,p.x,p.y,17+Math.sin(zaman*8)*2,{silah:'#ffa64d',kalkan:'#4db8ff',can:'#ff6f7d',bomba:'#b388ff'}[p.t]);g.fillStyle='#fff';g.font='900 17px system-ui';g.textAlign='center';g.fillText({silah:'⇶',kalkan:'◎',can:'♥',bomba:'✹'}[p.t],p.x,p.y+1)});
 if(m.can>0&&(m.dok<=0||Math.floor(zaman*14)%2)){x=m.x;y=m.y;cok(g,[x-26,y-7,x-58-Math.random()*22,y,x-26,y+7],'#ffa32b');cok(g,[x-26,y-6,x-42,y,x-26,y+6],'#fff3c0');
  cok(g,[x-8,y-8,x-30,y-30,x-6,y-28,x+14,y-6],'#4a6ad8');cok(g,[x-8,y+8,x-30,y+30,x-6,y+28,x+14,y+6],'#4a6ad8');cok(g,[x+38,y,x+8,y-14,x-28,y-11,x-28,y+11,x+8,y+14],'#dfe8ff');daire(g,x+8,y-2,7,'#35d6ee');
  if(m.kalkan){g.strokeStyle='#7df3ffcc';g.lineWidth=4;g.beginPath();g.arc(x,y,44+Math.sin(zaman*7)*2,0,7);g.stroke()}}
 m.parc.forEach(function(p){g.globalAlpha=Math.min(1,p.o*2);daire(g,p.x,p.y,p.r,p.c)});g.globalAlpha=1;g.restore();
 if(m.isik>0){g.fillStyle='rgba(255,255,255,'+Math.min(.8,m.isik*1.6)+')';g.fillRect(0,0,960,540)}
 if(m.mt>0){g.globalAlpha=Math.min(1,m.mt);g.fillStyle=m.d[3];g.font='900 40px Georgia';g.textAlign='center';g.fillText(m.mesaj,480,130);g.globalAlpha=1}
 A.ust('♥'.repeat(Math.max(0,m.can))+'  ✹'+m.bomba);g.fillStyle='#b9c2d8';g.font='700 14px system-ui';g.textAlign='right';g.fillText('Yön tuşları: uç · OK: bomba · ateş otomatik',944,524)}
VXO({id:'kaptan',ad:'Sinyal Kaptanı',nasil:'Susan yayınları kurtarın! Yön tuşlarıyla uçun, geminiz kendisi ateş eder. OK bomba atar. Her bölümün sonunda dev bir gemi bekliyor.',kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
