(function(){'use strict';
/* Ihaleli batak: 4 oyuncu, 13 kart, 5 el. Kart = tur*13 + (0..12: 2..As); tur 0 maca 1 kupa 2 karo 3 sinek */
var A=VXO.api,K=KIT,KOP=window.VxTv&&window.VxTv.masaAc?window.VxTv:null,UZAK={},qrAc=null;
var SIM=['♠','♥','♦','♣'],TAD=['Maça','Kupa','Karo','Sinek'],DEG=['2','3','4','5','6','7','8','9','10','J','Q','K','A'],BOT=['Ela','Kaan','Mira'],ELSAY=5;
var mqr=null,telMod=false,bekle=true,O=[],faz='ihale',dagitan=0,sira=0,ihale=4,alan=-1,koz=-1,masa=[],kirik=false,el=0,botT=0,sure=0,dur=0,olay='',olayT=0,sec=0,isec=0,yT=0,bitis=0,sonuc='';
function tur(c){return c/13|0}
function dg(c){return c%13}
function soyle(t,s){olay=t;olayT=s||3}
function sirala(h){var S={0:0,1:1,3:2,2:3};h.sort(function(a,b){return S[tur(a)]-S[tur(b)]||dg(b)-dg(a)})}
function dagit(){var d=[];for(var i=0;i<52;i++)d.push(i);K.karistir(d);O.forEach(function(p){p.el=d.splice(0,13);sirala(p.el);p.aldi=0;p.pas=false});faz='ihale';ihale=4;alan=-1;koz=-1;masa=[];kirik=false;dur=0;el++;dagitan=(dagitan+1)%4;sira=dagitan;hazirla();soyle('El '+el+' / '+ELSAY+' · ihale başladı')}
function basla(){var t=Object.keys(UZAK).slice(0,telMod?4:3);O=telMod?[]:[{ad:'Siz',tv:true}];t.forEach(function(id){O.push({ad:UZAK[id],id:id})});
 K.sifirla();var kk=K.kisiler(4);for(var i=0;O.length<4;i++)O.push({ad:kk[i].ad,bot:true});mqr=KOP?karekod():null;O.forEach(function(p){p.puan=0});el=0;dagitan=3;bekle=false;bitis=0;dagit()}
function kur(){qrAc=null;O=[];bekle=false;if(telMod){bekle=true;baglan();yolla();return}basla()}
function hazirla(){sure=40;botT=.9+Math.random()*.6;var p=O[sira];if(p.tv){isec=0;if(faz==='oyun'){sec=0;for(var i=0;i<p.el.length;i++)if(uygun(p,p.el[i])){sec=i;break}}else if(faz==='koz')isec=eniyiKoz(p.el);A.bip(660,.1)}yolla()}
function geri(){if(qrAc){qrAc=null;return true}return false}
function sakla(){if(telMod||bekle||faz==='bitti'||!O.length)return;K.sakla('batak',{O:O,faz:faz,dagitan:dagitan,sira:sira,ihale:ihale,alan:alan,koz:koz,masa:masa,kirik:kirik,el:el,sonuc:sonuc})}
function devam(){var d=K.yarim('batak');if(!d)return kur();K.sifirla();O=d.O;var kk=K.kisiler(7);O.forEach(function(p){if(p.id){delete p.id;p.bot=true;p.ad=kk.filter(function(k){return!O.some(function(q){return q.ad===k.ad})})[0].ad}});faz=d.faz;dagitan=d.dagitan;sira=d.sira;ihale=d.ihale;alan=d.alan;koz=d.koz;masa=d.masa;kirik=d.kirik;el=d.el;sonuc=d.sonuc;bekle=false;bitis=0;qrAc=null;telMod=false;mqr=KOP?karekod():null;if(faz==='sonuc')dur=7;else if(masa.length===4)dur=1.2;else{dur=0;hazirla()}soyle('Kaldığınız yerden devam')}
/* kural: ayni turden atmak, mumkunse yukseltmek; turu yoksa koz cakmak, mumkunse yukseltmek */
function kazananKart(){var b=0;for(var i=1;i<masa.length;i++){var c=masa[i].c,e=masa[b].c;if(tur(c)===tur(e)?dg(c)>dg(e):tur(c)===koz)b=i}return b}
function uygunlar(p){var h=p.el;if(!masa.length){var k=h.filter(function(c){return tur(c)!==koz});return kirik||!k.length?h.slice():k}
 var yer=tur(masa[0].c),ayni=h.filter(function(c){return tur(c)===yer}),b=masa[kazananKart()].c;
 if(ayni.length){if(tur(b)!==yer)return ayni;var u=ayni.filter(function(c){return dg(c)>dg(b)});return u.length?u:ayni}
 var kz=h.filter(function(c){return tur(c)===koz});if(!kz.length)return h.slice();var u2=kz.filter(function(c){return tur(b)!==koz||dg(c)>dg(b)});return u2.length?u2:kz}
function uygun(p,c){return uygunlar(p).indexOf(c)>=0}
function eniyiKoz(h){var s=[0,0,0,0];h.forEach(function(c){s[tur(c)]+=10+dg(c)});return s.indexOf(Math.max.apply(null,s))}
function tahmin(h){var k=eniyiKoz(h),t=0,n=[0,0,0,0];h.forEach(function(c){n[tur(c)]++});h.forEach(function(c){var d=dg(c);if(d===12)t+=1;else if(d===11&&n[tur(c)]>1)t+=.75;else if(d===10&&n[tur(c)]>2)t+=.4});t+=Math.max(0,n[k]-3)*.9;return Math.floor(t+1)}
function sonrakiIhale(){var kalan=O.filter(function(p){return!p.pas});
 if(alan>=0&&kalan.length<=1){sira=alan;faz='koz';soyle(O[alan].ad+' ihaleyi '+ihale+' ile aldı');hazirla();return}
 if(!kalan.length){alan=dagitan;ihale=4;sira=alan;faz='koz';soyle('Herkes pas: '+O[alan].ad+' 4 ile oynuyor');hazirla();return}
 do{sira=(sira+1)%4}while(O[sira].pas);hazirla()}
function ver(p,n){if(n){if(n<=ihale||n<5||n>13)return;if(n>=8){var r9=O.filter(function(x){return x.bot&&x!==p})[0];if(r9)K.laf(r9.ad,'ihale')}ihale=n;alan=sira;soyle(p.ad+': '+n);if(n===13){O.forEach(function(x){if(x!==p)x.pas=true})}}else{p.pas=true;if(p.bot)K.laf(p.ad,'pas',.3);soyle(p.ad+': pas')}A.bip(n?520:260,.08);sonrakiIhale()}
function kozSec(k){koz=k;if(O[sira].bot)K.laf(O[sira].ad,'koz',.6);faz='oyun';soyle('Koz: '+TAD[k]);A.bip(880,.15);hazirla()}
function at(p,c){var i=p.el.indexOf(c);if(i<0||dur>0||!uygun(p,c))return false;p.el.splice(i,1);masa.push({c:c,s:sira});if(tur(c)===koz)kirik=true;K.ses('kart');
 if(masa.length<4){sira=(sira+1)%4;hazirla()}else{dur=1.6;var w=masa[kazananKart()].s;soyle(O[w].ad+' eli aldı',1.5);yolla()}return true}
function elBitti(){var w=masa[kazananKart()].s;O[w].aldi++;masa=[];if(O[w].bot)K.laf(O[w].ad,'el',.25);
 if(O[w].el.length){sira=w;hazirla();return}
 var m=O[alan],tuttu=m.aldi>=ihale;O.forEach(function(p,i){p.fark=i===alan?(tuttu?p.aldi:-ihale):(p.aldi?p.aldi:-ihale);p.puan+=p.fark});
 faz='sonuc';sonuc=m.ad+(tuttu?' ihaleyi tuttu! ('+m.aldi+'/'+ihale+')':' battı! ('+m.aldi+'/'+ihale+')');dur=7;var r8=O.filter(function(x,i){return x.bot&&i!==alan})[0];if(!tuttu&&r8)K.laf(r8.ad,'batti');if(tuttu)K.patlat(480,200,80,340);A.bip(tuttu?1047:200,.35,'triangle',.12);yolla()}
function sonrakiEl(){if(el<ELSAY){dagit();return}var s=O.slice().sort(function(a,b){return b.puan-a.puan})[0];faz='bitti';bitis=5;sonuc=s.ad;K.laf(s.ad,'kazan');K.defter.ekle(s.ad,'batak',1);K.sil('batak');K.patlat(480,260,100,400);yolla()}
/* bot oyunu */
function botKart(p){var u=uygunlar(p).sort(function(a,b){return dg(a)-dg(b)||(tur(a)===koz)-(tur(b)===koz)});if(!masa.length){var as=u.filter(function(c){return dg(c)===12&&tur(c)!==koz})[0];if(as!==undefined)return as;if(sira===alan){var k=u.filter(function(c){return tur(c)===koz});if(k.length>2)return k[k.length-1]}return u[0]}
 var b=masa[kazananKart()].c,alir=u.filter(function(c){return tur(c)===tur(b)?dg(c)>dg(b):tur(c)===koz});return alir.length?(masa.length===3?alir[0]:alir[alir.length-1]):u[0]}
function kendi(p){if(faz==='ihale'){var n=tahmin(p.el),i=Math.max(5,ihale+1);ver(p,!p.tv&&p.bot&&n>=i&&i<=n?i:0)}else if(faz==='koz')kozSec(eniyiKoz(p.el));else at(p,botKart(p))}
function yolla(){if(!KOP)return;Object.keys(UZAK).forEach(function(id){var p=O.filter(function(x){return x.id===id})[0],d={tip:'batak',msg:bekle?'Masadasınız. Oyun televizyondan başlatılacak.':!p?'Masa dolu, sıradaki oyunda katılacaksınız.':faz==='sonuc'||faz==='bitti'?(faz==='bitti'?'Kazanan: ':'')+sonuc:K.lafAl()||(olayT>0?olay:'')};
 if(p&&!bekle){var s=O[sira]===p&&dur<=0&&(faz==='ihale'||faz==='koz'||faz==='oyun');d.f=faz;d.el=p.el;d.s=s;d.sn=Math.ceil(sure);d.k=koz;d.ih=ihale;d.al=alan>=0?O[alan].ad:'';d.m=masa.map(function(x){return[O[x.s].ad,x.c]});d.n=O.map(function(x,i){return[x.ad,x.aldi,x.puan,i===sira?1:0]});if(s&&faz==='oyun'){var u=uygunlar(p);d.uy=p.el.map(function(c){return u.indexOf(c)>=0?1:0})}}
 try{KOP.masaD(id,JSON.stringify(d))}catch(e){}})}
window.vxMasa=function(m){var a=String(m).split('\t'),id=a[1];
 if(a[0]==='k'){if(!UZAK[id]){UZAK[id]=String(a[2]||'Misafir').replace(/[<>&"'`]/g,'').slice(0,10);soyle(UZAK[id]+' telefondan katıldı');if(!bekle){var bi=-1;O.forEach(function(q,i){if(bi<0&&q.bot)bi=i});if(bi>=0){var q=O[bi];q.ad=UZAK[id];q.id=id;delete q.bot;sure=40}}}yolla()}
 else if(a[0]==='h'&&UZAK[id]&&!bekle){var p=O[sira],d=+a[3];if(!p||p.id!==id||dur>0)return;
  if(faz==='ihale'&&d>=100&&d<=113)ver(p,d-100);else if(faz==='koz'&&d>=200&&d<=203)kozSec(d-200);else if(faz==='oyun'&&d>=1&&d<=52)at(p,d-1);yolla()}};
addEventListener('pagehide',function(){try{if(!parent.__aile)KOP&&KOP.masaKapat()}catch(e){}});
function karekod(){try{var u=KOP.masaAc(),q=parent.vxQr;if(u&&q){var s=q(u),i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.indexOf('xmlns')<0?s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'):s);return i}}catch(e){}return null}
function baglan(){if(!KOP){soyle('Telefonla katılma TV Box ve Android uygulamasında çalışır',4);return}qrAc=karekod();if(!qrAc)soyle('Wi‑Fi bağlantısı gerekli')}
function secenek(){var l=[0];for(var n=Math.max(5,ihale+1);n<=13;n++)l.push(n);return l}
function tus(k){
 if(bekle){if(k==='ok'){qrAc=null;basla()}else if(k==='ust'&&!qrAc)baglan();return}
 if(qrAc){qrAc=null;return}
 var ps=O[sira];if(k==='ust'&&!(faz==='oyun'&&ps&&ps.tv&&dur<=0)){baglan();return}
 if(faz==='sonuc'){if(k==='ok')dur=.01;return}
 var p=O[sira];if(!p||!p.tv||dur>0||faz==='bitti')return;
 if(faz==='ihale'){var l=secenek();if(k==='sol')isec=(isec+l.length-1)%l.length;else if(k==='sag')isec=(isec+1)%l.length;else if(k==='ok')ver(p,l[isec%l.length])}
 else if(faz==='koz'){if(k==='sol')isec=(isec+3)%4;else if(k==='sag')isec=(isec+1)%4;else if(k==='ok')kozSec(isec)}
 else{var n=p.el.length,ys=n>7?Math.ceil(n/2):n;if(k==='sol')sec=(sec+n-1)%n;else if(k==='sag')sec=(sec+1)%n;else if(k==='ust'){if(sec>=ys)sec-=ys}else if(k==='alt'){if(sec<ys&&n>ys)sec=Math.min(n-1,sec+ys)}else if(k==='ok'){if(!at(p,p.el[sec])){soyle('Bu kartı atamazsınız: renge uyun, mümkünse yükseltin',2.5);A.bip(160,.15,'sawtooth')}}}}
function ilerle(dt){olayT=Math.max(0,olayT-dt);yT-=dt;if(yT<=0){yT=1;yolla();sakla()}
 if(bekle)return;
 if(faz==='bitti'){bitis-=dt;if(Math.random()<dt*3)K.patlat(120+Math.random()*720,90+Math.random()*240,55,300);if(bitis<=0&&bitis>-90){bitis=-99;A.bitir(sonuc==='Siz'?'Maçı kazandınız!':sonuc+' maçı kazandı!','Yeni maç için Tekrar oyna.')}return}
 if(qrAc)return;
 if(dur>0){dur-=dt;if(dur<=0){if(faz==='sonuc')sonrakiEl();else if(masa.length===4)elBitti()}return}
 var p=O[sira];K.bekle(dt,!p.bot);if(p.bot){botT-=dt;if(botT<=0)kendi(p);return}
 sure-=dt;var sessiz=p.id&&KOP&&KOP.masaYas&&KOP.masaYas(p.id)>=8;if(sure<=0||sessiz&&sure<38){soyle(p.ad+' için otomatik oynandı');kendi(p)}}
function kart(g,c,x,y,w,soluk){var h=w*1.45,t=tur(c),r=t===1||t===2?'#d0143c':'#14121c';g.save();g.shadowColor='#0009';g.shadowBlur=8;g.shadowOffsetY=4;K.kutu(g,x,y,w,h,w*.12,'#fffaf2');g.restore();
 K.yazi(g,DEG[dg(c)],x+w*.24,y+h*.15,w*.3,r,'center',1);K.yazi(g,SIM[t]+'\uFE0E',x+w*.24,y+h*.34,w*.26,r,'center',1);K.yazi(g,SIM[t]+'\uFE0E',x+w*.58,y+h*.66,w*.6,r,'center',1);if(soluk)K.kutu(g,x,y,w,h,w*.12,'#00000080')}
var YER=[[480,262],[628,204],[480,146],[332,204]];
function ciz(g){K.masa(g,'1634442747349-3a969d4432df','rgba(11,90,54,.95)');
 K.kutu(g,0,0,960,44,0,'#000000a0');K.yazi(g,'BATAK',22,23,22,'#ffd36b','left',1);
 if(bekle){var ad=Object.keys(UZAK).map(function(i){return UZAK[i]});qrCiz(g,'Aynı Wi‑Fi’da karekodu okutun. En fazla 4 kişi.');K.yazi(g,ad.length?'Masada: '+ad.join(', '):'Oyuncu bekleniyor…',480,446,20,'#ffd36b');K.yazi(g,'Hazır olunca OK (boş yerlere bilgisayar oturur)',480,486,17,'#fff');return}
 K.yazi(g,'El '+el+' / '+ELSAY,480,23,18,'#fff');K.yazi(g,koz>=0?'Koz: '+SIM[koz]+'\uFE0E '+TAD[koz]+' · İhale '+ihale+' ('+O[alan].ad+')':alan>=0?'İhale: '+ihale+' ('+O[alan].ad+')':'',938,23,18,'#ffd36b','right');
 var benIdx=0;for(var i=0;i<O.length;i++)if(O[i].tv)benIdx=i;
 O.forEach(function(p,i){var y=(i-benIdx+4)%4,P=[[110,300],[848,220],[504,80],[112,220]][y],on=sira===i&&dur<=0&&faz!=='bitti',F=[[110,380,300,380],[848,146,700,120],[362,86,660,92],[112,146,260,120]][y];
  if(y===0&&p.tv)K.koltuk(p.ad,480,340,480,320);else{K.koltuk(p.ad,F[0],F[1],F[2],F[3]);K.yuz(g,p.ad,F[0],F[1],38,on)}K.kutu(g,P[0]-96,P[1]-28,192,56,14,on?'#ffd36b':'#000000a0');K.yazi(g,p.ad+(p.pas&&faz==='ihale'?' · pas':''),P[0],P[1]-10,17,on?'#1c1200':'#fff','center',1);K.yazi(g,'Aldı '+p.aldi+' · Puan '+p.puan,P[0],P[1]+14,14,on?'#1c1200':'#b9c2d8')});
 masa.forEach(function(x){var y=(x.s-benIdx+4)%4;kart(g,x.c,YER[y][0]-34,YER[y][1]-48,68,dur>0&&masa.length===4&&masa[kazananKart()]!==x)});
 var ben=O.filter(function(p){return p.tv})[0],sirada=O[sira],bende=ben&&sirada===ben&&dur<=0;
 if(ben){var n=ben.el.length,ys=n>7?Math.ceil(n/2):n;ben.el.forEach(function(c,i){var sat=i<ys?0:1,say=sat?n-ys:ys,x=480-(say*70-6)/2+(i-sat*ys)*70,yy=(n>ys?(sat?430:338):420),se=bende&&faz==='oyun'&&i===sec;if(se)yy-=12;kart(g,c,x,yy,64,bende&&faz==='oyun'&&!uygun(ben,c));if(se){g.strokeStyle='#ffd36b';g.lineWidth=5;g.strokeRect(x-2,yy-2,68,97)}})}
 else K.yazi(g,'Kartlarınız telefonunuzda · ▲: karekod',480,440,20,'#d8e6dc');
 if(faz==='ihale'||faz==='koz'){if(bende&&faz==='ihale'){var l=secenek(),bw=Math.min(74,536/l.length),x0=480-bw*l.length/2;K.yazi(g,DOK?'İhaleniz? Birine dokunun':'İhaleniz? (◀ ▶ seçin, OK)',480,180,19,'#fff','center',1);l.forEach(function(n,i){var s=i===isec%l.length;K.kutu(g,x0+i*bw+3,s?196:202,bw-6,48,10,s?'#ffd36b':'#00000090');K.yazi(g,n?String(n):'Pas',x0+i*bw+bw/2,s?221:227,19,s?'#1c1200':'#fff','center',1)})}
  else if(bende){K.yazi(g,'Kozu seçin',480,180,22,'#fff','center',1);SIM.forEach(function(s,i){var on=i===isec;K.kutu(g,300+i*92,on?196:204,80,80,16,on?'#fffaf2':'#00000090');K.yazi(g,s+'\uFE0E',340+i*92,on?238:246,46,i===1||i===2?'#ff4d6d':on?'#14121c':'#fff')})}
  else K.yazi(g,sirada.ad+(faz==='koz'?' koz seçiyor…':' düşünüyor…'),480,212,24,'#fff','center',1)}
 if(olayT>0&&faz!=='sonuc'&&faz!=='bitti')K.yazi(g,olay,480,326,19,'#ffd36b','center',1);
 if(ben&&bende&&faz==='oyun')K.yazi(g,'Oklarla kart seçin, OK atın · '+Math.ceil(sure),830,522,14,'#fff');
 if(faz==='sonuc'||faz==='bitti'){K.kutu(g,200,110,560,300,26,'rgba(10,14,34,.96)');g.strokeStyle='#ffd36b';g.lineWidth=4;g.stroke();K.yazi(g,faz==='bitti'?'KAZANAN: '+sonuc:sonuc,480,152,faz==='bitti'?32:24,'#ffd36b','center',1);
  O.slice().sort(function(a,b){return b.puan-a.puan}).forEach(function(p,i){var y=206+i*46;K.kutu(g,240,y-18,480,38,10,i?'#ffffff12':'#ffffff2a');K.yazi(g,p.ad,262,y+1,19,'#fff','left',1);K.yazi(g,(p.fark>0?'+':'')+p.fark,600,y+1,18,p.fark>0?'#7be08a':'#ff8a8a','right');K.yazi(g,String(p.puan),698,y+1,22,'#ffd36b','right',1)})}
 if(mqr&&!qrAc&&O.some(function(x){return x.bot}))K.miniQr(g,mqr,848,330);K.solen(g);K.sahne(g);if(qrAc)qrCiz(g,'Yeni oyuncular sıradaki maçta oturur. Kapatmak için OK.')}
function qrCiz(g,alt){g.fillStyle='#05070cee';g.fillRect(0,44,960,496);K.kutu(g,350,76,260,260,18,'#fff');if(qrAc&&K.tamam(qrAc))g.drawImage(qrAc,366,92,228,228);else K.yazi(g,'Karekod yok',480,206,20,'#333');K.yazi(g,'Telefonla katılın',480,368,28,'#fff','center',1);K.yazi(g,alt,480,402,17,'#b9c2d8')}
/* parmakla oynama */
var DOK=(navigator.maxTouchPoints||0)>0;
function dokun(tip,x,y){
 if(tip!=='birak')return;
 if(bekle){qrAc=null;basla();return}
 if(qrAc){qrAc=null;return}
 if(faz==='sonuc'){dur=.01;return}
 var me=O.filter(function(q){return q.tv})[0];if(!me){baglan();return}
 var p=O[sira],bende=p===me&&dur<=0;if(faz==='bitti')return;
 if(bende&&faz==='ihale'){var l=secenek(),bw=Math.min(74,536/l.length),x0=480-bw*l.length/2,i=Math.floor((x-x0)/bw);if(y>=188&&y<=262&&i>=0&&i<l.length)ver(p,l[i]);return}
 if(bende&&faz==='koz'){var k=Math.floor((x-300)/92);if(y>=188&&y<=292&&k>=0&&k<4)kozSec(k);return}
 var n=me.el.length,ys=n>7?Math.ceil(n/2):n;
 for(var c=n-1;c>=0;c--){var sat=c<ys?0:1,say=sat?n-ys:ys,tx=480-(say*70-6)/2+(c-sat*ys)*70,ty=n>ys?(sat?430:338):420;
  if(x>=tx-3&&x<=tx+67&&y>=ty-14&&y<=ty+92){if(bende&&faz==='oyun'){if(sec===c){if(!at(me,me.el[c])){soyle('Bu kartı atamazsınız: renge uyun, mümkünse yükseltin',2.5);A.bip(160,.15,'sawtooth')}}else{sec=c;if(uygun(me,me.el[c]))soyle('Atmak için karta tekrar dokunun',2)}}return}}}
VXO({dokun:dokun,id:'batak',kahve:1,geri:geri,devam:devam,yarim:function(){return K.yarim('batak')},ad:'Batak',nasil:'İhaleli batak, 5 el. En az 5 ile ihale alın, kozu seçin, söylediğiniz kadar el toplayın. Renge uymak ve mümkünse yükseltmek zorunludur; hiç el alamayan ihale kadar eksi yazar.',modlar:[['Kumandayla oyna',function(){telMod=false}],['Telefonlarla oyna',function(){telMod=true}]],kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
