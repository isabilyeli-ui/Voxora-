(function(){'use strict';
var A=VXO.api,K=KIT,hiz=4,torba,cek,t,benim,rakip,verilen,olay,olayT,KOP=window.VxTv&&window.VxTv.masaAc?window.VxTv:null,UZAK={},qrAc='';
var ODUL=['','1. çinko','2. çinko','Tombala'],oto=true,duyuru=null,bitis=0,fisek=0,dus=1,kalanBitir='';
var BIR=['','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz'],ON=['','on','yirmi','otuz','kırk','elli','altmış','yetmiş','seksen','doksan'];
function sozle(n){return((ON[n/10|0]+' '+BIR[n%10]).trim())}
/* siradaki odule kac sayi kaldi */
function kalan(k){var h=k.map(function(s){return s.filter(function(n){return n&&cek.indexOf(n)<0}).length}).sort(function(a,b){return a-b}),d=!verilen[1]?1:!verilen[2]?2:3,t=0;for(var i=0;i<d;i++)t+=h[i];return t}
function kartYap(){var S=[[],[],[]],say=[0,0,0,0,0,0,0,0,0];for(var s=0;s<3;s++){var c=K.karistir([0,1,2,3,4,5,6,7,8]).sort(function(a,b){return say[a]-say[b]}).slice(0,5);c.forEach(function(x){say[x]++;S[s][x]=1})}
 for(var x=0;x<9;x++){var ilk=x?x*10:1,son=x===8?90:x*10+9,h=[];for(var n=ilk;n<=son;n++)h.push(n);h=K.karistir(h).slice(0,3).sort(function(a,b){return a-b});var j=0;for(var s=0;s<3;s++)S[s][x]=S[s][x]?h[j++]:0}return S}
function cizgi(k){return k.filter(function(s){return s.every(function(n){return!n||cek.indexOf(n)>=0})}).length}
function kur(){duyuru=null;bitis=0;kalanBitir='';torba=[];for(var i=1;i<=90;i++)torba.push(i);K.karistir(torba);cek=[];t=2.5;benim=kartYap();rakip=kartYap();verilen={};olay='Kartlar dağıtıldı';olayT=3;
 Object.keys(UZAK).forEach(function(id){UZAK[id].kart=kartYap()});yolla()}
function ilan(d,kim){verilen[d]=kim;olay=kim+': '+ODUL[d]+'!';olayT=4;duyuru={b:ODUL[d].toUpperCase()+'!',k:kim,t:d===3?6:3.2,son:d===3};fisek=0;[523,659,784,1047,1319].forEach(function(f,i){setTimeout(function(){A.bip(f,.25,'triangle',.12)},i*110)});K.patlat(220,200,60,340);K.patlat(740,200,60,340);
 if(d===3){bitis=6;kalanBitir=kim}}
function bak(kart,kim){var c=cizgi(kart);for(var d=1;d<=3;d++)if(c>=d&&!verilen[d])ilan(d,kim)}
function cekTas(){if(!torba.length||bitis>0)return;var n=torba.pop();cek.push(n);t=hiz;dus=0;A.bip(880,.12);
 /* otomatikte herkesin cinkosu kendiliginden soylenir; elle oyunda telefondakiler dugmeye basar */
 bak(benim,'Siz');var u=Object.keys(UZAK);if(!u.length)bak(rakip,'Televizyon');else if(oto)u.forEach(function(i){bak(UZAK[i].kart,UZAK[i].ad)});yolla()}
function yolla(){if(!KOP)return;Object.keys(UZAK).forEach(function(id){var u=UZAK[id];try{KOP.masaD(id,JSON.stringify({tip:'tombala',kart:u.kart,c:cek,son:cek[cek.length-1]||0,msg:olayT>0?olay:'',oto:oto,kaldi:kalan(u.kart),ben:[verilen[1]===u.ad,verilen[2]===u.ad,verilen[3]===u.ad],v:[!!verilen[1],!!verilen[2],!!verilen[3]]}))}catch(e){}})}
window.vxMasa=function(m){var a=String(m).split('\t'),id=a[1],u=UZAK[id];
 if(a[0]==='k'){if(!u){u=UZAK[id]={ad:String(a[2]||'Misafir').replace(/[<>&"'`]/g,'').slice(0,10),kart:kartYap()};olay=u.ad+' telefondan katıldı';olayT=3}yolla()}
 else if(a[0]==='h'&&u){var d=+a[3];if(d>=1&&d<=3&&!verilen[d]&&cizgi(u.kart)>=d){ilan(d,u.ad)}else if(d>=1){olay=u.ad+': henüz değil';olayT=2}yolla()}};
addEventListener('pagehide',function(){try{KOP&&KOP.masaKapat()}catch(e){}});
function baglan(){if(!KOP){olay='Telefonla katılma TV Box ve Android uygulamasında çalışır';olayT=3;return}try{var u=KOP.masaAc(),q=parent.vxQr;if(u&&q){var s=q(u);var i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.indexOf('xmlns')<0?s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'):s);qrAc=i}else{olay='Wi‑Fi bağlantısı gerekli';olayT=3}}catch(e){}}
function tus(k){if(k==='ok'){if(qrAc){qrAc='';return}t=0}else if(k==='ust'){if(qrAc)qrAc='';else baglan()}else if(k==='sag'){hiz=Math.max(2,hiz-1);olay='Her '+hiz+' saniyede bir taş';olayT=2}else if(k==='sol'){hiz=Math.min(8,hiz+1);olay='Her '+hiz+' saniyede bir taş';olayT=2}}
function ilerle(dt){olayT=Math.max(0,olayT-dt);dus=Math.min(1,dus+dt*2.6);if(duyuru){duyuru.t-=dt;fisek-=dt;if(fisek<=0&&duyuru.t>.8){fisek=duyuru.son?.28:.6;K.patlat(120+Math.random()*720,90+Math.random()*220,55,300)}if(duyuru.t<=0&&!duyuru.son)duyuru=null}
 if(bitis>0){bitis-=dt;if(bitis<=0)A.bitir(kalanBitir==='Siz'?'Tombala yaptınız!':kalanBitir+' tombala yaptı!',cek.length+' taş çekildi.');return}if(qrAc)return;t-=dt;if(t<=0)cekTas()}
function kartCiz(g,k,x,y,w,ad){var h=w/9*1.08,kl=kalan(k);K.kutu(g,x-10,y-28,w+20,h*3+36,14,'#f6ecd6');K.yazi(g,ad,x,y-13,15,'#5a3d12','left');K.yazi(g,kl===1?'SON 1 SAYI!':kl+' sayı kaldı',x+w,y-13,15,kl===1?'#d6303f':'#8a6a30','right');
 k.forEach(function(s,r){s.forEach(function(n,c){var X=x+c*w/9,Y=y+r*h;g.fillStyle=(r+c)%2?'#eadcba':'#fffaf0';g.fillRect(X,Y,w/9-2,h-2);if(!n)return;var v=cek.indexOf(n)>=0;if(v){g.fillStyle='#d6303f';g.beginPath();g.arc(X+w/18-1,Y+h/2-1,Math.min(w/18,h/2)-2,0,7);g.fill()}K.yazi(g,String(n),X+w/18-1,Y+h/2,h*.52,v?'#fff':'#2a1c08','center',1)})})}
function top_(g,x,y,r,n){var R=['#e8414f','#2f7fe8','#2fae63','#e8a81f','#8a4bd8'][n%5],d=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);d.addColorStop(0,'#fff');d.addColorStop(.3,R);d.addColorStop(1,'#0009');g.fillStyle=R;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle=d;g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,y,r*.58,0,7);g.fill();K.yazi(g,String(n),x,y+2,r*.62,'#1a1420','center',1)}
function ciz(g){K.zemin(g,'1757689216934-8c7907b44a28',.82);
 var son=cek[cek.length-1];
 if(son){var e=1-Math.pow(1-dus,3),zipla=dus<1?Math.abs(Math.sin(dus*9))*(1-dus)*30:0;top_(g,126,-40+(180)*e-zipla,82,son);K.yazi(g,sozle(son).toUpperCase(),126,244,22,'#ffd36b');cek.slice(-5,-1).reverse().forEach(function(n,i){top_(g,48+i*52,286,23,n)})}else K.yazi(g,'Hazır olun',126,150,26,'#fff');
 for(var n=1;n<=90;n++){var c=(n-1)%10,r=(n-1)/10|0,x=246+c*45,y=56+r*30,v=cek.indexOf(n)>=0,yeni=n===son;K.kutu(g,x,y,42,27,7,yeni?'#fff':v?'#e7c384':'#ffffff14');K.yazi(g,String(n),x+21,y+15,yeni?18:15,v?'#2a1800':'#9aa3bd')}
 for(var d=1;d<=3;d++){var yy=56+(d-1)*56;K.kutu(g,710,yy,232,48,12,verilen[d]?'#2fae63cc':'#ffffff14');K.yazi(g,ODUL[d],724,yy+25,19,'#fff','left');K.yazi(g,verilen[d]||'—',930,yy+25,17,verilen[d]?'#fff':'#e7c384','right')}
 var u=Object.keys(UZAK);
 if(u.length){var l=u.map(function(i){return[UZAK[i].ad,kalan(UZAK[i].kart)]}).sort(function(a,b){return a[1]-b[1]}).slice(0,5);K.yazi(g,'Telefondakiler',826,236,14,'#b9c2d8');l.forEach(function(p,i){var yy=258+i*18;K.yazi(g,p[0],724,yy,15,'#fff','left');K.yazi(g,p[1]+' kaldı',930,yy,15,p[1]<=1?'#ff8a8a':'#ffd36b','right')})}
 else{K.yazi(g,'▲ tuşu: telefonla katıl',826,252,15,'#fff');K.yazi(g,'◀ ▶ hız · OK hemen çek',826,278,14,'#b9c2d8')}
 kartCiz(g,benim,140,374,376,'Sizin kartınız');kartCiz(g,rakip,564,374,376,u.length?'İkinci kart':'Televizyonun kartı');
 if(olayT>0&&!duyuru)K.yazi(g,olay,480,336,20,'#ffd36b');
 K.solen(g);
 if(duyuru&&!qrAc){g.save();g.shadowColor='#000';g.shadowBlur=16;var bh=duyuru.son?200:130,by=duyuru.son?150:170;K.kutu(g,200,by,560,bh,30,'rgba(12,16,40,.94)');g.shadowBlur=0;g.strokeStyle='#ffd36b';g.lineWidth=5;g.stroke();K.yazi(g,duyuru.b,480,by+(duyuru.son?72:48),duyuru.son?66:46,'#ffd36b','center',1);K.yazi(g,duyuru.k,480,by+(duyuru.son?146:96),duyuru.son?34:28,'#fff');g.restore();K.solen(g)}
 if(qrAc){g.fillStyle='#05070ce8';g.fillRect(0,44,960,496);K.kutu(g,350,90,260,260,18,'#fff');if(K.tamam(qrAc))g.drawImage(qrAc,366,106,228,228);K.yazi(g,'Telefonla katılın',480,390,28,'#fff','center',1);K.yazi(g,'Aynı Wi‑Fi’da karekodu okutun. Kapatmak için OK.',480,428,17,'#b9c2d8')}
 K.kutu(g,0,0,960,44,0,'#000000a0');K.yazi(g,'TOMBALA',22,23,22,'#ffd36b','left',1);K.yazi(g,'Çekilen: '+cek.length+' / 90',938,23,19,'#fff','right')}
VXO({id:'tombala',ad:'Tombala',nasil:'Taşlar sırayla çekilir. Telefonla katılmak için oyunda yukarı tuşuna basın. Otomatikte kartlar kendiliğinden işaretlenir, çinko kendiliğinden söylenir.',modlar:[['Otomatik oyna',function(){oto=true}],['Elle işaretle',function(){oto=false}]],kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
