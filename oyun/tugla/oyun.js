(function(){'use strict';
var A=VXO.api,px,hx,pw,toplar,tuglalar,can,hiz,ek,genis,ates,seri,fon,saat=0,kay;
var RENK={1:'#38b6ff',2:'#b06cff',3:'#ff5d7a'};
/* 1 normal, 2-3 sert, C celik (kirilmaz), P patlayan */
var PLAN=[
 ['............','.1111111111.','.1111111111.','.1111111111.'],
 ['.....22.....','....2112....','...211112...','..21111112..','.2111111112.'],
 ['1111....1111','12P1....1P21','1111....1111','....2222....','....2PP2....'],
 ['222222222222','1.1.1.1.1.1.','.1.1.1.1.1.1','CCC......CCC','111111111111'],
 ['3....33....3','23..3PP3..32','123..33..321','1123....3211','11123..32111'],
 ['CP11111111PC','C2222222222C','C1111PP1111C','C2222222222C','............','..CC....CC..'],
 ['333333333333','2P22P22P22P2','222222222222','CC.CC..CC.CC','111111111111','111111111111']];
function zemin(){fon=document.createElement('canvas');fon.width=960;fon.height=540;var f=fon.getContext('2d');var r=f.createLinearGradient(0,0,0,540);r.addColorStop(0,'#1b1040');r.addColorStop(.6,'#0a0a22');r.addColorStop(1,'#05040c');f.fillStyle=r;f.fillRect(0,0,960,540);
 for(var i=0;i<130;i++){f.fillStyle='rgba(255,255,255,'+(Math.random()*.5)+')';f.fillRect(Math.random()*960,Math.random()*540,1.6,1.6)}
 f.strokeStyle='#7b5cff22';f.lineWidth=1;for(var x=-960;x<1920;x+=80){f.beginPath();f.moveTo(480+(x-480)*.12,400);f.lineTo(x,540);f.stroke()}for(var y=400;y<540;y+=(y-380)*.45){f.beginPath();f.moveTo(0,y);f.lineTo(960,y);f.stroke()}}
function yeniTop(){return{x:px,y:486,vx:0,vy:0,d:true,iz:[]}}
function kur(s){px=hx=480;pw=Math.max(96,168-s*8);can=3;hiz=Math.min(400+s*28,700);ek=[];genis=0;ates=0;seri=0;kay=s>=4?Math.min(20+(s-4)*8,60):0;tuglalar=[];
 var p=PLAN[(s-1)%PLAN.length],ust=Math.floor((s-1)/PLAN.length);
 p.forEach(function(sat,j){for(var i=0;i<12;i++){var k=sat[i];if(k==='.')continue;var h=k==='C'?99:k==='P'?1:Math.min(3,+k+ust);tuglalar.push({x:30+i*75,x0:30+i*75,y:70+j*31,h:h,c:k==='C',p:k==='P',j:j,v:0})}});
 toplar=[yeniTop()];if(!fon)zemin()}
function at(){toplar.forEach(function(t){if(!t.d)return;var a=-Math.PI/2+Math.sin(saat*2.2)*.75;t.vx=Math.cos(a)*hiz;t.vy=Math.sin(a)*hiz;t.d=false;A.bip(420,.06)})}
function tus(k){if(k==='sol')hx=Math.max(0,hx-120);if(k==='sag')hx=Math.min(960,hx+120);if(k==='ok'||k==='ust')at()}
function dokun(tip,x){hx=x;if(tip==='birak')at()}
function kir(b,guc){if(b.c&&!guc)return;b.h-=guc?99:1;if(b.h>0){A.bip(300,.05,'square',.05);return}
 var i=tuglalar.indexOf(b);if(i<0)return;tuglalar.splice(i,1);seri++;A.puan(10*A.seviye()*Math.min(5,1+Math.floor(seri/5)));A.bip(500+Math.min(seri,20)*40,.05,'triangle',.08);A.patla(b.x+36,b.y+13,b.p?'#ffb347':'#9fd4ff',b.p?34:10,b.p?360:200);
 if(b.p){A.salla(12);A.bip(110,.25,'sawtooth');tuglalar.filter(function(q){return Math.abs(q.x-b.x)<90&&Math.abs(q.y-b.y)<40}).forEach(function(q){kir(q,!q.c)})}
 else if(Math.random()<.14){var T=['genis','uc','ates','can','genis','uc'];ek.push({x:b.x+36,y:b.y+13,t:T[Math.floor(Math.random()*T.length)]})}}
function al(t){A.bip(900,.15,'triangle');if(t==='genis')genis=13;else if(t==='ates')ates=7;else if(t==='can')can=Math.min(5,can+1);else{var yeni=[];toplar.forEach(function(q){if(q.d||toplar.length+yeni.length>=6)return;[-.45,.45].forEach(function(d){var c=Math.cos(d),s=Math.sin(d);yeni.push({x:q.x,y:q.y,vx:q.vx*c-q.vy*s,vy:q.vx*s+q.vy*c,d:false,iz:[]})})});toplar=toplar.concat(yeni)}}
function ilerle(dt,u){saat+=dt;if(u.sol)hx-=dt*950;if(u.sag)hx+=dt*950;var w=genis>0?pw*1.5:pw;genis-=dt;ates-=dt;hx=Math.max(w/2,Math.min(960-w/2,hx));px+=(hx-px)*Math.min(1,dt*20);
 if(kay)tuglalar.forEach(function(b){if(b.j%2){b.x=b.x0+Math.sin(saat*kay/30+b.j)*24}});
 ek.forEach(function(e){e.y+=165*dt;if(!e.a&&e.y>486&&e.y<522&&Math.abs(e.x-px)<w/2+16){e.a=1;al(e.t)}});ek=ek.filter(function(e){return !e.a&&e.y<560});
 toplar.forEach(function(t){if(t.d){t.x=px;return}
  t.iz.push([t.x,t.y]);if(t.iz.length>9)t.iz.shift();t.x+=t.vx*dt;t.y+=t.vy*dt;
  if(t.x<9){t.x=9;t.vx=Math.abs(t.vx)}if(t.x>951){t.x=951;t.vx=-Math.abs(t.vx)}if(t.y<53){t.y=53;t.vy=Math.abs(t.vy)}
  if(t.vy>0&&t.y>487&&t.y<512&&Math.abs(t.x-px)<w/2+10){var f=Math.max(-1,Math.min(1,(t.x-px)/(w/2))),a=-Math.PI/2+f*1.05;t.vx=Math.cos(a)*hiz;t.vy=Math.sin(a)*hiz;t.y=487;seri=0;A.bip(330,.05)}
  for(var i=0;i<tuglalar.length;i++){var b=tuglalar[i],dx=t.x-(b.x+36),dy=t.y-(b.y+13);
   if(Math.abs(dx)<45&&Math.abs(dy)<22){if(ates>0&&!b.c){kir(b,true)}else{if(45-Math.abs(dx)<22-Math.abs(dy))t.vx=Math.abs(t.vx)*(dx<0?-1:1);else t.vy=Math.abs(t.vy)*(dy<0?-1:1);kir(b,false)}break}}
  if(Math.abs(t.vy)<hiz*.18){t.vy=(t.vy<0?-1:1)*hiz*.25}});
 toplar=toplar.filter(function(t){return t.y<556});
 if(!tuglalar.some(function(b){return !b.c}))return A.kazan('Duvarı yıktın!');
 if(!toplar.length){can--;seri=0;genis=ates=0;A.bip(140,.25,'sawtooth');A.salla(10);if(!can)A.kaybet('Top kalmadı.');else toplar=[yeniTop()]}}
function yuvar(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function ciz(g){g.drawImage(fon,0,0);
 tuglalar.forEach(function(b){var c=b.c?'#6c7488':b.p?'#ff8a1f':RENK[b.h];yuvar(g,b.x,b.y+3,72,26,7);g.fillStyle='#0008';g.fill();yuvar(g,b.x,b.y,72,26,7);g.fillStyle=c;g.fill();g.fillStyle='#ffffff40';g.fillRect(b.x+5,b.y+3,62,6);g.fillStyle='#00000030';g.fillRect(b.x+5,b.y+19,62,4);
  if(b.c){g.fillStyle='#c7cede';[10,62].forEach(function(x){g.fillRect(b.x+x-2,b.y+11,4,4)})}if(b.p){g.fillStyle='#fff';g.font='900 16px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('✸',b.x+36,b.y+14)}});
 var E={genis:['#35d39a','↔'],uc:['#38b6ff','×3'],ates:['#ff6b35','🔥'],can:['#ff5d7a','♥']};
 ek.forEach(function(e){yuvar(g,e.x-22,e.y-12,44,24,12);g.fillStyle=E[e.t][0];g.fill();g.fillStyle='#fff';g.font='900 15px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(E[e.t][1],e.x,e.y+1)});
 var w=genis>0?pw*1.5:pw;yuvar(g,px-w/2-4,495,w+8,22,11);g.fillStyle='#e7c38433';g.fill();yuvar(g,px-w/2,498,w,16,8);g.fillStyle='#e7c384';g.fill();g.fillStyle='#fff8';g.fillRect(px-w/2+8,500,w-16,4);
 toplar.forEach(function(t){t.iz.forEach(function(q,i){g.globalAlpha=i/22;g.fillStyle=ates>0?'#ff7a1f':'#9fd4ff';g.beginPath();g.arc(q[0],q[1],3+i*.6,0,7);g.fill()});g.globalAlpha=1;g.fillStyle=ates>0?'#ffb347':'#fff';g.beginPath();g.arc(t.x,t.y,9,0,7);g.fill()});
 if(toplar.some(function(t){return t.d})){var a=-Math.PI/2+Math.sin(saat*2.2)*.75;g.fillStyle='#ffffff99';for(var i=1;i<8;i++){g.beginPath();g.arc(px+Math.cos(a)*i*26,486+Math.sin(a)*i*26,3,0,7);g.fill()}
  g.fillStyle='#c9d1ea';g.font='700 17px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('Ok istediğin yöne gelince: dokunup bırak ya da OK',480,370)}
 if(seri>=5){g.fillStyle='#ffd36b';g.font='900 22px system-ui';g.textAlign='right';g.textBaseline='middle';g.fillText('SERİ ×'+Math.min(5,1+Math.floor(seri/5)),940,530)}
 A.ust('Top '+can)}
VXO({id:'tugla',ad:'Tuğla Kır',nasil:'Raketi parmağınla ya da yön tuşlarıyla oynat. Patlayan tuğlalar çevresini yıkar, çelik tuğla kırılmaz. Düşen güçleri yakala.',kur:kur,tus:tus,dokun:dokun,ilerle:ilerle,ciz:ciz});
})();
