(function(){'use strict';
/* Okey: 4 oyuncu. Tas kimligi 0..105: 0..103 = (renk*13+sayi)*2 kopya, 104-105 sahte okey */
var A=VXO.api,K=KIT,KOP=window.VxTv&&window.VxTv.masaAc?window.VxTv:null,UZAK={},qrAc=null;
var RK=['#d11f35','#1565d8','#14121c','#e08a00'],BOT=['Ela','Kaan','Mira'];
var mqr=null,yazildi=false,SKOR={},telMod=false,bekle=true,O=[],yigin=[],gosterge=0,okey=0,sira=0,cekti=false,atilan=[[],[],[],[]],sec=0,tut=-1,botT=0,sure=0,olay='',olayT=0,bitis=0,kazanan=-1,son=null,yT=0,bittiMi=false;
function soyle(t,s){olay=t;olayT=s||3}
function gercekOkey(){return okey}
function joker(t){return t<104&&(t>>1)===okey}
/* tasin degeri: sahte okey, okey olan tasin yerine gecer */
function deger(t){return t>=104?okey:t>>1}
function renk(v){return v/13|0}
function sayi(v){return v%13+1}
/* seri/grup cozucu: n[v]=adet, j=okey sayisi; tum taslar perlere ayriliyor mu */
var hafiza;
function cozul(n,j){var i=0;while(i<52&&!n[i])i++;if(i===52)return j===0||j>=3;var key=n.join('')+':'+j;if(hafiza[key]!==undefined)return hafiza[key];var r=renk(i),s=sayi(i),ok=false;
 /* grup: ayni sayi farkli renk, 3-4 tas */
 var ds=[];for(var c=0;c<4;c++)if(c!==r&&n[c*13+s-1])ds.push(c*13+s-1);
 for(var m=0;m<(1<<ds.length)&&!ok;m++){var al=[i];for(var b=0;b<ds.length;b++)if(m&1<<b)al.push(ds[b]);for(var ek=Math.max(0,3-al.length);ek<=j&&al.length+ek<=4&&!ok;ek++){al.forEach(function(v){n[v]--});ok=cozul(n,j-ek);al.forEach(function(v){n[v]++})}}
 /* seri: ayni renk ardisik; 13'ten sonra 1 gelebilir. i serinin en kucuk gercek tasi, onunde okey olabilir */
 for(var bas=1;bas<=(s===1?1:s)&&!ok;bas++){var al2=[i],kul=s-bas;if(kul>j)continue;
  for(var x=s+1;x<=15&&!ok;x++){if(x-bas>=3){al2.forEach(function(v){n[v]--});ok=cozul(n,j-kul);al2.forEach(function(v){n[v]++})}if(ok||x===15)break;var v=r*13+(x===14?0:x-1);if(n[v]&&v!==i)al2.push(v);else if(++kul>j)break}}
 /* 1, 13'un ustunde: ...12-13-1 */
 if(s===1)for(var b2=2;b2<=12&&!ok;b2++){var al3=[i],k3=0;for(var y=b2;y<=13;y++){var w=r*13+y-1;if(n[w])al3.push(w);else k3++}if(k3<=j){al3.forEach(function(v){n[v]--});ok=cozul(n,j-k3);al3.forEach(function(v){n[v]++})}}
 /* yalniz okeyle basa uzatma (ust sinira dayanan seri) */
 for(var e=1;e<=j&&e<s&&!ok;e++){var al4=[i],k4=e;for(var z=s+1;z<=14;z++){var q=r*13+(z===14?0:z-1);if(n[q]&&q!==i)al4.push(q);else k4++}if(k4<=j&&al4.length+k4>=3){al4.forEach(function(v){n[v]--});ok=cozul(n,j-k4);al4.forEach(function(v){n[v]++})}}
 hafiza[key]=ok;return ok}
function perMi(el){hafiza={};var n=[],j=0;for(var i=0;i<52;i++)n.push(0);el.forEach(function(t){if(joker(t))j++;else n[deger(t)]++});return cozul(n,j)}
function ciftMi(el){var n={},j=0;el.forEach(function(t){if(joker(t))j++;else{var v=deger(t);n[v]=(n[v]||0)+1}});var tek=0,cift=0;for(var v in n){cift+=n[v]>>1;tek+=n[v]%2}var e=Math.min(tek,j);return cift+e+((j-e)>>1)>=7}
/* 15 tastan hangisi atilirsa el biter; yoksa -1 */
function bitiren(el){for(var i=0;i<el.length;i++){var k=el.slice();k.splice(i,1);if(perMi(k)||ciftMi(k))return i}return -1}
/* tasin ele yakinligi: kucukse atilir */
function yakin(el,idx){var t=el[idx];if(joker(t))return 999;var v=deger(t),r=renk(v),s=sayi(v),p=0;el.forEach(function(u,i){if(i===idx||joker(u))return;var w=deger(u),r2=renk(w),s2=sayi(w);if(r2===r){var f=Math.abs(s2-s);if(s===1)f=Math.min(f,Math.abs(s2-14));if(s2===1)f=Math.min(f,Math.abs(s-14));if(f===1)p+=4;else if(f===2)p+=2;else if(!f)p+=1}else if(s2===s)p+=3});return p+Math.random()*.4}
function diz(p){var sir=function(t){return joker(t)?999:deger(t)};
 if(!p.grup){p.grup=1;p.el.sort(function(a,b){return sir(a)-sir(b)})}else{p.grup=0;p.el.sort(function(a,b){return sayi(deger(a))-sayi(deger(b))||renk(deger(a))-renk(deger(b))})}}
function dagit(){yigin=[];for(var i=0;i<106;i++)yigin.push(i);K.karistir(yigin);var k=0;while(yigin[k]>=104)k++;gosterge=yigin.splice(k,1)[0];var g=gosterge>>1;okey=renk(g)*13+(g%13+1)%13;
 atilan=[[],[],[],[]];sira=(Math.random()*4)|0;O.forEach(function(p,i){p.el=yigin.splice(0,i===sira?15:14);p.grup=0;diz(p)});cekti=true;kazanan=-1;bitis=0;bittiMi=false;son=null;bekle=false;hazirla();soyle(O[sira].ad+' başlıyor')}
function basla(){var t=Object.keys(UZAK).slice(0,telMod?4:3);O=telMod?[]:[{ad:'Siz',tv:true}];t.forEach(function(id){O.push({ad:UZAK[id],id:id})});K.sifirla();var kk=K.kisiler(4);for(var i=0;O.length<4;i++)O.push({ad:kk[i].ad,bot:true});mqr=KOP?karekod():null;dagit()}
function kur(){qrAc=null;O=[];bekle=false;tut=-1;if(telMod){bekle=true;baglan();yolla();return}basla()}
function hazirla(){yazildi=false;sure=45;botT=.8+Math.random()*.7;var p=O[sira];if(p.tv){tut=-1;A.bip(660,.1)}yolla()}
function solYigin(){return atilan[(sira+3)%4]}
function cek(p,yerden){if(cekti||bittiMi)return;var t;if(yerden){var y=solYigin();if(!y.length)return;t=y.pop();soyle(p.ad+' yerdeki taşı aldı',2)}else{if(!yigin.length){bitirOyun(-1);return}t=yigin.shift()}if(p.bot)K.laf(p.ad,yerden?'yerden':'cek',yerden?.6:.2);else if(yerden){var b0=O.filter(function(x){return x.bot})[0];if(b0)K.laf(b0.ad,'yerden',.7)}p.el.push(t);cekti=true;son=t;K.ses('tas');if(p.tv)sec=p.el.length-1;yolla()}
function at(p,t){var i=p.el.indexOf(t);if(!cekti||i<0||bittiMi)return;p.el.splice(i,1);atilan[sira].push(t);son=null;if(p.bot)K.laf(p.ad,'at',.25);K.ses('tas');
 /* kalan 14 tas el aciyorsa oyun biter */
 if(perMi(p.el)||ciftMi(p.el)){bitirOyun(sira);return}
 sira=(sira+1)%4;cekti=false;if(!yigin.length&&!atilan[(sira+3)%4].length){bitirOyun(-1);return}if(sec>=O.filter(function(x){return x.tv}).map(function(x){return x.el.length})[0])sec=0;hazirla()}
function bitirOyun(i){if(bittiMi)return;bittiMi=true;kazanan=i;bitis=8;if(i>=0){var c9=ciftMi(O[i].el)&&!perMi(O[i].el),pu=c9?4:2;SKOR[O[i].ad]=(SKOR[O[i].ad]||0)+pu;K.laf(O[i].ad,'kazan');K.defter.ekle(O[i].ad,'okey',pu)}K.sil('okey');if(i>=0){[523,659,784,1047,1319].forEach(function(f,j){setTimeout(function(){A.bip(f,.25,'triangle',.12)},j*110)});K.patlat(480,260,100,400)}yolla()}
function kendi(p){if(!cekti){var y=solYigin(),al=false;if(y.length){var d=p.el.concat(y[y.length-1]);al=bitiren(d)>=0||yakin(d,d.length-1)>=7}cek(p,al);return}
 var b=bitiren(p.el);if(b<0){var en=1e9;for(var i=0;i<p.el.length;i++){var s=yakin(p.el,i);if(s<en){en=s;b=i}}}at(p,p.el[b])}
function yolla(){if(!KOP)return;Object.keys(UZAK).forEach(function(id){var x=-1;O.forEach(function(p,i){if(p.id===id)x=i});var p=O[x],d={tip:'okey',msg:bekle?'Masadasınız. Oyun televizyondan başlatılacak.':!p?'Masa dolu, sıradaki elde katılacaksınız.':bittiMi?(kazanan<0?'Taşlar bitti, berabere':O[kazanan].ad+' bitti!'):K.lafAl()||(olayT>0?olay:'')};
 if(p&&!bekle){var y=atilan[(x+3)%4];d.el=p.el;d.ok=okey;d.g=gosterge;d.s=sira===x&&!bittiMi;d.c=cekti;d.sn=Math.ceil(sure);d.y=y.length?y[y.length-1]:-1;d.kal=yigin.length;d.n=O.map(function(q,i){return[q.ad+(SKOR[q.ad]?' '+SKOR[q.ad]+'p':''),i===sira?1:0]});d.bit=d.s&&cekti&&bitiren(p.el)>=0?1:0}
 try{KOP.masaD(id,JSON.stringify(d))}catch(e){}})}
window.vxMasa=function(m){var a=String(m).split('\t'),id=a[1];
 if(a[0]==='k'){if(!UZAK[id]){UZAK[id]=String(a[2]||'Misafir').replace(/[<>&"'`]/g,'').slice(0,10);soyle(UZAK[id]+' telefondan katıldı');if(!bekle){var bi=-1;O.forEach(function(q,i){if(bi<0&&q.bot)bi=i});if(bi>=0){O[bi]={ad:UZAK[id],id:id,el:O[bi].el,grup:O[bi].grup};sure=45}}}yolla()}
 else if(a[0]==='h'&&UZAK[id]&&!bekle&&!bittiMi){var p=O[sira],d=+a[3];if(!p||p.id!==id)return;
  if(d===900)cek(p,false);else if(d===901)cek(p,true);else if(d===902){var b=bitiren(p.el);if(cekti&&b>=0)at(p,p.el[b])}else if(d>=1&&d<=106)at(p,d-1);yolla()}};
addEventListener('pagehide',function(){try{if(!parent.__aile)KOP&&KOP.masaKapat()}catch(e){}});
function karekod(){try{var u=KOP.masaAc(),q=parent.vxQr;if(u&&q){var s=q(u),i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.indexOf('xmlns')<0?s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'):s);return i}}catch(e){}return null}
function baglan(){if(!KOP){soyle('Telefonla katılma TV Box ve Android uygulamasında çalışır',4);return}qrAc=karekod();if(!qrAc)soyle('Wi‑Fi bağlantısı gerekli')}
/* kumanda: sec 0..n-1 tas; ustte -1 = yigin, -2 = yerdeki, -3 = diz */
function tus(k){
 if(bekle){if(k==='ok'){qrAc=null;basla()}else if(k==='ust'&&!qrAc)baglan();return}
 if(qrAc){qrAc=null;return}
 var p=O.filter(function(x){return x.tv})[0];if(!p){if(k==='ust')baglan();return}
 if(bittiMi)return;var n=p.el.length,benim=O[sira]===p;
 if(sec<0){if(k==='sol')sec=sec===-1?-2:sec===-3?-1:sec;else if(k==='sag')sec=sec===-2?-1:sec===-1?-3:sec;else if(k==='alt')sec=0;else if(k==='ok'){if(sec===-3)diz(p);else if(benim&&!cekti){cek(p,sec===-2);if(cekti)sec=p.el.length-1}}return}
 if(sec>=n)sec=n-1;var yr=Math.ceil(n/2);
 var git=function(y){if(tut>=0){var t=p.el.splice(sec,1)[0];p.el.splice(y,0,t);tut=y}sec=y};
 if(k==='ust'){if(sec>=yr)git(sec-yr);else if(tut<0)sec=benim&&!cekti?-1:-3}
 else if(k==='sol'||k==='sag')git((sec+(k==='sag'?1:n-1))%n)
 else if(k==='ok'){if(benim&&cekti){if(tut===sec){tut=-1;at(p,p.el[sec])}else{tut=sec;soyle('Tekrar OK: at · ◀ ▶: taşı yer değiştir · ▼: bırak',3)}}else{tut=tut<0?sec:-1}}
 else if(k==='alt'){if(sec<yr)git(Math.min(n-1,sec+yr));else tut=-1}}
function geri(){if(qrAc){qrAc=null;return true}if(tut>=0){tut=-1;soyle('Vazgeçildi',1.2);return true}if(sec<0){sec=0;return true}return false}
function sakla(){if(telMod||bekle||bittiMi||!O.length)return;K.sakla('okey',{O:O,yigin:yigin,g:gosterge,okey:okey,sira:sira,cekti:cekti,atilan:atilan,skor:SKOR})}
function devam(){var d=K.yarim('okey');if(!d)return kur();var kk=K.kisiler(7);K.sifirla();O=d.O;O.forEach(function(p){if(p.id){delete p.id;p.bot=true;p.ad=kk.filter(function(k){return!O.some(function(q){return q.ad===k.ad})})[0].ad}});yigin=d.yigin;gosterge=d.g;okey=d.okey;sira=d.sira;atilan=d.atilan;SKOR=d.skor||{};bekle=false;bittiMi=false;kazanan=-1;sec=0;tut=-1;mqr=KOP?karekod():null;hazirla();cekti=d.cekti;soyle('Kaldığınız yerden devam')}
function ilerle(dt){olayT=Math.max(0,olayT-dt);yT-=dt;if(yT<=0){yT=1;yolla();sakla()}
 if(bekle)return;
 if(bittiMi){if(bitis>-90){bitis-=dt;if(kazanan>=0&&Math.random()<dt*3)K.patlat(120+Math.random()*720,90+Math.random()*240,55,300);if(bitis<=0){bitis=-99;A.bitir(kazanan<0?'Berabere':O[kazanan].tv?'Okey! Kazandınız!':O[kazanan].ad+' bitti!','Yeni el için Tekrar oyna.')}}return}
 if(qrAc)return;var p=O[sira];K.bekle(dt,!p.bot);if(p.bot){botT-=dt;if(botT<=0){botT=.8;kendi(p)}return}
 sure-=dt;var sessiz=p.id&&KOP&&KOP.masaYas&&KOP.masaYas(p.id)>=8;if(sure<=0||sessiz&&sure<43){soyle(p.ad+' için otomatik oynandı');sure=45;if(!cekti)cek(p,false);if(!bittiMi&&cekti){var b=bitiren(p.el);if(b<0){var en=1e9;for(var i=0;i<p.el.length;i++){var s=yakin(p.el,i);if(s<en){en=s;b=i}}}at(p,p.el[b])}}}
function tas(g,t,x,y,w,vurgu){var h=w*1.4;g.save();g.shadowColor='#000a';g.shadowBlur=6;g.shadowOffsetY=3;K.kutu(g,x,y,w,h,w*.14,vurgu||'#fbf4e2');g.restore();K.kutu(g,x+2,y+h-7,w-4,5,2,'#0000001f');
 if(t>=104){K.yazi(g,'✿',x+w/2,y+h*.4,w*.62,'#2fae63','center',1);K.yazi(g,'sahte',x+w/2,y+h*.78,w*.2,'#555')}else{var v=t>>1;K.yazi(g,String(sayi(v)),x+w/2,y+h*.36,w*.62,RK[renk(v)],'center',1);K.yazi(g,'♥\uFE0E',x+w/2,y+h*.74,w*.28,RK[renk(v)]);if(joker(t)){g.strokeStyle='#ffb300';g.lineWidth=3;g.strokeRect(x+3,y+3,w-6,h-6)}}}
function ciz(g){K.masa(g,'1551992534-4b76b66cb9f3','rgba(9,70,78,.95)');
 K.kutu(g,0,0,960,44,0,'#000000a0');K.yazi(g,'OKEY',22,23,22,'#ffd36b','left',1);
 if(bekle){var ad=Object.keys(UZAK).map(function(i){return UZAK[i]});qrCiz(g,'Aynı Wi‑Fi’da karekodu okutun. En fazla 4 kişi.');K.yazi(g,ad.length?'Masada: '+ad.join(', '):'Oyuncu bekleniyor…',480,446,20,'#ffd36b');K.yazi(g,'Hazır olunca OK (boş yerlere bilgisayar oturur)',480,486,17,'#fff');return}
 K.yazi(g,'Yığında '+yigin.length+' taş',938,23,18,'#fff','right');
 var ben=O.filter(function(p){return p.tv})[0],bi=ben?O.indexOf(ben):0,P=[[480,306],[830,196],[480,92],[130,196]],Y=[[648,262],[830,284],[262,104],[130,284]],YUZ=[[350,306,660,300],[830,136,690,112],[352,94,668,96],[130,136,270,112]];
 O.forEach(function(p,i){var y=(i-bi+4)%4,f=YUZ[y];if(ben&&y===0){K.koltuk(p.ad,480,370,480,330);return}K.koltuk(p.ad,f[0],f[1],f[2],f[3]);K.yuz(g,p.ad,f[0],f[1],34,sira===i&&!bittiMi)});
 O.forEach(function(p,i){var y=(i-bi+4)%4,on=sira===i&&!bittiMi;if(!(ben&&y===0)){K.kutu(g,P[y][0]-90,P[y][1]-22,180,44,12,on?'#ffd36b':'#000000a0');K.yazi(g,p.ad+(SKOR[p.ad]?' · '+SKOR[p.ad]+' puan':on?' · oynuyor':''),P[y][0],P[y][1],17,on?'#1c1200':'#fff','center',1)}
  var a=atilan[i];if(a.length){tas(g,a[a.length-1],Y[y][0]-22,Y[y][1]-30,44)}else K.kutu(g,Y[y][0]-22,Y[y][1]-30,44,62,8,'#ffffff12')});
 /* orta: yigin ve gosterge */
 var bende=ben&&O[sira]===ben&&!bittiMi;
 K.kutu(g,398,150,66,92,10,'#e9dfc4');K.kutu(g,393,145,66,92,10,'#fbf4e2');K.yazi(g,String(yigin.length),426,191,26,'#6b5a30','center',1);K.yazi(g,'Yığın',426,254,14,'#cfe8e8');
 tas(g,gosterge,500,145,66);K.yazi(g,'Gösterge',533,254,14,'#cfe8e8');
 K.yazi(g,'Okey: ',470,130,18,'#fff','right');K.yazi(g,String(sayi(okey)),492,130,24,['#ff6b7a','#6fb4ff','#fff','#ffb84d'][renk(okey)],'center',1);K.yazi(g,['kırmızı','mavi','siyah','sarı'][renk(okey)],512,130,16,'#cfe8e8','left');
 if(olayT>0&&!bittiMi)K.yazi(g,olay,480,282,18,'#ffd36b','center',1);
 if(ben){K.kutu(g,150,362,660,160,16,'#8a5a2b');K.kutu(g,160,370,640,70,8,'#a8713a');K.kutu(g,160,446,640,70,8,'#a8713a');K.kutu(g,160,437,640,6,3,'#5c3614');K.kutu(g,160,513,640,6,3,'#5c3614');var n=ben.el.length,yr=Math.ceil(n/2),w=46;
  ben.el.forEach(function(t,i){var sat=i<yr?0:1,say=sat?n-yr:yr,s=i===sec,x=480-(say*(w+8)-8)/2+(i-sat*yr)*(w+8),y=(sat?449:373)-(s&&tut===i?14:s?6:0);tas(g,t,x,y,w,t===son?'#fff2b0':null);if(s){g.strokeStyle=tut===i?'#ff5d8f':'#fff';g.lineWidth=4;g.strokeRect(x-3,y-3,w+6,w*1.4+6)}});
  var ys=solYigin();[['Yığından çek',-1],['Yerden al',-2],['Diz',-3]].forEach(function(d,i){var x=[420,270,570][i],on=sec===d[1],pas=d[1]!==-3&&!(bende&&!cekti)||d[1]===-2&&!(bende&&ys.length);K.kutu(g,x,318,130,34,10,on?'#ffd36b':pas?'#ffffff12':'#00000090');K.yazi(g,d[0],x+65,336,15,on?'#1c1200':pas?'#789':'#fff','center',1)});
  K.yazi(g,bende?(cekti?'Taşı seçin · OK iki kez: at · '+Math.ceil(sure):'▲ ile çekin · '+Math.ceil(sure)):'◀ ▶ ▲ ▼ taşlar · OK tut/bırak',480,532,13,bende?'#fff':'#9cc')}
 else K.yazi(g,'Taşlarınız telefonunuzda · ▲: karekod',480,450,20,'#d8eeee');
 if(bittiMi){var p=kazanan>=0?O[kazanan]:null;K.kutu(g,30,190,900,170,24,'rgba(10,14,34,.96)');g.strokeStyle='#ffd36b';g.lineWidth=4;g.stroke();K.yazi(g,p?(p.tv?'OKEY! KAZANDINIZ':p.ad.toUpperCase()+' BİTTİ!'):'TAŞLAR BİTTİ',480,226,34,'#ffd36b','center',1);if(p){var el=p.el,w2=Math.min(52,860/el.length-4),x2=480-(el.length*(w2+4)-4)/2;el.forEach(function(t,i){tas(g,t,x2+i*(w2+4),262,w2)})}}
 if(mqr&&!qrAc&&!bekle)K.miniQr(g,mqr,852,372);K.solen(g);K.sahne(g);if(qrAc)qrCiz(g,'Yeni oyuncular sıradaki elde oturur. Kapatmak için OK.')}
function qrCiz(g,alt){g.fillStyle='#05070cee';g.fillRect(0,44,960,496);K.kutu(g,350,76,260,260,18,'#fff');if(qrAc&&K.tamam(qrAc))g.drawImage(qrAc,366,92,228,228);else K.yazi(g,'Karekod yok',480,206,20,'#333');K.yazi(g,'Telefonla katılın',480,368,28,'#fff','center',1);K.yazi(g,alt,480,402,17,'#b9c2d8')}
/* parmakla oynama: tasa dokun sec, tekrar dokun ya da yukari surukle at; surukleyerek diz */
var DOK=(navigator.maxTouchPoints||0)>0,surT=-1,surX=0,surY=0,surOnce=false;
function tasYeri(p,x,y){var n=p.el.length,yr=Math.ceil(n/2),w=46;for(var i=n-1;i>=0;i--){var sat=i<yr?0:1,say=sat?n-yr:yr,tx=480-(say*(w+8)-8)/2+(i-sat*yr)*(w+8),ty=sat?449:373;if(x>=tx-4&&x<=tx+w+4&&y>=ty-12&&y<=ty+68)return i}return -1}
function dokun(tip,x,y){
 if(bekle){if(tip==='birak'){qrAc=null;basla()}return}
 if(qrAc){if(tip==='birak')qrAc=null;return}
 var p=O.filter(function(q){return q.tv})[0];if(!p||bittiMi){if(tip==='birak'&&!p)baglan();return}
 var benim=O[sira]===p,i=tasYeri(p,x,y);
 if(tip==='bas'){surT=i>=0?p.el[i]:-1;surX=x;surY=y;surOnce=i>=0&&sec===i&&tut===i;if(i>=0){sec=i;tut=i}return}
 if(tip!=='birak')return;
 if(surT>=0){var k=p.el.indexOf(surT),git=Math.abs(x-surX)+Math.abs(y-surY)>26;surT=-1;if(k<0)return;
  if(git){if(y<310&&benim&&cekti){tut=-1;at(p,p.el[k]);return}var j=tasYeri(p,x,y);if(j<0)j=y>440?p.el.length-1:k;var t=p.el.splice(k,1)[0];p.el.splice(j,0,t);sec=j;tut=-1;return}
  if(surOnce&&benim&&cekti){tut=-1;at(p,p.el[k])}else{sec=k;tut=k;if(benim&&cekti)soyle('Atmak için taşa tekrar dokunun',2)}return}
 if(y>=314&&y<=356){if(x>=420&&x<550){if(benim&&!cekti)cek(p,false)}else if(x>=270&&x<400){if(benim&&!cekti)cek(p,true)}else if(x>=570&&x<700)diz(p);return}
 if(x>=385&&x<=475&&y>=140&&y<=262&&benim&&!cekti)cek(p,false)}
VXO({dokun:dokun,id:'okey',kahve:1,geri:geri,devam:devam,yarim:function(){return K.yarim('okey')},ad:'Okey',nasil:'Aynı renkte sıralı (en az 3) ya da aynı sayıda farklı renkli (3-4) perler yapın; ya da 7 çift. Taş çekin, birini atın. El tamamlanınca oyun kendiliğinden biter.',modlar:[['Kumandayla oyna',function(){telMod=false}],['Telefonlarla oyna',function(){telMod=true}]],kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
