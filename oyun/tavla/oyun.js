(function(){'use strict';
/* Tavla. Herkesin taslari kendi yonunden: 24..1 ilerler, 25 = kirik, 0 = toplanan */
var A=VXO.api,K=KIT,KOP=window.VxTv&&window.VxTv.masaAc?window.VxTv:null,UZAK={},qrAc=null;
var tip=0,bekle=true,O=[],B=[],sira=0,zar=[],kalan=[],faz='at',secF=-1,secT=0,botT=0,sure=0,olay='',olayT=0,bitis=0,kazanan=-1,mars=false,yT=0,zarT=1,yigin=[],ilk=true;
function soyle(t,s){olay=t;olayT=s||3}
function yeni(){var b=[];for(var i=0;i<26;i++)b.push(0);b[24]=2;b[13]=5;b[8]=3;b[6]=5;return b}
function kopya(s){return[s[0].slice(),s[1].slice()]}
/* tek hamle mumkun mu: s tahta, k oyuncu; donus hedef nokta ya da -1 */
function hedef(s,k,f,d){var me=s[k],op=s[1-k];if(!me[f])return-1;if(me[25]&&f!==25)return-1;var t=f-d;
 if(t>=1)return op[25-t]>1?-1:t;
 for(var i=7;i<=25;i++)if(me[i])return-1;if(t<0)for(i=f+1;i<=6;i++)if(me[i])return-1;return 0}
function uygula(s,k,f,t){var n=kopya(s);n[k][f]--;n[k][t]++;var kir=false;if(t>=1&&t<=24&&n[1-k][25-t]===1){n[1-k][25-t]=0;n[1-k][25]++;kir=true}return{s:n,kir:kir}}
var memo;
function enCok(s,k,ds){if(!ds.length)return 0;var key=s[0].join()+'|'+s[1].join()+'|'+ds.join();if(memo[key]!==undefined)return memo[key];var en=0;
 for(var i=0;i<ds.length&&en<ds.length;i++){if(ds.indexOf(ds[i])<i)continue;var r=ds.slice();r.splice(i,1);for(var f=25;f>=1&&en<ds.length;f--){var t=hedef(s,k,f,ds[i]);if(t<0)continue;en=Math.max(en,1+enCok(uygula(s,k,f,t).s,k,r))}}
 memo[key]=en;return en}
/* kurala uygun ilk hamleler: olabildigince cok zar, tek zarsa buyugu */
function hamleler(s,k,ds){memo={};var m=enCok(s,k,ds),l=[];if(!m)return l;
 for(var i=0;i<ds.length;i++){if(ds.indexOf(ds[i])<i)continue;var r=ds.slice();r.splice(i,1);for(var f=25;f>=1;f--){var t=hedef(s,k,f,ds[i]);if(t<0)continue;if(1+enCok(uygula(s,k,f,t).s,k,r)===m)l.push({f:f,d:ds[i],t:t})}}
 if(m===1&&ds.length===2){var buyuk=Math.max(ds[0],ds[1]);if(l.some(function(h){return h.d===buyuk}))l=l.filter(function(h){return h.d===buyuk})}return l}
/* bilgisayar: tum zar sonuclarini puanlar */
function puanla(s,k){var me=s[k],op=s[1-k],p=0,i,gerideOp=0;for(i=25;i>=1;i--)if(op[i]){gerideOp=i;break}
 var temas=false,gm=0;for(i=25;i>=1;i--)if(me[i]){gm=i;break}temas=gm+gerideOp>25;
 for(i=1;i<=25;i++)p-=me[i]*i;for(i=1;i<=25;i++)p+=op[i]*i*.6;p+=me[0]*4+op[25]*12;
 for(i=1;i<=24;i++){if(me[i]>=2&&temas)p+=(i<=8?9:i<=13?4:2);if(me[i]>4)p-=(me[i]-4)*2;
  if(me[i]===1&&temas){var tehdit=0,o=25-i;/* rakip koordinatinda bu nokta o; rakip buyukten kucuge gelir */
   for(var j=o+1;j<=25;j++)if(op[j]){var u=j-o;tehdit+=u<=6?1:u<=12?.4:0}
   if(tehdit)p-=Math.min(tehdit,2)*(7+(25-i)*.6)}}
 return p}
function enIyi(s,k,ds){var bak={},sec=null,en=-1e9;
 (function git(st,r,yol){var l=hamleler(st,k,r);if(!l.length){var key=st[0].join()+st[1].join();if(bak[key])return;bak[key]=1;var p=puanla(st,k)+Math.random()*.5;if(p>en){en=p;sec=yol}return}
  l.forEach(function(h){var n=r.slice();n.splice(n.indexOf(h.d),1);var s2=uygula(st,k,h.f,h.t).s;var key='a'+s2[0].join()+s2[1].join()+n.join();if(bak[key])return;bak[key]=1;git(s2,n,yol.concat([h]))})})(s,ds,[]);
 return sec||[]}
function basla(){var t=Object.keys(UZAK).slice(0,2);
 if(tip===2){O=t.map(function(id){return{ad:UZAK[id],id:id}});while(O.length<2)O.push(O.length?{ad:'Bilgisayar',bot:true}:{ad:'Siz',tv:true})}
 else O=tip===1?[{ad:'Beyaz',tv:true},{ad:'Kırmızı',tv:true}]:[{ad:'Siz',tv:true},{ad:'Bilgisayar',bot:true}];
 B=[yeni(),yeni()];bekle=false;kazanan=-1;bitis=0;ilk=true;var a,b;do{a=1+(Math.random()*6|0);b=1+(Math.random()*6|0)}while(a===b);sira=a>b?0:1;soyle('Başlama zarı '+a+' - '+b+': '+O[sira].ad+' başlıyor',4);hazirla()}
function kur(){qrAc=null;bekle=false;B=[yeni(),yeni()];O=[];if(tip===2){bekle=true;baglan();yolla();return}basla()}
function hazirla(){faz='at';zar=[];kalan=[];secF=-1;sure=60;botT=.9;yigin=[];A.bip(660,.08);yolla()}
function zarAt(){if(faz!=='at')return;var a=1+(Math.random()*6|0),b=1+(Math.random()*6|0);zar=[a,b];kalan=a===b?[a,a,a,a]:[a,b];zarT=0;faz='oyna';[0,90,180].forEach(function(t){setTimeout(function(){A.bip(220+Math.random()*200,.05,'square',.05)},t)});
 var l=hamleler(B,sira,kalan),r9=O.filter(function(x,i){return i!==sira})[0].ad;if(!l.length){K.laf(r9,'gele');soyle(O[sira].ad+': '+a+'-'+b+', oynayacak hamle yok',3);faz='gec';botT=2.2}else{if(a===b)K.laf(r9,'dubes');if(a===b)soyle(['Hep yek','Dubara','Dü se','Dört cihar','Dü beş','Dü şeş'][a-1]+'!',2.5);secF=l[0].f;botT=1.1}yolla()}
function oyna(h){var r=uygula(B,sira,h.f,h.t);B=r.s;kalan.splice(kalan.indexOf(h.d),1);A.bip(r.kir?180:520,r.kir?.25:.07,r.kir?'sawtooth':'triangle');if(r.kir){soyle(O[sira].ad+' pul kırdı!',2);K.laf(O[sira].ad,'kir');var x=yer(sira,h.t,0);K.patlat(x[0],x[1],30,220)}
 if(B[sira][0]===15){kazanan=sira;mars=B[1-sira][0]===0;K.laf(O[sira].ad,mars?'mars':'kazan');faz='bitti';bitis=5;[523,659,784,1047,1319].forEach(function(f,j){setTimeout(function(){A.bip(f,.25,'triangle',.12)},j*110)});K.patlat(480,260,100,400);yolla();return}
 var l=kalan.length?hamleler(B,sira,kalan):[];if(!l.length){faz='gec';botT=.9}else if(!l.some(function(x){return x.f===h.t}))secF=l[0].f;else secF=h.t;yolla()}
function gec(){sira=1-sira;hazirla()}
function elle(f,t){if(faz!=='oyna')return false;var h=hamleler(B,sira,kalan).filter(function(x){return x.f===f&&x.t===t}).sort(function(a,b){return a.d-b.d})[0];if(!h)return false;oyna(h);return true}
function otomatik(){if(faz==='at')zarAt();else if(faz==='oyna'){var l=enIyi(B,sira,kalan);if(l.length)oyna(l[0]);else gec()}else if(faz==='gec')gec()}
function yolla(){if(!KOP)return;Object.keys(UZAK).forEach(function(id){var x=-1;O.forEach(function(p,i){if(p.id===id)x=i});var d={tip:'tavla',msg:bekle?'Masadasınız. Oyun televizyondan başlatılacak.':x<0?'Masa dolu, sıradaki oyunda katılacaksınız.':faz==='bitti'?O[kazanan].ad+(mars?' mars yaptı!':' kazandı!'):K.lafAl()||(olayT>0?olay:'')};
 if(x>=0&&!bekle){d.ben=B[x];d.op=B[1-x];d.s=sira===x&&faz!=='bitti';d.f=faz;d.z=zar;d.k=kalan;d.sn=Math.ceil(sure);d.rakip=O[1-x].ad;d.renk=x;if(d.s&&faz==='oyna'){var g={};hamleler(B,x,kalan).forEach(function(h){g[h.f+'-'+h.t]=[h.f,h.t]});d.h=Object.keys(g).map(function(k){return g[k]})}}
 try{KOP.masaD(id,JSON.stringify(d))}catch(e){}})}
window.vxMasa=function(m){var a=String(m).split('\t'),id=a[1];
 if(a[0]==='k'){if(!UZAK[id]){UZAK[id]=String(a[2]||'Misafir').replace(/[<>&"'`]/g,'').slice(0,10);soyle(UZAK[id]+' telefondan katıldı')}yolla()}
 else if(a[0]==='h'&&UZAK[id]&&!bekle&&faz!=='bitti'){var p=O[sira],d=+a[3];if(!p||p.id!==id)return;if(d===900)zarAt();else if(d>=1000&&d<1800){d-=1000;elle(d/30|0,d%30)}yolla()}};
addEventListener('pagehide',function(){try{KOP&&KOP.masaKapat()}catch(e){}});
function baglan(){if(!KOP){soyle('Telefonla katılma TV Box ve Android uygulamasında çalışır',4);return}try{var u=KOP.masaAc(),q=parent.vxQr;if(u&&q){var s=q(u),i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.indexOf('xmlns')<0?s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'):s);qrAc=i}else soyle('Wi‑Fi bağlantısı gerekli')}catch(e){}}
function secenek(){var l=hamleler(B,sira,kalan),f=[];l.forEach(function(h){if(f.indexOf(h.f)<0)f.push(h.f)});return{l:l,f:f.sort(function(a,b){return b-a})}}
function hedefler(l,f){var t=[];l.forEach(function(h){if(h.f===f&&t.indexOf(h.t)<0)t.push(h.t)});return t}
var tut=false;
function tus(k){
 if(bekle){if(k==='ok'){qrAc=null;basla()}else if(k==='ust'&&!qrAc)baglan();return}
 if(qrAc){qrAc=null;return}
 if(k==='ust'){baglan();return}
 var p=O[sira];if(!p||!p.tv||faz==='bitti')return;
 if(faz==='at'){if(k==='ok')zarAt();return}
 if(faz!=='oyna')return;var s=secenek();if(s.f.indexOf(secF)<0){secF=s.f[0];tut=false}
 var adim=k==='sol'?1:k==='sag'?-1:0;if(sira===1)adim=-adim;
 if(!tut){if(adim)secF=s.f[(s.f.indexOf(secF)+adim+s.f.length)%s.f.length];else if(k==='ok'){var t=hedefler(s.l,secF);if(t.length===1)elle(secF,t[0]);else{tut=true;secT=t[0]}}}
 else{var tl=hedefler(s.l,secF);if(adim)secT=tl[(tl.indexOf(secT)+adim+tl.length)%tl.length];else if(k==='ok'){tut=false;elle(secF,secT)}else if(k==='alt')tut=false}}
function ilerle(dt){olayT=Math.max(0,olayT-dt);zarT=Math.min(1,zarT+dt*2.2);yT-=dt;if(yT<=0){yT=1;yolla()}
 if(bekle)return;
 if(faz==='bitti'){if(bitis>-90){bitis-=dt;if(Math.random()<dt*3)K.patlat(120+Math.random()*720,90+Math.random()*240,55,300);if(bitis<=0){bitis=-99;A.bitir(O[kazanan].ad==='Siz'?'Kazandınız!':O[kazanan].ad+' kazandı!',mars?'Mars!':'Yeni oyun için Tekrar oyna.')}}return}
 if(qrAc)return;var p=O[sira];if(faz!=='oyna')tut=false;K.bekle(dt,!p.bot&&faz!=='gec',O[1-sira].ad==='Siz'?'Bilgisayar':O[1-sira].ad);
 if(faz==='gec'){botT-=dt;if(botT<=0)gec();return}
 if(p.bot){botT-=dt;if(botT<=0){botT=.75;otomatik()}return}
 if(p.id){sure-=dt;var sessiz=KOP&&KOP.masaYas&&KOP.masaYas(p.id)>=8;if(sure<=0||sessiz&&sure<55){soyle(p.ad+' için otomatik oynandı');otomatik();sure=30}}}
/* ekran: nokta 1..24 oyuncu 0'a gore; 1 sag alt */
var SOL=170,GEN=620,UST=64,ALT=514,W=46;
function px(n){var i=n<=12?12-n:n-13;return SOL+23+i*48+(i>=6?44:0)}
function yer(k,p,sirasi){var n=k===0?p:25-p,adet=Math.min(sirasi,4);if(p===25)return[480,k===0?360-adet*22:220+adet*22];if(p===0)return[860,k===0?470-sirasi*10:90+sirasi*10];var alt=n<=12;return[px(n),alt?ALT-22-adet*38:UST+22+adet*38]}
function pul(g,x,y,k,r){var d=g.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r);d.addColorStop(0,k?'#ff9b8f':'#fffef8');d.addColorStop(.7,k?'#c0182a':'#e8dcc0');d.addColorStop(1,k?'#6d0812':'#a8987a');g.save();g.shadowColor='#000a';g.shadowBlur=6;g.shadowOffsetY=3;g.fillStyle=d;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore();g.strokeStyle=k?'#ffffff44':'#00000022';g.lineWidth=2;g.beginPath();g.arc(x,y,r*.6,0,7);g.stroke()}
function zarCiz(g,x,y,v,sonuk){var s=56;g.save();g.translate(x,y);if(zarT<1){g.rotate((1-zarT)*6);g.translate(0,-(1-zarT)*60)}g.globalAlpha=sonuk?.35:1;K.kutu(g,-s/2,-s/2,s,s,12,'#fffdf6');var N={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]}[v];g.fillStyle='#181820';N.forEach(function(i){g.beginPath();g.arc((i%3-1)*15,((i/3|0)-1)*15,5.5,0,7);g.fill()});g.restore()}
function ciz(g){K.zemin(g,'1652634213812-f0deeb1de78e',.45);
 K.kutu(g,0,0,960,44,0,'#000000a0');K.yazi(g,'TAVLA',22,23,22,'#ffd36b','left',1);
 if(bekle){var ad=Object.keys(UZAK).map(function(i){return UZAK[i]});qrCiz(g,'Aynı Wi‑Fi’da karekodu okutun. İki kişi.');K.yazi(g,ad.length?'Masada: '+ad.join(', '):'Oyuncu bekleniyor…',480,446,20,'#ffd36b');K.yazi(g,'Hazır olunca OK',480,486,17,'#fff');return}
 K.kutu(g,SOL-14,UST-12,GEN+56,ALT-UST+24,14,'#6b3f1f');K.kutu(g,SOL-2,UST-2,296,ALT-UST+4,6,'#e4c48c');K.kutu(g,SOL+330,UST-2,296,ALT-UST+4,6,'#e4c48c');
 var s=!bekle&&O[sira]&&O[sira].tv&&faz==='oyna'?secenek():null;
 for(var n=1;n<=24;n++){var x=px(n),alt=n<=12;g.fillStyle=n%2?'#8c2f24':'#3f2a1c';g.beginPath();g.moveTo(x-22,alt?ALT:UST);g.lineTo(x+22,alt?ALT:UST);g.lineTo(x,alt?ALT-180:UST+180);g.fill()}
 [0,1].forEach(function(k){for(var p=1;p<=25;p++){var c=B[k][p];for(var i=0;i<Math.min(c,5);i++){var q=yer(k,p,i);pul(g,q[0],q[1],k,19)}if(c>5){var q2=yer(k,p,4);K.yazi(g,String(c),q2[0],q2[1]+1,18,k?'#fff':'#222','center',1)}}
  for(var i2=0;i2<B[k][0];i2++){K.kutu(g,836,k===0?482-i2*11:78+i2*11,48,9,3,k?'#c0182a':'#f3ead2')}K.yazi(g,String(B[k][0]),860,k===0?510-B[k][0]*11-18:92+B[k][0]*11,18,'#ffd36b','center',1)});
 /* secim isaretleri */
 if(s&&s.f.length){var f=s.f.indexOf(secF)>=0?secF:s.f[0];var halka=function(p,renk){var c=B[sira][p],q=yer(sira,p,Math.max(0,Math.min(c,5)-1));g.strokeStyle=renk;g.lineWidth=5;g.beginPath();g.arc(q[0],q[1],23,0,7);g.stroke()};
  s.f.forEach(function(x){halka(x,x===f?'#1de9b6':'#1de9b655')});var isaret=function(p,ana){if(p===0){g.strokeStyle=ana?'#ffd000':'#ffd00077';g.lineWidth=4;g.strokeRect(832,sira===0?320:64,56,200);return}var c=B[sira][p],q=yer(sira,p,Math.min(c,4));g.strokeStyle=ana?'#ffd000':'#ffd00077';g.lineWidth=ana?5:3;g.setLineDash([7,5]);g.beginPath();g.arc(q[0],q[1],20,0,7);g.stroke();g.setLineDash([])};
  hedefler(s.l,f).forEach(function(t){isaret(t,tut&&t===secT)})}
 /* sol panel */
 O.forEach(function(p,i){var y=i===0?456:102,on=sira===i&&faz!=='bitti';K.kutu(g,10,y-34,140,68,12,on?'#ffd36b':'#00000080');pul(g,32,y-10,i,12);K.yazi(g,p.ad,92,y-10,16,on?'#1c1200':'#fff','center',1);var pip=0;for(var j=1;j<=25;j++)pip+=B[i][j]*j;K.yazi(g,'Sayım '+pip,80,y+18,13,on?'#1c1200':'#b9a58a')});
 if(zar.length){var kl=kalan.slice(),ds=zar[0]===zar[1]?[zar[0],zar[0]]:zar;ds.forEach(function(v,i){var kul=kl.indexOf(v)<0;if(!kul&&zar[0]!==zar[1])kl.splice(kl.indexOf(v),1);zarCiz(g,48+i*66,280,v,zar[0]===zar[1]?!kalan.length:kul)});if(zar[0]===zar[1]&&kalan.length)K.yazi(g,'×'+kalan.length,80,330,18,'#ffd36b','center',1)}
 var p=O[sira],mes=faz==='at'?(p.tv?'OK: zar at':p.id?p.ad+' telefondan atıyor':''):faz==='oyna'&&p.tv?(tut?'Nereye? ◀ ▶ · OK':'Pul seçin ◀ ▶ · OK'):'';
 if(mes){K.kutu(g,10,190,140,40,10,'#00000090');K.yazi(g,mes,80,210,13,'#fff')}
 if(olayT>0&&faz!=='bitti'){K.kutu(g,240,268,480,40,20,'#000000c0');K.yazi(g,olay,480,289,18,'#ffd36b','center',1)}
 if(faz==='bitti'){K.kutu(g,220,190,520,150,30,'rgba(12,16,40,.95)');g.strokeStyle='#ffd36b';g.lineWidth=5;g.stroke();K.yazi(g,mars?'MARS!':'KAZANAN',480,238,44,'#ffd36b','center',1);K.yazi(g,O[kazanan].ad,480,298,34,'#fff')}
 K.cay(g,912,280,34);K.lafCiz(g,480,236);K.solen(g);if(qrAc)qrCiz(g,'Yeni oyuncular sıradaki oyunda oturur. Kapatmak için OK.')}
function qrCiz(g,alt){g.fillStyle='#05070cee';g.fillRect(0,44,960,496);K.kutu(g,350,76,260,260,18,'#fff');if(qrAc&&K.tamam(qrAc))g.drawImage(qrAc,366,92,228,228);else K.yazi(g,'Karekod yok',480,206,20,'#333');K.yazi(g,'Telefonla katılın',480,368,28,'#fff','center',1);K.yazi(g,alt,480,402,17,'#b9c2d8')}
VXO({id:'tavla',ad:'Tavla',nasil:'Zarları atın, pullarınızı kendi evinize getirip toplayın. Tek kalan rakip pulu kırabilirsiniz. Kumandayla pulu seçip OK’e basın.',modlar:[['Bilgisayara karşı',function(){tip=0}],['İki kişi, kumandayla',function(){tip=1}],['Telefonlarla',function(){tip=2}]],kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
