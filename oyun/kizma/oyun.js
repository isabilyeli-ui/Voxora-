(function(){'use strict';
var A=VXO.api,K=KIT,insan=1,P,sira,zar,durum,t,deneme,sec,olasi,mesaj,atlar,yuru;
var RENK=['#e8414f','#2f7fe8','#2fae63','#e8a81f'],AD=['Kırmızı','Mavi','Yeşil','Sarı'];
var YOL=[[0,4],[1,4],[2,4],[3,4],[4,4],[4,3],[4,2],[4,1],[4,0],[5,0],[6,0],[6,1],[6,2],[6,3],[6,4],[7,4],[8,4],[9,4],[10,4],[10,5],[10,6],[9,6],[8,6],[7,6],[6,6],[6,7],[6,8],[6,9],[6,10],[5,10],[4,10],[4,9],[4,8],[4,7],[4,6],[3,6],[2,6],[1,6],[0,6],[0,5]];
var EV=[[[1,5],[2,5],[3,5],[4,5]],[[5,1],[5,2],[5,3],[5,4]],[[9,5],[8,5],[7,5],[6,5]],[[5,9],[5,8],[5,7],[5,6]]];
var HAN=[[[0,0],[1,0],[0,1],[1,1]],[[9,0],[10,0],[9,1],[10,1]],[[9,9],[10,9],[9,10],[10,10]],[[0,9],[1,9],[0,10],[1,10]]];
var U=44,X0=260,Y0=52;
function xy(p,i,pr){var q=pr<0?HAN[p][i]:pr<40?YOL[(p*10+pr)%40]:EV[p][pr-40];return[X0+q[0]*U+U/2,Y0+q[1]*U+U/2]}
function kur(){P=[0,1,2,3].map(function(){return[-1,-1,-1,-1]});sira=0;zar=0;durum='at';t=0;deneme=0;sec=0;olasi=[];mesaj='';yuru=null}
function cpu(){return sira>=insan}
function hamleler(){var o=[];P[sira].forEach(function(pr,i){var y=pr<0?(zar===6?0:null):pr+zar;if(y===null||y>43)return;if(P[sira].some(function(q,j){return j!==i&&q===y}))return;o.push({i:i,y:y})});return o}
function zarAt(){durum='don';t=0;A.bip(500,.05)}
function geldi(){zar=1+(Math.random()*6|0);A.bip(700,.1,'triangle');olasi=hamleler();
 if(!olasi.length){var hic=P[sira].every(function(q){return q<0||q>=40});deneme++;if(hic&&deneme<3&&zar!==6){durum='at';mesaj='Tekrar atın ('+(3-deneme)+' hak)';t=0;return}mesaj='Oynanacak taş yok';durum='gec';t=0;return}
 sec=0;olasi.sort(function(a,b){return deger(b)-deger(a)});durum='sec';t=0;mesaj=olasi.length>1?'Taş seçin, OK ile oynayın':''}
function hedefte(y){if(y>=40)return null;var h=(sira*10+y)%40,v=null;P.forEach(function(d,p){if(p===sira)return;d.forEach(function(q,i){if(q>=0&&q<40&&(p*10+q)%40===h)v=[p,i]})});return v}
function deger(m){var s=m.y;if(hedefte(m.y))s+=100;if(m.y>=40)s+=80;if(P[sira][m.i]<0)s+=60;return s}
function oyna(m){var h=hedefte(m.y),pr=P[sira][m.i];yuru={i:m.i,a:pr,b:m.y,u:pr<0?m.y-1:pr,t:0,h:h};durum='yuru'}
function bitir(){P[sira][yuru.i]=yuru.b;if(yuru.h){P[yuru.h[0]][yuru.h[1]]=-1;A.bip(200,.3,'sawtooth');var q=xy(sira,yuru.i,yuru.b);A.patla(q[0],q[1],RENK[yuru.h[0]],36)}yuru=null;
 if(P[sira].every(function(q){return q>=40})){durum='son';if(insan===1){if(sira===0){A.puan(200);A.bitir('Kazandınız!','Bütün taşlarınız eve girdi.')}else A.bitir(AD[sira]+' kazandı')}else A.bitir(AD[sira]+' kazandı!');return}sonraki(zar===6)}
function sonraki(ayni){if(!ayni)sira=(sira+1)%4;deneme=0;durum='at';mesaj=ayni?'6 geldi, bir daha!':'';t=0}
function tus(k){if(cpu()||durum==='yuru')return;if(durum==='at'&&k==='ok')zarAt();else if(durum==='sec'){var n=olasi.length;if(k==='sol'||k==='ust')sec=(sec+n-1)%n;else if(k==='sag'||k==='alt')sec=(sec+1)%n;else oyna(olasi[sec])}}
function ilerle(dt){t+=dt;if(durum==='don'){if(t>.55)geldi()}else if(durum==='gec'){if(t>.9)sonraki(false)}
 else if(durum==='yuru'){yuru.t+=dt*11;if(yuru.t>=1){yuru.t=0;yuru.u++;A.bip(360+yuru.u*8,.04);if(yuru.u>=yuru.b)bitir()}}
 else if(cpu()&&durum==='at'&&t>.6)zarAt();else if(cpu()&&durum==='sec'&&t>.7)oyna(olasi[0])}
function daire(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function piyon(g,x,y,p){daire(g,x+2,y+6,15,'#0006');var d=g.createRadialGradient(x-5,y-7,2,x,y,17);d.addColorStop(0,'#fff');d.addColorStop(.35,RENK[p]);d.addColorStop(1,'#0008');daire(g,x,y,15,RENK[p]);daire(g,x,y,15,d);g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(x,y,15,0,7);g.stroke()}
function zarCiz(g,x,y,n){K.kutu(g,x-40,y-34,80,80,16,'#0007');K.kutu(g,x-40,y-40,80,80,16,'#fbf7ee');var N={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};(N[n]||[]).forEach(function(q){daire(g,x+q[0]*20,y+q[1]*20,7.5,'#1a1420')})}
function ciz(g){K.zemin(g,'1606167668584-78701c57f13d',.8);K.kutu(g,X0-10,Y0-4,11*U+20,11*U+8,20,'#f1e7d2');
 YOL.forEach(function(q,i){var x=X0+q[0]*U+U/2,y=Y0+q[1]*U+U/2;daire(g,x,y,19,i%10===0?RENK[i/10]:'#fff');g.strokeStyle='#8a7b63';g.lineWidth=2;g.beginPath();g.arc(x,y,19,0,7);g.stroke()});
 for(var p=0;p<4;p++){EV[p].concat(HAN[p]).forEach(function(q){var x=X0+q[0]*U+U/2,y=Y0+q[1]*U+U/2;daire(g,x,y,19,RENK[p]);daire(g,x,y,12,'#ffffff55')})}
 P.forEach(function(d,p){d.forEach(function(pr,i){var k=pr;if(yuru&&p===sira&&i===yuru.i)k=yuru.u;var q=xy(p,i,k);piyon(g,q[0],q[1],p)})});
 if(durum==='sec'&&!cpu()){var m=olasi[sec],a=xy(sira,m.i,P[sira][m.i]),b=xy(sira,m.i,m.y);K.secili(g,a[0]-17,a[1]-17,34,34,17);g.setLineDash([6,5]);g.strokeStyle='#111';g.lineWidth=3;g.beginPath();g.arc(b[0],b[1],19,0,7);g.stroke();g.setLineDash([])}
 for(var p=0;p<4;p++){var x=p===0||p===3?24:776,y=p<2?64:420;K.kutu(g,x,y,160,76,16,p===sira?'#ffffff33':'#0008');K.kutu(g,x,y,8,76,4,RENK[p]);K.yazi(g,AD[p],x+26,y+26,20,'#fff','left');K.yazi(g,p<insan?'Oyuncu '+(p+1):'Televizyon',x+26,y+52,14,'#c8d0e4','left')}
 var zx=sira===0||sira===3?104:856;zarCiz(g,zx,240,durum==='don'?1+(Math.random()*6|0):zar||6);
 K.yazi(g,!cpu()&&durum==='at'?'OK: zar at':mesaj,zx,310,15,'#fff');A.ust('Sıra: '+AD[sira])}
VXO({id:'kizma',ad:'Kızma Birader',nasil:'OK ile zar atın. 6 gelince taş çıkar. Rakibin üstüne gelirseniz onu yuvasına gönderirsiniz. Dört taşını eve sokan kazanır.',modlar:[['1 kişi',function(){insan=1}],['2 kişi',function(){insan=2}],['3 kişi',function(){insan=3}],['4 kişi',function(){insan=4}]],kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
