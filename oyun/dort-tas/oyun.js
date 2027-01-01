(function(){'use strict';
var A=VXO.api,K=KIT,iki=false,T,sut,sira,dusen,bek,cizgi,bitti;
var RENK=['','#ff4d5e','#ffd23f'],ADI=['','Kırmızı','Sarı'];
function kur(){T=[];for(var c=0;c<7;c++)T.push([]);sut=3;sira=1;dusen=null;bek=0;cizgi=null;bitti=0}
function al(b,c,r){return b[c]&&b[c][r]||0}
function dort(b,c,r){var p=al(b,c,r),Y=[[1,0],[0,1],[1,1],[1,-1]];for(var i=0;i<4;i++){var d=Y[i],L=[[c,r]];[1,-1].forEach(function(s){for(var k=1;k<4&&al(b,c+d[0]*k*s,r+d[1]*k*s)===p;k++)L.push([c+d[0]*k*s,r+d[1]*k*s])});if(L.length>=4)return L}return null}
function puanla(b){var s=0;for(var c=0;c<7;c++)for(var r=0;r<6;r++)[[1,0],[0,1],[1,1],[1,-1]].forEach(function(d){var n=[0,0,0];for(var k=0;k<4;k++){var x=c+d[0]*k,y=r+d[1]*k;if(x<0||x>6||y<0||y>5)return;n[al(b,x,y)]++}if(n[2]&&!n[1])s+=[0,1,6,40,0][n[2]];if(n[1]&&!n[2])s-=[0,1,7,60,0][n[1]]});return s}
function ara(b,d,p,a,z){var en=p===2?-1e9:1e9,S=[3,2,4,1,5,0,6];for(var i=0;i<7;i++){var c=S[i],r=b[c].length;if(r>=6)continue;b[c].push(p);var v=dort(b,c,r)?(p===2?1e6+d:-1e6-d):d<=1?puanla(b):ara(b,d-1,3-p,a,z);b[c].pop();
 if(p===2){if(v>en)en=v;if(en>a)a=en}else{if(v<en)en=v;if(en<z)z=en}if(a>=z)break}return Math.abs(en)===1e9?0:en}
function makine(){var d=Math.min(1+A.seviye(),6),en=-1e10,m=3;[3,2,4,1,5,0,6].forEach(function(c){var r=T[c].length;if(r>=6)return;T[c].push(2);var v=dort(T,c,r)?1e7:ara(T,d-1,1,-1e9,1e9);T[c].pop();v+=Math.random()*(A.seviye()<3?8:1);if(v>en){en=v;m=c}});return m}
function at(c){if(T[c].length>=6||dusen)return;dusen={c:c,r:T[c].length,y:60,v:0,p:sira};A.bip(300,.05)}
function tus(k){if(bitti||dusen||(!iki&&sira===2))return;if(k==='sol')sut=(sut+6)%7;else if(k==='sag')sut=(sut+1)%7;else if(k==='ok'||k==='alt')at(sut)}
function X(c){return 228+c*72+36}function Y(r){return 500-r*70-36}
function ilerle(dt,uzun){K.tekrar(uzun,function(k){if(k==='sol'||k==='sag')tus(k)});
 if(dusen){var d=dusen;d.v+=2600*dt;d.y+=d.v*dt;if(d.y>=Y(d.r)){T[d.c].push(d.p);dusen=null;A.bip(180,.09,'triangle',.15);A.patla(X(d.c),Y(d.r),RENK[d.p],12,140);var L=dort(T,d.c,d.r);
  if(L){cizgi=L;bitti=1;if(iki)A.bitir(ADI[d.p]+' kazandı!');else if(d.p===1){A.puan(100*A.seviye());A.kazan('Dört taşı dizdiniz!')}else A.kaybet('Bu sefer televizyon dizdi.')}
  else if(T.every(function(s){return s.length>=6})){bitti=1;A.bitir('Berabere!','Tahta doldu.')}else{sira=3-sira;bek=.55}}}
 else if(!bitti&&!iki&&sira===2){bek-=dt;if(bek<=0)at(makine())}}
function pul(g,x,y,p,r){var d=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);d.addColorStop(0,p===1?'#ffb3ba':'#fff3b0');d.addColorStop(.45,RENK[p]);d.addColorStop(1,p===1?'#8f0f1f':'#a87400');g.fillStyle=d;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='#0003';g.lineWidth=3;g.beginPath();g.arc(x,y,r*.66,0,7);g.stroke()}
function ciz(g){K.zemin(g,'1729856964184-4b6ef5e2c969',.84);
 if(dusen)pul(g,X(dusen.c),dusen.y,dusen.p,29);else if(!bitti){pul(g,X(sut),66,sira,27)}
 var d=g.createLinearGradient(0,96,0,510);d.addColorStop(0,'#2a66e0');d.addColorStop(1,'#123a8c');g.save();g.beginPath();g.rect(216,96,528,414);for(var c=0;c<7;c++)for(var r=0;r<6;r++){g.moveTo(X(c)+29,Y(r));g.arc(X(c),Y(r),29,0,7,true)}g.fillStyle=d;g.fill('evenodd');g.restore();
 for(var c=0;c<7;c++){for(var r=0;r<6;r++){g.strokeStyle='#0a2560';g.lineWidth=4;g.beginPath();g.arc(X(c),Y(r),30,0,7);g.stroke();if(T[c][r])pul(g,X(c),Y(r),T[c][r],29)}}
 if(cizgi)cizgi.forEach(function(q){K.secili(g,X(q[0])-28,Y(q[1])-28,56,56,28)});
 K.yazi(g,iki?'Kırmızı':'Siz',112,240,26,RENK[1]);pul(g,112,300,1,34);K.yazi(g,iki?'Sarı':'Televizyon',848,240,26,RENK[2]);pul(g,848,300,2,34);
 A.ust(bitti?'':iki?'Sıra: '+ADI[sira]:sira===1?'Sıra sizde':'Televizyon düşünüyor…')}
VXO({id:'dort-tas',ad:'Dört Taş',nasil:'Sağ ve sol tuşla sütun seçin, OK ile taşı bırakın. Dört taşı yan yana, alt alta ya da çapraz dizen kazanır.',modlar:[['Televizyona karşı',function(){iki=false}],['2 kişi',function(){iki=true}]],kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
