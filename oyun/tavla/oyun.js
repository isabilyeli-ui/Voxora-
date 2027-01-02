(function(){'use strict';
/* Tavla. Herkesin taslari kendi yonunden: 24..1 ilerler, 25 = kirik, 0 = toplanan */
var A=VXO.api,K=KIT,KOP=window.VxTv&&window.VxTv.masaAc?window.VxTv:null,UZAK={},qrAc=null;
var tip=0,bekle=true,O=[],B=[],sira=0,zar=[],kalan=[],faz='at',secF=-1,secT=0,botT=0,sure=0,olay='',olayT=0,bitis=0,kazanan=-1,mars=false,yT=0,zarT=1,yigin=[],ilk=true,mqr=null,seyirci=null,ucus=null;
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
function basla(){var t=Object.keys(UZAK).slice(0,2);K.sifirla();var kk=K.kisiler(2),bot={ad:kk[0].ad,bot:true};seyirci=kk[1].ad;ucus=null;
 if(tip===2){O=t.map(function(id){return{ad:UZAK[id],id:id}});while(O.length<2)O.push(O.length?bot:{ad:'Siz',tv:true})}
 else O=tip===1?[{ad:'Beyaz',tv:true},{ad:'Kırmızı',tv:true}]:[{ad:'Siz',tv:true},bot];
 mqr=KOP?karekod():null;B=[yeni(),yeni()];bekle=false;kazanan=-1;bitis=0;ilk=true;var a,b;do{a=1+(Math.random()*6|0);b=1+(Math.random()*6|0)}while(a===b);sira=a>b?0:1;soyle('Başlama zarı '+a+' - '+b+': '+O[sira].ad+' başlıyor',4);hazirla()}
function kur(){qrAc=null;bekle=false;B=[yeni(),yeni()];O=[];if(tip===2){bekle=true;baglan();yolla();return}basla()}
function hazirla(){faz='at';zar=[];kalan=[];secF=-1;sure=60;botT=.9;yigin=[];A.bip(660,.08);yolla()}
function zarAt(){if(faz!=='at')return;var a=1+(Math.random()*6|0),b=1+(Math.random()*6|0);zar=[a,b];kalan=a===b?[a,a,a,a]:[a,b];zarT=0;faz='oyna';K.ses('zar');
 var l=hamleler(B,sira,kalan),r9=O.filter(function(x,i){return i!==sira})[0].ad;if(!l.length){K.laf(r9,'gele');soyle(O[sira].ad+': '+a+'-'+b+', oynayacak hamle yok',3);faz='gec';botT=2.2}else{if(a===b)K.laf(r9,'dubes');if(a===b)soyle(['Hep yek','Dubara','Dü se','Dört cihar','Dü beş','Dü şeş'][a-1]+'!',2.5);secF=l[0].f;botT=1.1}yolla()}
function oyna(h){var nf=B[sira][h.f],a0=yer(sira,h.f,Math.min(nf,5)-1),r=uygula(B,sira,h.f,h.t);var a1=yer(sira,h.t,Math.min(r.s[sira][h.t],5)-1);ucus={a:a0,b:a1,t:0,k:sira,p:h.t};K.ses('pul');B=r.s;kalan.splice(kalan.indexOf(h.d),1);if(r.kir)A.bip(180,.25,'sawtooth');if(r.kir){soyle(O[sira].ad+' pul kırdı!',2);K.laf(O[sira].ad,'kir');var x=yer(sira,h.t,0);K.patlat(x[0],x[1],30,220)}
 if(B[sira][0]===15){kazanan=sira;mars=B[1-sira][0]===0;K.laf(O[sira].ad,mars?'mars':'kazan');K.defter.ekle(O[sira].ad,'tavla',mars?2:1);K.sil('tavla');faz='bitti';bitis=5;[523,659,784,1047,1319].forEach(function(f,j){setTimeout(function(){A.bip(f,.25,'triangle',.12)},j*110)});K.patlat(480,260,100,400);yolla();return}
 var l=kalan.length?hamleler(B,sira,kalan):[];if(!l.length){faz='gec';botT=.9}else if(!l.some(function(x){return x.f===h.t}))secF=l[0].f;else secF=h.t;yolla()}
function gec(){sira=1-sira;hazirla()}
function elle(f,t){if(faz!=='oyna')return false;var h=hamleler(B,sira,kalan).filter(function(x){return x.f===f&&x.t===t}).sort(function(a,b){return a.d-b.d})[0];if(!h)return false;oyna(h);return true}
function otomatik(){if(faz==='at')zarAt();else if(faz==='oyna'){var l=enIyi(B,sira,kalan);if(l.length)oyna(l[0]);else gec()}else if(faz==='gec')gec()}
function yolla(){if(!KOP)return;Object.keys(UZAK).forEach(function(id){var x=-1;O.forEach(function(p,i){if(p.id===id)x=i});var d={tip:'tavla',msg:bekle?'Masadasınız. Oyun televizyondan başlatılacak.':x<0?'Masa dolu, sıradaki oyunda katılacaksınız.':faz==='bitti'?O[kazanan].ad+(mars?' mars yaptı!':' kazandı!'):K.lafAl()||(olayT>0?olay:'')};
 if(x>=0&&!bekle){d.ben=B[x];d.op=B[1-x];d.s=sira===x&&faz!=='bitti';d.f=faz;d.z=zar;d.k=kalan;d.sn=Math.ceil(sure);d.rakip=O[1-x].ad;d.renk=x;if(d.s&&faz==='oyna'){var g={};hamleler(B,x,kalan).forEach(function(h){g[h.f+'-'+h.t]=[h.f,h.t]});d.h=Object.keys(g).map(function(k){return g[k]})}}
 try{KOP.masaD(id,JSON.stringify(d))}catch(e){}})}
window.vxMasa=function(m){var a=String(m).split('\t'),id=a[1];
 if(a[0]==='k'){if(!UZAK[id]){UZAK[id]=String(a[2]||'Misafir').replace(/[<>&"'`]/g,'').slice(0,10);soyle(UZAK[id]+' telefondan katıldı');if(!bekle&&O[1]&&O[1].bot)O[1]={ad:UZAK[id],id:id}}yolla()}
 else if(a[0]==='h'&&UZAK[id]&&!bekle&&faz!=='bitti'){var p=O[sira],d=+a[3];if(!p||p.id!==id)return;if(d===900)zarAt();else if(d>=1000&&d<1800){d-=1000;elle(d/30|0,d%30)}yolla()}};
addEventListener('pagehide',function(){try{if(!parent.__aile)KOP&&KOP.masaKapat()}catch(e){}});
function karekod(){try{var u=KOP.masaAc(),q=parent.vxQr;if(u&&q){var s=q(u),i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.indexOf('xmlns')<0?s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'):s);return i}}catch(e){}return null}
function baglan(){if(!KOP){soyle('Telefonla katılma TV Box ve Android uygulamasında çalışır',4);return}qrAc=karekod();if(!qrAc)soyle('Wi‑Fi bağlantısı gerekli')}
function secenek(){var l=hamleler(B,sira,kalan),f=[];l.forEach(function(h){if(f.indexOf(h.f)<0)f.push(h.f)});return{l:l,f:f.sort(function(a,b){return b-a})}}
function hedefler(l,f){var t=[];l.forEach(function(h){if(h.f===f&&t.indexOf(h.t)<0)t.push(h.t)});return t}
var tut=false;
function nokta(p){if(p===0)return[860,sira===0?420:150];if(p===25)return[480,sira===0?340:240];var c=B[sira][p];return yer(sira,p,Math.max(0,Math.min(c,5)-1))}
/* ok tusu ekranda o yondeki en yakin secime gider */
function yonle(l,simdiki,k){var c=nokta(simdiki),en=null,ep=1e9;l.forEach(function(x){if(x===simdiki)return;var q=nokta(x),dx=q[0]-c[0],dy=q[1]-c[1],ana=k==='sol'?-dx:k==='sag'?dx:k==='ust'?-dy:dy,yan=k==='sol'||k==='sag'?Math.abs(dy):Math.abs(dx);if(ana<=8)return;var puan=ana+yan*(k==='sol'||k==='sag'?1.6:.5);if(puan<ep){ep=puan;en=x}});
 if(en===null&&(k==='sol'||k==='sag')){var s=l.slice().sort(function(a,b){return nokta(a)[0]-nokta(b)[0]||nokta(a)[1]-nokta(b)[1]});en=s[(s.indexOf(simdiki)+(k==='sag'?1:s.length-1))%s.length]}return en===null?simdiki:en}
function geri(){if(qrAc){qrAc=null;return true}if(tut){tut=false;soyle('Vazgeçildi, başka pul seçin',1.5);return true}return false}
function tus(k){
 if(bekle){if(k==='ok'){qrAc=null;basla()}else if(k==='ust'&&!qrAc)baglan();return}
 if(qrAc){qrAc=null;return}
 var p=O[sira];if(!p||!p.tv||faz!=='oyna'){if(k==='ok'&&p&&p.tv&&faz==='at')zarAt();else if(k==='ust')baglan();return}
 var s=secenek();if(s.f.indexOf(secF)<0){secF=s.f[0];tut=false}
 if(!tut){if(k==='ok'){var t=hedefler(s.l,secF);if(t.length===1)elle(secF,t[0]);else{tut=true;secT=t[0]}}else secF=yonle(s.f,secF,k)}
 else{var tl=hedefler(s.l,secF);if(k==='ok'){tut=false;elle(secF,secT)}else{var y=yonle(tl,secT,k);if(y===secT&&k==='alt')tut=false;else secT=y}}}
function sakla(){if(bekle||tip===2||faz==='bitti'||!O.length)return;K.sakla('tavla',{tip:tip,O:O,B:B,sira:sira,zar:zar,kalan:kalan,faz:faz,seyirci:seyirci})}
function devam(){var d=K.yarim('tavla');if(!d)return kur();K.sifirla();tip=d.tip;O=d.O;O.forEach(function(p,i){if(p.id){O[i]={ad:K.kisiler(1)[0].ad,bot:true}}});B=d.B;sira=d.sira;zar=d.zar;kalan=d.kalan;faz=d.faz;seyirci=d.seyirci;bekle=false;qrAc=null;kazanan=-1;bitis=0;tut=false;ucus=null;zarT=1;sure=60;botT=1.2;secF=faz==='oyna'&&hamleler(B,sira,kalan).length?hamleler(B,sira,kalan)[0].f:-1;if(faz==='oyna'&&secF<0)faz='gec';mqr=KOP?karekod():null;soyle('Kaldığınız yerden devam');yolla()}
function ilerle(dt){olayT=Math.max(0,olayT-dt);zarT=Math.min(1,zarT+dt*1.25);if(ucus){ucus.t+=dt*2.6;if(ucus.t>=1)ucus=null}yT-=dt;if(yT<=0){yT=1;yolla();sakla()}
 if(bekle)return;
 if(faz==='bitti'){if(bitis>-90){bitis-=dt;if(Math.random()<dt*3)K.patlat(120+Math.random()*720,90+Math.random()*240,55,300);if(bitis<=0){bitis=-99;A.bitir(O[kazanan].ad==='Siz'?'Kazandınız!':O[kazanan].ad+' kazandı!',mars?'Mars!':'Yeni oyun için Tekrar oyna.')}}return}
 if(qrAc)return;var p=O[sira];if(faz!=='oyna')tut=false;K.bekle(dt,!p.bot&&faz!=='gec');
 if(faz==='gec'){botT-=dt;if(botT<=0)gec();return}
 if(p.bot){if(zarT<1)return;botT-=dt;if(botT<=0){botT=.75;otomatik()}return}
 if(p.id){sure-=dt;var sessiz=KOP&&KOP.masaYas&&KOP.masaYas(p.id)>=8;if(sure<=0||sessiz&&sure<55){soyle(p.ad+' için otomatik oynandı');otomatik();sure=30}}}
/* ekran: nokta 1..24 oyuncu 0'a gore; 1 sag alt */
var SOL=170,GEN=620,UST=64,ALT=514,W=46;
function px(n){var i=n<=12?12-n:n-13;return SOL+23+i*48+(i>=6?44:0)}
function yer(k,p,sirasi){var n=k===0?p:25-p,adet=Math.min(sirasi,4);if(p===25)return[480,k===0?360-adet*22:220+adet*22];if(p===0)return[860,k===0?470-sirasi*10:90+sirasi*10];var alt=n<=12;return[px(n),alt?ALT-22-adet*38:UST+22+adet*38]}
function pul(g,x,y,k,r){var d=g.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r);d.addColorStop(0,k?'#ff9b8f':'#fffef8');d.addColorStop(.7,k?'#c0182a':'#e8dcc0');d.addColorStop(1,k?'#6d0812':'#a8987a');g.save();g.shadowColor='#000a';g.shadowBlur=6;g.shadowOffsetY=3;g.fillStyle=d;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore();g.strokeStyle=k?'#ffffff44':'#00000022';g.lineWidth=2;g.beginPath();g.arc(x,y,r*.6,0,7);g.stroke()}
function zarCiz(g,x,y,v,sonuk,i){var s=52,k=1-zarT;g.save();if(k>0){var zp=Math.abs(Math.sin(zarT*Math.PI*3))*k*90,yon=sira===0?1:-1;x+=yon*(260+i*30)*k*k;y+=(i?26:-26)*k-zp;v=zarT<.72?1+((zarT*23+i*3|0)%6):v;g.fillStyle='#0006';g.beginPath();g.ellipse(x,y+zp+30,26-zp*.12,8,0,0,7);g.fill()}
 g.translate(x,y);if(k>0)g.rotate(k*(i?-11:9));g.globalAlpha=sonuk?.35:1;K.kutu(g,-s/2,-s/2,s,s,12,'#fffdf6');var N={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]}[v];g.fillStyle='#181820';N.forEach(function(i){g.beginPath();g.arc((i%3-1)*15,((i/3|0)-1)*15,5.5,0,7);g.fill()});g.restore()}
function ciz(g){K.zemin(g,'1652634213812-f0deeb1de78e',.62);
 K.kutu(g,0,0,960,44,0,'#000000a0');K.yazi(g,'TAVLA',22,23,22,'#ffd36b','left',1);
 if(bekle){var ad=Object.keys(UZAK).map(function(i){return UZAK[i]});qrCiz(g,'Aynı Wi‑Fi’da karekodu okutun. İki kişi.');K.yazi(g,ad.length?'Masada: '+ad.join(', '):'Oyuncu bekleniyor…',480,446,20,'#ffd36b');K.yazi(g,'Hazır olunca OK',480,486,17,'#fff');return}
 tahta(g);
 var s=!bekle&&O[sira]&&O[sira].tv&&faz==='oyna'&&zarT>=1?secenek():null;
 [0,1].forEach(function(k){for(var p=1;p<=25;p++){var c=B[k][p];for(var i=0;i<Math.min(c,5);i++){if(ucus&&ucus.k===k&&ucus.p===p&&i===Math.min(c,5)-1)continue;var q=yer(k,p,i);pul(g,q[0],q[1],k,19)}if(c>5){var q2=yer(k,p,4);K.yazi(g,String(c),q2[0],q2[1]+1,18,k?'#fff':'#222','center',1)}}
  for(var i2=0;i2<B[k][0];i2++){K.kutu(g,836,k===0?482-i2*11:78+i2*11,48,9,3,k?'#c0182a':'#f3ead2')}K.yazi(g,String(B[k][0]),860,k===0?510-B[k][0]*11-18:92+B[k][0]*11,18,'#ffd36b','center',1)});
 /* secim isaretleri */
 if(s&&s.f.length){var f=s.f.indexOf(secF)>=0?secF:s.f[0];var halka=function(p,renk){var c=B[sira][p],q=yer(sira,p,Math.max(0,Math.min(c,5)-1));g.strokeStyle=renk;g.lineWidth=5;g.beginPath();g.arc(q[0],q[1],23,0,7);g.stroke()};
  s.f.forEach(function(x){halka(x,x===f?'#1de9b6':'#1de9b655')});var isaret=function(p,ana){if(p===0){g.strokeStyle=ana?'#ffd000':'#ffd00077';g.lineWidth=4;g.strokeRect(832,sira===0?320:64,56,200);return}var c=B[sira][p],q=yer(sira,p,Math.min(c,4));g.strokeStyle=ana?'#ffd000':'#ffd00077';g.lineWidth=ana?5:3;g.setLineDash([7,5]);g.beginPath();g.arc(q[0],q[1],20,0,7);g.stroke();g.setLineDash([])};
  hedefler(s.l,f).forEach(function(t){isaret(t,tut&&t===secT)})}
 if(ucus){var u=ucus.t;pul(g,ucus.a[0]+(ucus.b[0]-ucus.a[0])*u,ucus.a[1]+(ucus.b[1]-ucus.a[1])*u-Math.sin(u*3.14)*70,ucus.k,19+Math.sin(u*3.14)*5)}
 if(zarDugme()){var bx=sira===0?SOL+478:SOL+148;K.kutu(g,bx-84,262,168,54,27,'#ffd36b');K.yazi(g,'ZAR AT',bx,290,24,'#1c1200','center',1)}
 /* sol panel: oyuncular ve kahvehane ahalisi */
 O.forEach(function(p,i){var y=i===0?456:102,on=sira===i&&faz!=='bitti';K.kutu(g,10,y-34,140,68,12,on?'#ffd36b':'#000000b0');pul(g,30,y-10,i,11);K.yazi(g,p.ad,92,y-10,p.ad.length>10?13:16,on?'#1c1200':'#fff','center',1);var pip=0;for(var j=1;j<=25;j++)pip+=B[i][j]*j;K.yazi(g,'Sayım '+pip,80,y+18,13,on?'#1c1200':'#d9c9a5')});
 var r=O[1];if(r.bot){K.koltuk(r.ad,80,186,290,150);K.yuz(g,r.ad,80,186,42,sira===1&&faz!=='bitti')}else K.koltuk(r.ad,80,102,290,120);
 K.koltuk(O[0].ad,80,456,290,470);if(seyirci){K.koltuk(seyirci,80,354,290,380);K.yuz(g,seyirci,80,354,38)}
 if(zar.length){var kl=kalan.slice(),cift=zar[0]===zar[1],cx=sira===0?SOL+478:SOL+148;[0,1].forEach(function(i){var v=zar[i],kul;if(cift)kul=!kalan.length;else{kul=kl.indexOf(v)<0;if(!kul)kl.splice(kl.indexOf(v),1)}zarCiz(g,cx-34+i*68,289,v,kul&&zarT>=1,i)});if(cift&&kalan.length&&zarT>=1){K.kutu(g,cx+64,276,44,26,13,'#000000c0');K.yazi(g,'×'+kalan.length,cx+86,290,17,'#ffd36b','center',1)}}
 var p=O[sira],mes=faz==='at'?(p.tv?(DOK?'Zarı atın':'OK: zar at'):p.id?p.ad+' telefondan atıyor':''):faz==='oyna'&&p.tv?(tut?(DOK?'Yeşil yere dokunun':'Nereye? Oklar · OK · Geri: vazgeç'):(DOK?'Pula dokunun':'Pul seçin: oklar · OK')):'';
 if(olayT>0&&faz!=='bitti')mes=olay;
 if(mes){g.font='900 17px system-ui,sans-serif';var mw=Math.max(240,(g.measureText?g.measureText(mes).width:300)+40);K.kutu(g,510-mw/2,7,mw,32,16,olayT>0?'#7a1f12':'#00000099');K.yazi(g,mes,510,24,16,'#ffd36b','center',1)}
 if(faz==='bitti'){K.kutu(g,220,190,520,150,30,'rgba(12,16,40,.95)');g.strokeStyle='#ffd36b';g.lineWidth=5;g.stroke();K.yazi(g,mars?'MARS!':'KAZANAN',480,238,44,'#ffd36b','center',1);K.yazi(g,O[kazanan].ad,480,298,34,'#fff')}
 if(mqr&&!qrAc&&O[1].bot)K.miniQr(g,mqr,862,236);K.solen(g);K.sahne(g);if(qrAc)qrCiz(g,'Okutan, rakibin yerine oturur. Kapatmak için Geri.')}
function sedef(g,x,y,r){g.fillStyle='#f4ecd8';g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r,y);g.lineTo(x,y+r);g.lineTo(x-r,y);g.fill();g.fillStyle='#9fd0c9';g.beginPath();g.moveTo(x,y-r*.5);g.lineTo(x+r*.5,y);g.lineTo(x,y+r*.5);g.lineTo(x-r*.5,y);g.fill()}
function yildiz(g,x,y,r){g.save();g.translate(x,y);g.globalAlpha=.55;g.fillStyle='#7a4a22';for(var i=0;i<2;i++){g.fillRect(-r*.7,-r*.7,r*1.4,r*1.4);g.rotate(Math.PI/4)}g.globalAlpha=1;g.restore();sedef(g,x,y,r*.5)}
/* sedef kakmali ceviz tavla */
function tahta(g){var x0=SOL-16,y0=UST-14,w=GEN+60,h=ALT-UST+28;g.save();g.shadowColor='#000c';g.shadowBlur=24;g.shadowOffsetY=8;K.kutu(g,x0,y0,w,h,14,'#4a2610');g.restore();
 g.strokeStyle='#8a5326';g.lineWidth=1;for(var i=0;i<26;i++){var yy=y0+6+i*(h-12)/26;g.beginPath();g.moveTo(x0+6,yy);g.quadraticCurveTo(x0+w/2,yy+(i%3-1)*7,x0+w-6,yy);g.stroke()}
 g.strokeStyle='#d9a85c';g.lineWidth=2;g.strokeRect(x0+5,y0+5,w-10,h-10);
 for(var j=0;j<=22;j++){var xx=x0+14+j*(w-28)/22;sedef(g,xx,y0+6,5);sedef(g,xx,y0+h-6,5)}
 [SOL-2,SOL+330].forEach(function(bx){var gr=g.createLinearGradient(bx,UST,bx+296,ALT);gr.addColorStop(0,'#e9c98f');gr.addColorStop(.5,'#d9ac6c');gr.addColorStop(1,'#c8955a');K.kutu(g,bx,UST-2,296,ALT-UST+4,6,gr);yildiz(g,bx+74,289,26);yildiz(g,bx+222,289,26)});
 for(var n=1;n<=24;n++){var x=px(n),alt=n<=12,b=alt?ALT:UST,t=alt?ALT-180:UST+180,yon=alt?-1:1;g.fillStyle=n%2?'#7c241c':'#2e1a0d';g.beginPath();g.moveTo(x-22,b);g.lineTo(x+22,b);g.lineTo(x,t);g.fill();g.strokeStyle='#f1dfb4';g.lineWidth=1.5;g.beginPath();g.moveTo(x-16,b);g.lineTo(x,t-yon*30);g.lineTo(x+16,b);g.stroke();sedef(g,x,t+yon*8,5)}
 [150,428].forEach(function(my){K.kutu(g,SOL+300,my,24,44,4,'#b8892f');g.fillStyle='#5c4310';g.beginPath();g.arc(SOL+312,my+11,3,0,7);g.arc(SOL+312,my+33,3,0,7);g.fill()})}
function qrCiz(g,alt){g.fillStyle='#05070cee';g.fillRect(0,44,960,496);K.kutu(g,350,76,260,260,18,'#fff');if(qrAc&&K.tamam(qrAc))g.drawImage(qrAc,366,92,228,228);else K.yazi(g,'Karekod yok',480,206,20,'#333');K.yazi(g,'Telefonla katılın',480,368,28,'#fff','center',1);K.yazi(g,alt,480,402,17,'#b9c2d8')}
/* parmakla oynama: pula dokun, sonra hedefe dokun; ya da surukle */
var DOK=(navigator.maxTouchPoints||0)>0,onceSecili=false;
function dokNokta(x,y){if(x>=820&&x<=900&&y>44)return 0;if(y<UST-20||y>ALT+20)return -1;if(x>=SOL+298&&x<=SOL+342)return 25;for(var n=1;n<=24;n++)if(Math.abs(x-px(n))<=24&&(y>289)===(n<=12))return sira===0?n:25-n;return -1}
function zarDugme(){var p=O[sira];return !bekle&&!qrAc&&faz==='at'&&p&&p.tv}
function dokun(tip,x,y){
 if(bekle){if(tip==='birak'){qrAc=null;basla()}return}
 if(qrAc){if(tip==='birak')qrAc=null;return}
 if(mqr&&O[1].bot&&x>=820&&y>=200&&y<=300&&faz!=='oyna'){if(tip==='birak')baglan();return}
 var p=O[sira];if(!p||!p.tv||faz==='bitti')return;
 if(faz==='at'){if(tip==='birak')zarAt();return}
 if(faz!=='oyna'||zarT<1)return;
 var s=secenek(),t=dokNokta(x,y),hd=tut?hedefler(s.l,secF):[];
 if(tip==='bas'){onceSecili=tut&&t===secF;if(s.f.indexOf(t)>=0&&hd.indexOf(t)<0){secF=t;tut=true;secT=hedefler(s.l,t)[0]}}
 else if(tip==='birak'){if(tut&&hd.indexOf(t)>=0&&t!==secF){tut=false;elle(secF,t)}else if(tut&&onceSecili&&t===secF){var tl=hedefler(s.l,secF);if(tl.length===1){tut=false;elle(secF,tl[0])}else tut=false}else if(t<0)tut=false;onceSecili=false}}
VXO({dokun:dokun,id:'tavla',kahve:1,geri:geri,devam:devam,yarim:function(){return K.yarim('tavla')},ad:'Tavla',nasil:'Zarları atın, pullarınızı kendi evinize getirip toplayın. Tek kalan rakip pulu kırabilirsiniz. Kumandayla pulu seçip OK’e basın.',modlar:[['Bilgisayara karşı',function(){tip=0}],['İki kişi, kumandayla',function(){tip=1}],['Telefonlarla',function(){tip=2}]],kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
