(function(){'use strict';
var A=VXO.api,K=KIT;
var F=['1557050543-4d5f4e07ef46','1546182990-dffeafbe841d','1561731216-c3a4d99437d5','1547721064-da6cfb341d50','1564349683136-77e08dba1ef7','1474511320723-9a56873867b5','1514888286974-6c03e2ca1dba','1517849845537-4d257902454a','1552728089-57bdde30beb3','1598439210625-5067c578f3f6','1501706362039-c06b2d715385','1459262838948-3e2de6c1ec80'];
var RENK=['#ffd36b','#5fd3ff','#ff7d9c','#7be08a'],kisi=1,kart,sut,sat,imlec,acik,bekle,sira,skor,hamle,sure,bul;
function kur(s){var n=Math.min(6+(s-1)*2,12);sut=n<=6?4:n<=8?4:n<=10?5:6;sat=Math.ceil(n*2/sut);
 var a=K.karistir(F.slice()).slice(0,n);kart=K.karistir(a.concat(a)).map(function(f){return{f:f,i:K.foto(f,300,300),ac:0,bul:-1,d:0}});
 imlec=0;acik=[];bekle=0;sira=0;skor=[0,0,0,0];hamle=0;bul=0;sure=0}
function tus(k){var n=kart.length;if(k==='sol')imlec=(imlec+n-1)%n;else if(k==='sag')imlec=(imlec+1)%n;else if(k==='ust')imlec=imlec-sut>=0?imlec-sut:imlec;else if(k==='alt')imlec=Math.min(n-1,imlec+sut);else sec();if(k!=='ok')A.bip(420,.03)}
function sec(){var c=kart[imlec];if(bekle>0||c.ac||c.bul>=0)return;c.ac=1;acik.push(c);A.bip(600,.06,'triangle');
 if(acik.length===2){hamle++;if(acik[0].f===acik[1].f){acik[0].bul=acik[1].bul=sira;skor[sira]++;bul++;A.puan(20*A.seviye());A.bip(880,.15);var y=yer(imlec);A.patla(y[0]+y[2]/2,y[1]+y[2]/2,RENK[sira],30);acik=[];if(bul*2===kart.length)son()}else bekle=1.2}}
function son(){if(kisi===1)return A.kazan(hamle+' hamlede hepsini buldunuz.');var m=Math.max.apply(0,skor.slice(0,kisi)),w=[];for(var i=0;i<kisi;i++)if(skor[i]===m)w.push(i+1);A.bitir(w.length>1?'Berabere!':w[0]+'. oyuncu kazandı!',m+' çift buldu.')}
function yer(i){var h=Math.min(Math.floor((470-(sat-1)*12)/sat),150),W=sut*h+(sut-1)*12,x0=(kisi>1?560:480)-W/2;return[x0+(i%sut)*(h+12),58+(i/sut|0)*(h+12)+(470-sat*h-(sat-1)*12)/2,h]}
function ilerle(dt,uzun){sure+=dt;K.tekrar(uzun,tus);kart.forEach(function(c){var h=c.ac||c.bul>=0?1:0;c.d+=Math.max(-dt*6,Math.min(dt*6,h-c.d))});
 if(bekle>0){bekle-=dt;if(bekle<=0){acik.forEach(function(c){c.ac=0});acik=[];sira=(sira+1)%kisi}}}
function ciz(g){K.zemin(g,'1501003878151-d3cb87799705',.86);
 kart.forEach(function(c,i){var y=yer(i),x=y[0],t=y[1],h=y[2],u=Math.abs(Math.cos((1-c.d)*Math.PI/2+Math.PI/2)),on=c.d>.5,w=Math.max(4,h*Math.abs(c.d*2-1));
  g.fillStyle='#0008';K.kutu(g,x+(h-w)/2+3,t+6,w,h,14,'#0007');
  if(on){K.resim(g,c.i,x+(h-w)/2,t,w,h,14);g.strokeStyle=c.bul>=0?RENK[c.bul]:'#fff';g.lineWidth=c.bul>=0?5:3;K.kutu(g,x+(h-w)/2,t,w,h,14);g.stroke()}
  else{var d=g.createLinearGradient(x,t,x+h,t+h);d.addColorStop(0,'#3b2d7a');d.addColorStop(1,'#14163a');K.kutu(g,x+(h-w)/2,t,w,h,14,d);g.strokeStyle='#e7c384';g.lineWidth=2.5;K.kutu(g,x+(h-w)/2+7,t+7,Math.max(0,w-14),h-14,9);g.stroke();if(w>h*.6)K.yazi(g,'V',x+h/2,t+h/2+3,h*.42,'#e7c384','center',1)}
  if(i===imlec)K.secili(g,x,t,h,h,14)});
 if(kisi>1){for(var p=0;p<kisi;p++){var yy=90+p*74;K.kutu(g,24,yy,170,60,14,p===sira?'#ffffff26':'#ffffff0d');g.fillStyle=RENK[p];K.kutu(g,24,yy,8,60,4,RENK[p]);K.yazi(g,(p+1)+'. oyuncu',48,yy+20,17,'#fff','left');K.yazi(g,skor[p]+' çift',48,yy+43,15,RENK[p],'left')}}
 A.ust(kisi>1?'Sıra: '+(sira+1)+'. oyuncu':'Hamle '+hamle)}
VXO({id:'hafiza',ad:'Hafıza Kartları',nasil:'Yön tuşlarıyla kart seçin, OK ile çevirin. Aynı iki resmi bulun. Kaç kişi oynayacaksınız?',modlar:[['1 kişi',function(){kisi=1}],['2 kişi',function(){kisi=2}],['3 kişi',function(){kisi=3}],['4 kişi',function(){kisi=4}]],kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
