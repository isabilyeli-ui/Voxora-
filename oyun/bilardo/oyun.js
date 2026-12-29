(function(){'use strict';
var A=VXO.api,X=90,Y=80,En=780,Bo=390,R=13,toplar,delik,hak,aci,guc,asama,pr,ciz_uz;
var RENK=['#f4c430','#1f6fd1','#d8383a','#6b3fa0','#f07d22','#1c8c57','#8e2433','#15161a','#e85aa0','#27b5c4'];
var D=[[X,Y],[X+En/2,Y-4],[X+En,Y],[X,Y+Bo],[X+En/2,Y+Bo+4],[X+En,Y+Bo]];
function top_(x,y,r,n){return{x:x,y:y,vx:0,vy:0,c:r,n:n,g:false}}
function kur(s){var n=Math.min(2+s,10),i,sira=0,k=0;delik=Math.max(20,29-s*.9);hak=n+Math.max(1,6-Math.floor((s-1)/2));ciz_uz=Math.max(90,520-s*55);
 toplar=[top_(X+190,Y+Bo/2,'#f7f4ea',0)];
 for(sira=0;k<n;sira++)for(i=0;i<=sira&&k<n;i++,k++)toplar.push(top_(X+500+sira*(R*1.85),Y+Bo/2+(i-sira/2)*(R*2.08),RENK[k],k+1));
 aci=0;asama='nisan';guc=0;pr=1}
function duran(){return toplar.every(function(t){return t.g||(!t.vx&&!t.vy)})}
function vur(){var v=260+guc*1500,b=toplar[0];b.vx=Math.cos(aci)*v;b.vy=Math.sin(aci)*v;hak--;asama='hareket';A.bip(180+guc*300,.07,'triangle',.2)}
function tus(k){if(asama==='nisan'){if(k==='sol')aci-=.0175;if(k==='sag')aci+=.0175;if(k==='ust')aci-=.2;if(k==='alt')aci+=.2;if(k==='ok'){asama='guc';guc=0;pr=1}}
 else if(asama==='guc'&&k==='ok')vur()}
function ilerle(dt,u){if(asama==='nisan'){if(u.sol)aci-=dt*.9;if(u.sag)aci+=dt*.9;return}
 if(asama==='guc'){guc+=pr*dt*1.5;if(guc>=1){guc=1;pr=-1}if(guc<=0){guc=0;pr=1}return}
 var i,j,a,b;
 for(i=0;i<toplar.length;i++){a=toplar[i];if(a.g)continue;a.x+=a.vx*dt;a.y+=a.vy*dt;var v=Math.hypot(a.vx,a.vy);
  if(v){var y=Math.max(0,v-(170+v*.75)*dt);if(y<9)y=0;a.vx*=y/v;a.vy*=y/v}
  for(j=0;j<6;j++)if(Math.hypot(a.x-D[j][0],a.y-D[j][1])<delik){a.g=true;a.vx=a.vy=0;A.bip(520,.12,'sine',.18);if(a.n){A.puan(a.n*10+hak*2)}break}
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
function ciz(g){g.fillStyle='#090b14';g.fillRect(0,0,960,540);
 g.fillStyle='#5a3218';g.fillRect(X-34,Y-34,En+68,Bo+68);g.fillStyle='#7a4a24';g.fillRect(X-28,Y-28,En+56,Bo+56);g.fillStyle='#0e6b45';g.fillRect(X-10,Y-10,En+20,Bo+20);g.fillStyle='#12814f';g.fillRect(X,Y,En,Bo);
 D.forEach(function(d){daire(g,d[0],d[1],delik+3,'#c9a45c');daire(g,d[0],d[1],delik,'#050608')});
 var b=toplar[0];
 if(asama!=='hareket'){var cx=Math.cos(aci),cy=Math.sin(aci),en=ciz_uz,hedef=null;
  toplar.slice(1).forEach(function(t){if(t.g)return;var dx=t.x-b.x,dy=t.y-b.y,p=dx*cx+dy*cy,q=dx*dx+dy*dy-p*p;if(p>0&&q<4*R*R){var m=p-Math.sqrt(4*R*R-q);if(m<en){en=m;hedef=t}}});
  g.strokeStyle='#ffffffaa';g.lineWidth=2;g.setLineDash([7,7]);g.beginPath();g.moveTo(b.x+cx*R,b.y+cy*R);g.lineTo(b.x+cx*en,b.y+cy*en);g.stroke();g.setLineDash([]);
  if(hedef){var hx=b.x+cx*en,hy=b.y+cy*en;g.beginPath();g.arc(hx,hy,R,0,7);g.stroke();g.strokeStyle='#ffe27a';g.beginPath();g.moveTo(hedef.x,hedef.y);g.lineTo(hedef.x+(hedef.x-hx)*1.8,hedef.y+(hedef.y-hy)*1.8);g.stroke()}
  var geri=R+8+(asama==='guc'?guc*60:0);g.strokeStyle='#d9a65e';g.lineWidth=7;g.beginPath();g.moveTo(b.x-cx*geri,b.y-cy*geri);g.lineTo(b.x-cx*(geri+230),b.y-cy*(geri+230));g.stroke()}
 toplar.forEach(function(t){if(t.g)return;daire(g,t.x+3,t.y+4,R,'#0005');daire(g,t.x,t.y,R,t.c);if(t.n){daire(g,t.x,t.y,6.5,'#fff');g.fillStyle='#111';g.font='800 9px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(t.n,t.x,t.y+.5)}daire(g,t.x-4,t.y-5,3,'#ffffff90')});
 g.fillStyle='#ffffff18';g.fillRect(330,510,300,14);if(asama==='guc'){g.fillStyle=guc>.75?'#ff6f7d':guc>.4?'#e7c384':'#5ee0a0';g.fillRect(330,510,300*guc,14)}
 g.fillStyle='#b9c2d8';g.font='700 14px system-ui';g.textAlign='left';g.textBaseline='middle';g.fillText(asama==='guc'?'OK: VUR':'◀ ▶ nişan · OK: güç',56,517);
 A.ust('Atış hakkı '+hak)}
VXO({id:'bilardo',ad:'Bilardo',nasil:'Sağ ve sol tuşla nişan alın (yukarı ve aşağı hızlı çevirir). OK ile güç çubuğunu başlatın, tekrar OK ile vurun. Bütün topları deliğe sokun.',kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
