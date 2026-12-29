(function(){'use strict';
var A=VXO.api,R=21,SU=15,SX=162,ust=50,DY=R*1.74,SON=488,izgara,aci,ucan,sira,sonra,renk,atis,her,indi,dusen;
var RENK=['#ff5d6c','#4db8ff','#ffd34d','#5ee07a','#b388ff','#ff9a3d'];
function kay(s){return (s+indi)%2?R:0}
function yer(s,k){return[SX+k*R*2+kay(s),ust+R+s*DY]}
function komsu(s,k){var t=(s+indi)%2,l=[[s,k-1],[s,k+1],[s-1,k+(t?0:-1)],[s-1,k+(t?1:0)],[s+1,k+(t?0:-1)],[s+1,k+(t?1:0)]];return l.filter(function(p){return p[0]>=0&&p[1]>=0&&p[1]<SU})}
function al(s,k){return izgara[s]?izgara[s][k]:undefined}
function secRenk(){var v={};izgara.forEach(function(r){r.forEach(function(c){if(c!==undefined)v[c]=1})});var l=Object.keys(v);return l.length?+l[Math.floor(Math.random()*l.length)]:0}
function kur(s){renk=Math.min(3+Math.floor((s-1)/2),6);var n=Math.min(3+s,8),i,j;izgara=[];indi=0;her=Math.max(4,9-s);atis=0;dusen=[];
 for(i=0;i<n;i++){izgara[i]=[];for(j=0;j<SU-((i%2)?1:0);j++)izgara[i][j]=(j>0&&Math.random()<.45)?izgara[i][j-1]:Math.floor(Math.random()*renk)}
 aci=-Math.PI/2;ucan=null;sira=secRenk();sonra=secRenk()}
function sinir(){aci=Math.max(-Math.PI+.17,Math.min(-.17,aci))}
function tus(k){if(k==='sol')aci-=.035;if(k==='sag')aci+=.035;sinir();if(k==='alt'){var x=sira;sira=sonra;sonra=x}
 if((k==='ok'||k==='ust')&&!ucan){ucan={x:480,y:SON,vx:Math.cos(aci)*1150,vy:Math.sin(aci)*1150,c:sira};sira=sonra;sonra=secRenk();A.bip(500,.05)}}
function yapistir(){var en=null,iyi=1e9,s,k;for(s=0;s<=izgara.length;s++)for(k=0;k<SU;k++){if(al(s,k)!==undefined||(kay(s)&&k===SU-1))continue;var p=yer(s,k),m=Math.hypot(p[0]-ucan.x,p[1]-ucan.y);if(m<iyi&&(s===0||komsu(s,k).some(function(q){return al(q[0],q[1])!==undefined}))){iyi=m;en=[s,k]}}
 var c=ucan.c;ucan=null;if(!en)return;(izgara[en[0]]=izgara[en[0]]||[])[en[1]]=c;
 var grup=topla([en],function(q){return al(q[0],q[1])===c});
 if(grup.length>=3){grup.forEach(patlat);A.puan(grup.length*10);A.bip(700+grup.length*30,.12);
  var bagli={};topla((izgara[0]||[]).map(function(v,i){return v===undefined?null:[0,i]}).filter(Boolean),function(q){return al(q[0],q[1])!==undefined}).forEach(function(q){bagli[q]=1});
  izgara.forEach(function(r,i){r.forEach(function(v,j){if(v!==undefined&&!bagli[[i,j]]){patlat([i,j]);A.puan(20)}})})}
 else atis++;
 while(izgara.length&&!izgara[izgara.length-1].some(function(v){return v!==undefined}))izgara.pop();
 if(!izgara.length)return A.kazan('Bütün balonlar patladı.');
 if(atis>=her){atis=0;indi=(indi+1)%2;var yeni=[];for(k=0;k<SU-(indi?1:0);k++)yeni[k]=Math.floor(Math.random()*renk);izgara.unshift(yeni);A.bip(150,.15,'square')}
 var renkler={};izgara.forEach(function(r){r.forEach(function(v){if(v!==undefined)renkler[v]=1})});if(!renkler[sira])sira=secRenk();if(!renkler[sonra])sonra=secRenk();
 if(yer(izgara.length-1,0)[1]>SON-R*2)A.kaybet('Balonlar aşağı indi.')}
function topla(bas,uygun){var gor={},l=bas.slice();l.forEach(function(q){gor[q]=1});for(var i=0;i<l.length;i++)komsu(l[i][0],l[i][1]).forEach(function(q){if(!gor[q]&&uygun(q)){gor[q]=1;l.push(q)}});return l}
function patlat(q){var p=yer(q[0],q[1]),c=al(q[0],q[1]);if(c===undefined)return;dusen.push({x:p[0],y:p[1],c:c,vx:(Math.random()-.5)*200,vy:-120-Math.random()*120});delete izgara[q[0]][q[1]]}
function ilerle(dt,u){if(u.sol)aci-=dt*1.3;if(u.sag)aci+=dt*1.3;sinir();
 dusen.forEach(function(d){d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=900*dt});dusen=dusen.filter(function(d){return d.y<570});
 if(!ucan)return;ucan.x+=ucan.vx*dt;ucan.y+=ucan.vy*dt;var sol=SX-R,sag=SX+SU*R*2-R;if(ucan.x<sol+R){ucan.x=sol+R;ucan.vx=Math.abs(ucan.vx)}if(ucan.x>sag-R){ucan.x=sag-R;ucan.vx=-Math.abs(ucan.vx)}
 if(ucan.y<=ust+R)return yapistir();
 for(var s=0;s<izgara.length;s++)for(var k=0;k<SU;k++){if(al(s,k)===undefined)continue;var p=yer(s,k);if(Math.hypot(p[0]-ucan.x,p[1]-ucan.y)<R*1.75)return yapistir()}}
function balon(g,x,y,c){g.fillStyle=RENK[c];g.beginPath();g.arc(x,y,R-1,0,7);g.fill();g.fillStyle='#ffffff70';g.beginPath();g.arc(x-6,y-7,6,0,7);g.fill()}
function ciz(g){g.fillStyle='#090b14';g.fillRect(0,0,960,540);g.fillStyle='#131a33';g.fillRect(SX-R,ust,SU*R*2,490);g.fillStyle='#ff6f7d55';g.fillRect(SX-R,SON-R*2,SU*R*2,2);
 izgara.forEach(function(r,s){r.forEach(function(c,k){if(c!==undefined){var p=yer(s,k);balon(g,p[0],p[1],c)}})});
 dusen.forEach(function(d){balon(g,d.x,d.y,d.c)});
 g.strokeStyle='#ffffff80';g.lineWidth=3;g.setLineDash([4,10]);g.beginPath();g.moveTo(480,SON);var L=Math.max(130,360-A.seviye()*30);g.lineTo(480+Math.cos(aci)*L,SON+Math.sin(aci)*L);g.stroke();g.setLineDash([]);
 if(ucan)balon(g,ucan.x,ucan.y,ucan.c);balon(g,480,SON,sira);balon(g,400,SON+20,sonra);
 g.fillStyle='#b9c2d8';g.font='700 14px system-ui';g.textAlign='left';g.textBaseline='middle';g.fillText('OK: at',820,470);g.fillText('▼: rengi değiştir',820,495);
 A.ust('Yeni sıra: '+(her-atis))}
VXO({id:'balon',ad:'Balon Patlat',nasil:'Sağ ve sol tuşla nişan alın, OK ile atın. Aynı renkten üç balon yan yana gelince patlar. Aşağı tuşu rengi değiştirir.',kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
