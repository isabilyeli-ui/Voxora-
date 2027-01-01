(function(){'use strict';
var A=VXO.api,K=KIT,hiz=4,torba,cek,t,benim,rakip,verilen,olay,olayT,KOP=window.VxTv&&window.VxTv.masaAc?window.VxTv:null,UZAK={},qrAc='';
var ODUL=['','1. çinko','2. çinko','Tombala'];
function kartYap(){var S=[[],[],[]],say=[0,0,0,0,0,0,0,0,0];for(var s=0;s<3;s++){var c=K.karistir([0,1,2,3,4,5,6,7,8]).sort(function(a,b){return say[a]-say[b]}).slice(0,5);c.forEach(function(x){say[x]++;S[s][x]=1})}
 for(var x=0;x<9;x++){var ilk=x?x*10:1,son=x===8?90:x*10+9,h=[];for(var n=ilk;n<=son;n++)h.push(n);h=K.karistir(h).slice(0,3).sort(function(a,b){return a-b});var j=0;for(var s=0;s<3;s++)S[s][x]=S[s][x]?h[j++]:0}return S}
function cizgi(k){return k.filter(function(s){return s.every(function(n){return!n||cek.indexOf(n)>=0})}).length}
function kur(){torba=[];for(var i=1;i<=90;i++)torba.push(i);K.karistir(torba);cek=[];t=2.5;benim=kartYap();rakip=kartYap();verilen={};olay='Kartlar dağıtıldı';olayT=3;
 Object.keys(UZAK).forEach(function(id){UZAK[id].kart=kartYap()});yolla()}
function ilan(d,kim){verilen[d]=kim;olay=kim+': '+ODUL[d]+'!';olayT=4;[523,659,784,1047].forEach(function(f,i){setTimeout(function(){A.bip(f,.25,'triangle',.12)},i*110)});A.patla(480,270,'#ffd36b',80,380);
 if(d===3)A.bitir(kim+' tombala yaptı!',cek.length+' taş çekildi.')}
function bak(kart,kim){var c=cizgi(kart);for(var d=1;d<=3;d++)if(c>=d&&!verilen[d])ilan(d,kim)}
function cekTas(){if(!torba.length)return;var n=torba.pop();cek.push(n);t=hiz;A.bip(880,.12);A.patla(110,150,'#fff',14);
 /* bu ekrandaki kartlar kendiliginden isaretlenir; telefondakiler oyuncunun basmasini bekler */
 bak(benim,'Siz');if(!Object.keys(UZAK).length)bak(rakip,'Televizyon');yolla()}
function yolla(){if(!KOP)return;Object.keys(UZAK).forEach(function(id){var u=UZAK[id];try{KOP.masaD(id,JSON.stringify({tip:'tombala',kart:u.kart,c:cek,son:cek[cek.length-1]||0,msg:olayT>0?olay:'',v:[!!verilen[1],!!verilen[2],!!verilen[3]]}))}catch(e){}})}
window.vxMasa=function(m){var a=String(m).split('\t'),id=a[1],u=UZAK[id];
 if(a[0]==='k'){if(!u){u=UZAK[id]={ad:String(a[2]||'Misafir').replace(/[<>&"'`]/g,'').slice(0,10),kart:kartYap()};olay=u.ad+' telefondan katıldı';olayT=3}yolla()}
 else if(a[0]==='h'&&u){var d=+a[3];if(d>=1&&d<=3&&!verilen[d]&&cizgi(u.kart)>=d){ilan(d,u.ad)}else if(d>=1){olay=u.ad+': henüz değil';olayT=2}yolla()}};
addEventListener('pagehide',function(){try{KOP&&KOP.masaKapat()}catch(e){}});
function baglan(){if(!KOP){olay='Telefonla katılma TV Box ve Android uygulamasında çalışır';olayT=3;return}try{var u=KOP.masaAc(),q=parent.vxQr;if(u&&q){var s=q(u);var i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.indexOf('xmlns')<0?s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'):s);qrAc=i}else{olay='Wi‑Fi bağlantısı gerekli';olayT=3}}catch(e){}}
function tus(k){if(k==='ok'){if(qrAc){qrAc='';return}t=0}else if(k==='ust'){if(qrAc)qrAc='';else baglan()}else if(k==='sag'){hiz=Math.max(2,hiz-1);olay='Her '+hiz+' saniyede bir taş';olayT=2}else if(k==='sol'){hiz=Math.min(8,hiz+1);olay='Her '+hiz+' saniyede bir taş';olayT=2}}
function ilerle(dt){olayT=Math.max(0,olayT-dt);if(qrAc)return;t-=dt;if(t<=0)cekTas()}
function kartCiz(g,k,x,y,w,ad){var h=w/9*1.12;K.kutu(g,x-10,y-30,w+20,h*3+40,14,'#f6ecd6');K.yazi(g,ad,x,y-15,15,'#5a3d12','left');
 k.forEach(function(s,r){s.forEach(function(n,c){var X=x+c*w/9,Y=y+r*h;g.fillStyle=(r+c)%2?'#eadcba':'#fffaf0';g.fillRect(X,Y,w/9-2,h-2);if(!n)return;if(cek.indexOf(n)>=0){g.fillStyle='#d6303f';g.beginPath();g.arc(X+w/18-1,Y+h/2-1,Math.min(w/18,h/2)-3,0,7);g.fill()}K.yazi(g,String(n),X+w/18-1,Y+h/2,h*.46,cek.indexOf(n)>=0?'#fff':'#2a1c08','center',1)})})}
function top_(g,x,y,r,n){var R=['#e8414f','#2f7fe8','#2fae63','#e8a81f','#8a4bd8'][n%5],d=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);d.addColorStop(0,'#fff');d.addColorStop(.3,R);d.addColorStop(1,'#0009');g.fillStyle=R;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle=d;g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,y,r*.58,0,7);g.fill();K.yazi(g,String(n),x,y+2,r*.62,'#1a1420','center',1)}
function ciz(g){K.zemin(g,'1757689216934-8c7907b44a28',.82);
 if(cek.length){top_(g,110,150,64,cek[cek.length-1]);cek.slice(-6,-1).reverse().forEach(function(n,i){top_(g,40+i*38,244,17,n)})}else K.yazi(g,'Hazır olun',110,150,22,'#fff');
 for(var n=1;n<=90;n++){var c=(n-1)%10,r=(n-1)/10|0,x=236+c*34,y=58+r*27,v=cek.indexOf(n)>=0;K.kutu(g,x,y,31,24,6,v?'#e7c384':'#ffffff14');K.yazi(g,String(n),x+15.5,y+13,13,v?'#2a1800':'#8f98b0')}
 for(var d=1;d<=3;d++){var y=70+(d-1)*74;K.kutu(g,596,y,344,62,14,verilen[d]?'#2fae6355':'#ffffff12');K.yazi(g,ODUL[d],616,y+31,21,'#fff','left');K.yazi(g,verilen[d]||'—',922,y+31,18,'#e7c384','right')}
 var u=Object.keys(UZAK);K.yazi(g,u.length?'Telefonda: '+u.map(function(i){return UZAK[i].ad}).join(', '):'▲ Telefonla katıl',768,300,15,'#b9c2d8');
 kartCiz(g,benim,36,368,430,'Sizin kartınız');kartCiz(g,rakip,494,368,430,u.length?'İkinci kart':'Televizyonun kartı');
 K.yazi(g,olayT>0?olay:'OK: hemen çek · ◀ ▶ hız',480,322,olayT>0?22:14,olayT>0?'#ffd36b':'#b9c2d8');
 if(qrAc){g.fillStyle='#05070ce8';g.fillRect(0,44,960,496);K.kutu(g,350,90,260,260,18,'#fff');if(K.tamam(qrAc))g.drawImage(qrAc,366,106,228,228);K.yazi(g,'Telefonla katılın',480,390,28,'#fff','center',1);K.yazi(g,'Aynı Wi‑Fi’da karekodu okutun. Kapatmak için OK.',480,428,17,'#b9c2d8')}
 A.ust(cek.length+' / 90')}
VXO({id:'tombala',ad:'Tombala',nasil:'Taşlar sırayla çekilir. Bu ekrandaki kartlar kendiliğinden işaretlenir. Telefonla katılanlar kendi kartını telefonundan takip eder (yukarı tuşu).',kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
