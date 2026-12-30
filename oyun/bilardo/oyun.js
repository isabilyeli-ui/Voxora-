(function(){'use strict';
var A=VXO.api,X=90,Y=80,En=780,Bo=390,R=13,toplar,delik,hak,aci,guc,asama,pr,ciz_uz;
var RENK=['#f4c430','#1f6fd1','#d8383a','#6b3fa0','#f07d22','#1c8c57','#8e2433','#15161a','#e85aa0','#27b5c4'];
var D=[[X,Y],[X+En/2,Y-4],[X+En,Y],[X,Y+Bo],[X+En/2,Y+Bo+4],[X+En,Y+Bo]];
function top_(x,y,r,n){return{x:x,y:y,vx:0,vy:0,c:r,n:n,g:false}}
function kur(s){dusen=[];cek=null;var n=Math.min(2+s,10),i,sira=0,k=0;delik=Math.max(20,29-s*.9);hak=n+Math.max(1,6-Math.floor((s-1)/2));ciz_uz=Math.max(90,520-s*55);
 toplar=[top_(X+190,Y+Bo/2,'#f7f4ea',0)];
 for(sira=0;k<n;sira++)for(i=0;i<=sira&&k<n;i++,k++)toplar.push(top_(X+500+sira*(R*1.85),Y+Bo/2+(i-sira/2)*(R*2.08),RENK[k],k+1));
 aci=0;asama='nisan';guc=0;pr=1}
var fon=null,dusen=[],cek=null;
function zemin(){fon=document.createElement('canvas');fon.width=960;fon.height=540;var f=fon.getContext('2d');
 var r=f.createRadialGradient(480,270,60,480,270,620);r.addColorStop(0,'#2b2340');r.addColorStop(1,'#06050b');f.fillStyle=r;f.fillRect(0,0,960,540);
 function kutu(x,y,w,h,k,c){f.beginPath();f.moveTo(x+k,y);f.arcTo(x+w,y,x+w,y+h,k);f.arcTo(x+w,y+h,x,y+h,k);f.arcTo(x,y+h,x,y,k);f.arcTo(x,y,x+w,y,k);f.fillStyle=c;f.fill()}
 kutu(X-38,Y-26,En+76,Bo+76,38,'#0009');var a=f.createLinearGradient(0,Y-36,0,Y+Bo+36);a.addColorStop(0,'#8a4b22');a.addColorStop(.5,'#5a2c12');a.addColorStop(1,'#3a1b0a');kutu(X-36,Y-36,En+72,Bo+72,34,a);
 f.strokeStyle='#e7c38488';f.lineWidth=2;f.strokeRect(X-21,Y-21,En+42,Bo+42);kutu(X-11,Y-11,En+22,Bo+22,14,'#0b5a3b');
 var c=f.createRadialGradient(X+En/2,Y+Bo/2,30,X+En/2,Y+Bo/2,En*.62);c.addColorStop(0,'#1fa56c');c.addColorStop(1,'#0c6342');f.fillStyle=c;f.fillRect(X,Y,En,Bo);
 for(var i=0;i<2600;i++){f.fillStyle=i%2?'#ffffff0a':'#0000000d';f.fillRect(X+Math.random()*En,Y+Math.random()*Bo,2,2)}
 f.strokeStyle='#ffffff30';f.beginPath();f.moveTo(X+190,Y);f.lineTo(X+190,Y+Bo);f.stroke();
 f.fillStyle='#f4e3bb';for(var i=1;i<8;i++){if(i===4)continue;[Y-23,Y+Bo+23].forEach(function(y){f.beginPath();f.arc(X+En*i/8,y,3,0,7);f.fill()})}for(var i=1;i<4;i++)[X-23,X+En+23].forEach(function(x){f.beginPath();f.arc(x,Y+Bo*i/4,3,0,7);f.fill()})}
/* dokunma: geriye cek, birak */
function dokun(tip,x,y){if(asama==='hareket')return;var b=toplar[0];if(tip==='bas'){cek={x:x,y:y};return}if(!cek)return;var dx=cek.x-x,dy=cek.y-y,m=Math.hypot(dx,dy);
 if(tip==='surukle'){if(m>12){aci=Math.atan2(dy,dx);guc=Math.min(1,m/220);asama='cek'}return}
 cek=null;if(asama==='cek'&&m>30)vur();else if(asama==='cek')asama='nisan'}
function duran(){return toplar.every(function(t){return t.g||(!t.vx&&!t.vy)})}
function vur(){var v=260+guc*1500,b=toplar[0];b.vx=Math.cos(aci)*v;b.vy=Math.sin(aci)*v;hak--;asama='hareket';A.bip(180+guc*300,.07,'triangle',.2)}
function tus(k){if(asama==='nisan'){if(k==='sol')aci-=.0175;if(k==='sag')aci+=.0175;if(k==='ust')aci-=.2;if(k==='alt')aci+=.2;if(k==='ok'){asama='guc';guc=0;pr=1}}
 else if(asama==='guc'&&k==='ok')vur()}
function ilerle(dt,u){dusen.forEach(function(q){q.o-=dt*3;q.x+=(D[q.d][0]-q.x)*dt*9;q.y+=(D[q.d][1]-q.y)*dt*9});dusen=dusen.filter(function(q){return q.o>0});if(asama==='cek')return;if(asama==='nisan'){if(u.sol)aci-=dt*.9;if(u.sag)aci+=dt*.9;return}
 if(asama==='guc'){guc+=pr*dt*1.5;if(guc>=1){guc=1;pr=-1}if(guc<=0){guc=0;pr=1}return}
 var i,j,a,b;
 for(i=0;i<toplar.length;i++){a=toplar[i];if(a.g)continue;a.x+=a.vx*dt;a.y+=a.vy*dt;var v=Math.hypot(a.vx,a.vy);
  if(v){var y=Math.max(0,v-(170+v*.75)*dt);if(y<9)y=0;a.vx*=y/v;a.vy*=y/v}
  for(j=0;j<6;j++)if(Math.hypot(a.x-D[j][0],a.y-D[j][1])<delik){a.g=true;a.vx=a.vy=0;A.bip(520,.12,'sine',.18);dusen.push({x:a.x,y:a.y,d:j,c:a.c,o:1});A.patla(D[j][0],D[j][1],a.n?'#ffd36b':'#fff',14,150);if(a.n){A.puan(a.n*10+hak*2)}break}
  if(a.g)continue;
  if(a.x<X+R){a.x=X+R;a.vx=Math.abs(a.vx)*.88}if(a.x>X+En-R){a.x=X+En-R;a.vx=-Math.abs(a.vx)*.88}
  if(a.y<Y+R){a.y=Y+R;a.vy=Math.abs(a.vy)*.88}if(a.y>Y+Bo-R){a.y=Y+Bo-R;a.vy=-Math.abs(a.vy)*.88}}
 for(i=0;i<toplar.length;i++)for(j=i+1;j<toplar.length;j++){a=toplar[i];b=toplar[j];if(a.g||b.g)continue;var dx=b.x-a.x,dy=b.y-a.y,m=Math.hypot(dx,dy);
  if(m>0&&m<R*2){var nx=dx/m,ny=dy/m,f=(R*2-m)/2;a.x-=nx*f;a.y-=ny*f;b.x+=nx*f;b.y+=ny*f;var h=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(h>0){h*=.97;a.vx-=h*nx;a.vy-=h*ny;b.vx+=h*nx;b.vy+=h*ny;if(h>60)A.bip(900,.03,'square',Math.min(.08,h/6000))}}}
 if(duran()){var beyaz=toplar[0];
  if(beyaz.g){beyaz.g=false;beyaz.x=X+190;beyaz.y=Y+Bo/2;hak=Math.max(0,hak-1)}
  if(toplar.slice(1).every(function(t){return t.g})){A.puan(hak*25);A.kazan('Masayı temizlediniz.')}
  else if(hak<=0)A.kaybet('Atış hakkı bitti.');
  else asama='nisan'}}
function daire(g,x,y,r,c){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill()}
function bilye(g,x,y,r,t){daire(g,x,y,r,t.c);if(t.n>8){g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();g.fillStyle='#f7f4ea';g.fillRect(x-r,y-r,r*2,r*.5);g.fillRect(x-r,y+r*.5,r*2,r*.5);g.restore()}
 if(t.n){daire(g,x,y,r*.48,'#fff');g.fillStyle='#111';g.font='800 '+Math.round(r*.66)+'px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(t.n,x,y+.5)}
 var p=g.createRadialGradient(x-r*.4,y-r*.45,1,x,y,r);p.addColorStop(0,'#ffffffb0');p.addColorStop(.28,'#ffffff10');p.addColorStop(1,'#00000088');daire(g,x,y,r,p)}
function ciz(g){if(!fon)zemin();g.drawImage(fon,0,0);
 D.forEach(function(d){daire(g,d[0],d[1],delik+5,'#b98a3e');daire(g,d[0],d[1],delik+1,'#1a0e05');daire(g,d[0],d[1],delik-3,'#000')});
 var b=toplar[0];
 if(asama!=='hareket'){var cx=Math.cos(aci),cy=Math.sin(aci),en=ciz_uz,hedef=null;
  toplar.slice(1).forEach(function(t){if(t.g)return;var dx=t.x-b.x,dy=t.y-b.y,p=dx*cx+dy*cy,q=dx*dx+dy*dy-p*p;if(p>0&&q<4*R*R){var m=p-Math.sqrt(4*R*R-q);if(m<en){en=m;hedef=t}}});
  g.strokeStyle='#ffffffcc';g.lineWidth=2;g.setLineDash([6,8]);g.beginPath();g.moveTo(b.x+cx*R,b.y+cy*R);g.lineTo(b.x+cx*en,b.y+cy*en);g.stroke();g.setLineDash([]);
  if(hedef){var hx=b.x+cx*en,hy=b.y+cy*en;g.beginPath();g.arc(hx,hy,R,0,7);g.stroke();g.strokeStyle='#ffe27a';g.lineWidth=3;g.beginPath();g.moveTo(hedef.x,hedef.y);g.lineTo(hedef.x+(hedef.x-hx)*2.4,hedef.y+(hedef.y-hy)*2.4);g.stroke()}
  var geri=R+8+(asama!=='nisan'?guc*70:0);g.lineCap='round';
  [['#0006',9,8,geri,geri+250],['#d9a65e',7,0,geri,geri+170],['#3a1b0a',9,0,geri+170,geri+260],['#f4f0e6',7,0,geri,geri+9],['#2b6fd1',7,0,geri-3,geri+1]].forEach(function(q){g.strokeStyle=q[0];g.lineWidth=q[1];g.beginPath();g.moveTo(b.x-cx*q[3],b.y-cy*q[3]+q[2]);g.lineTo(b.x-cx*q[4],b.y-cy*q[4]+q[2]);g.stroke()});g.lineCap='butt'}
 toplar.forEach(function(t){if(t.g)return;daire(g,t.x+4,t.y+6,R,'#0006');bilye(g,t.x,t.y,R,t)});
 dusen.forEach(function(q){g.globalAlpha=q.o;daire(g,q.x,q.y,R*q.o,q.c);g.globalAlpha=1});
 g.fillStyle='#ffffff20';g.fillRect(330,512,300,12);if(asama!=='nisan'&&asama!=='hareket'){g.fillStyle=guc>.75?'#ff6f7d':guc>.4?'#e7c384':'#5ee0a0';g.fillRect(330,512,300*guc,12)}
 g.fillStyle='#c9d1ea';g.font='700 14px system-ui';g.textAlign='left';g.textBaseline='middle';g.fillText(asama==='guc'?'OK: VUR':'Geriye çek, bırak · ya da ◀ ▶ + OK',40,520);
 A.ust('Atış hakkı '+hak)}
VXO({id:'bilardo',ad:'Bilardo',nasil:'Telefonda parmağını geriye çekip bırak. Kumandada sağ ve sol tuşla nişan alın (yukarı ve aşağı hızlı çevirir). OK ile güç çubuğunu başlatın, tekrar OK ile vurun. Bütün topları deliğe sokun.',kur:kur,tus:tus,dokun:dokun,ilerle:ilerle,ciz:ciz});
})();
