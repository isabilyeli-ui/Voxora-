(function(){'use strict';
/* Renk Soleni: ayni renk ya da ayni sayi/isaret. Elini ilk bitiren kazanir. */
var A=VXO.api,K=KIT,KOP=window.VxTv&&window.VxTv.masaAc?window.VxTv:null,UZAK={},qrAc=null;
var RENK=['#e0313f','#2f7fe8','#25a35a','#f0a81a'],RAD=['Kırmızı','Mavi','Yeşil','Sarı'],BOT=['Ela','Kaan','Mira'];
var telMod=false,bekle=true,O=[],deste=[],atik=[],renk=0,sira=0,yon=1,sec=0,renkSec=-1,cekti=false,sure=0,botT=0,olay='',olayT=0,bitis=0,kazanan='',fisek=0,yT=0,uc=null;
function val(c){return c>=80?c:c%20}
function rk(c){return c>=80?-1:c/20|0}
function etiket(c){var v=val(c);return c===80?'RENK':c===81?'+4':v===10?'⊘':v===11?'⇄':v===12?'+2':String(v)}
function yeniDeste(){var d=[];for(var r=0;r<4;r++){d.push(r*20);for(var v=1;v<=12;v++){d.push(r*20+v,r*20+v)}}for(var i=0;i<4;i++)d.push(80,81);return K.karistir(d)}
function soyle(t,s){olay=t;olayT=s||3}
function cekKart(p,n){for(var i=0;i<n;i++){if(!deste.length){var u=atik.pop();deste=K.karistir(atik);atik=[u]}if(deste.length)p.el.push(deste.pop())}sirala(p);p.dedi=false}
function sirala(p){p.el.sort(function(a,b){return a-b})}
function uygun(p,c){var u=atik[atik.length-1];if(c===80)return true;if(c===81)return!p.el.some(function(x){return rk(x)===renk});return rk(c)===renk||(u<80&&val(c)===val(u))}
function dagit(){deste=yeniDeste();atik=[];var ilk;do{ilk=deste.pop();if(ilk>=80||val(ilk)>9){deste.unshift(ilk);ilk=null}}while(ilk===null);atik=[ilk];renk=rk(ilk);
 var t=Object.keys(UZAK).slice(0,telMod?6:3);O=telMod?[]:[{ad:'Siz',tv:true}];t.forEach(function(id){O.push({ad:UZAK[id],id:id})});
 for(var i=0;O.length<(telMod?3:4)&&i<BOT.length;i++)O.push({ad:BOT[i],bot:true});
 O.forEach(function(p){p.el=[];cekKart(p,7)});bekle=false;sira=0;yon=1;sec=0;renkSec=-1;bitis=0;kazanan='';sirayaGec(0);soyle(O[sira].ad+' başlıyor')}
function kur(){qrAc=null;bekle=false;O=[];if(telMod){bekle=true;baglan();yolla();return}dagit()}
function sirayaGec(adim){var n=O.length;sira=((sira+yon*adim)%n+n)%n;cekti=false;renkSec=-1;sure=30;botT=1.3+Math.random()*.8;var p=O[sira];if(p.tv){sec=0;for(var i=0;i<p.el.length;i++)if(uygun(p,p.el[i])){sec=i;break}A.bip(660,.1)}yolla()}
function oyna(p,i,r){var c=p.el[i];if(c===undefined||!uygun(p,c))return false;p.el.splice(i,1);atik.push(c);uc={t:0};renk=c>=80?r:rk(c);A.bip(520+val(c)%13*40,.09,'triangle');
 if(!p.el.length){kazanan=p.ad;bitis=6;fisek=0;[523,659,784,1047,1319].forEach(function(f,j){setTimeout(function(){A.bip(f,.25,'triangle',.12)},j*110)});K.patlat(480,260,90,380);yolla();return true}
 if(p.el.length===1){if(p.bot&&Math.random()<.85||p.tv)p.dedi=true;if(p.dedi)soyle(p.ad+': SON KART!')}
 var v=val(c),n=O.length,son=O[((sira+yon)%n+n)%n];
 if(v===11){yon=-yon;soyle('Yön değişti');sirayaGec(n===2?2:1)}
 else if(v===10){soyle(son.ad+' sıra kaybetti');sirayaGec(2)}
 else if(v===12){cekKart(son,2);soyle(son.ad+' 2 kart çekti, sırası geçti');sirayaGec(2)}
 else if(c===81){cekKart(son,4);soyle(son.ad+' 4 kart çekti · renk '+RAD[renk],4);sirayaGec(2)}
 else{if(c===80)soyle('Yeni renk: '+RAD[renk]);sirayaGec(1)}return true}
function cek_(p){if(cekti)return;cekKart(p,1);cekti=true;A.bip(300,.08);var i=p.el.length-1,uy=p.el.some(function(c){return uygun(p,c)});soyle(p.ad+' kart çekti');if(!uy)sirayaGec(1);else{if(p.tv){sec=0;for(i=0;i<p.el.length;i++)if(uygun(p,p.el[i])){sec=i;break}}yolla()}}
function enRenk(p){var s=[0,0,0,0];p.el.forEach(function(c){if(c<80)s[rk(c)]++});return s.indexOf(Math.max.apply(null,s))}
/* bot ve suresi dolan oyuncu */
function kendi(p){var l=p.el.map(function(c,i){return[c,i]}).filter(function(x){return uygun(p,x[0])}).sort(function(a,b){return(a[0]>=80)-(b[0]>=80)||val(b[0])-val(a[0])});
 if(l.length){var c=l[0];p.el.splice(c[1],1);var r=enRenk(p);p.el.splice(c[1],0,c[0]);oyna(p,c[1],r)}else if(!cekti)cek_(p);else sirayaGec(1)}
/* son kart demeyen yakalanir: sonraki oyuncu oynamadan once 2 ceza */
function cezaBak(){O.forEach(function(p){if(p.el.length===1&&!p.dedi){p.ceza=(p.ceza||0)+1;if(p.ceza>1){cekKart(p,2);p.ceza=0;soyle(p.ad+' "Son kart" demedi: 2 ceza',4)}}else p.ceza=0})}
function yolla(){if(!KOP)return;Object.keys(UZAK).forEach(function(id){var p=O.filter(function(x){return x.id===id})[0],d={tip:'renk',msg:bekle?'Masadasınız. Oyun televizyondan başlatılacak.':!p?'Bu el dolu, sıradaki elde katılacaksınız.':bitis>0?kazanan+' kazandı!':olayT>0?olay:''};
 if(p&&!bekle){d.el=p.el;d.u=atik[atik.length-1];d.r=renk;d.s=O[sira]===p&&!bitis;d.cek=cekti;d.sn=Math.ceil(sure);d.n=O.map(function(x){return[x.ad,x.el.length,O[sira]===x?1:0]});d.uy=p.el.map(function(c){return uygun(p,c)?1:0});d.sk=p.el.length<=2&&!p.dedi?1:0}
 try{KOP.masaD(id,JSON.stringify(d))}catch(e){}})}
window.vxMasa=function(m){var a=String(m).split('\t'),id=a[1];
 if(a[0]==='k'){if(!UZAK[id]){UZAK[id]=String(a[2]||'Misafir').replace(/[<>&"'`]/g,'').slice(0,10);soyle(UZAK[id]+' telefondan katıldı')}yolla()}
 else if(a[0]==='h'&&UZAK[id]&&!bekle&&!bitis){var p=O.filter(function(x){return x.id===id})[0],d=+a[3];if(!p)return;
  if(d===902){if(p.el.length<=2){p.dedi=true;soyle(p.ad+': SON KART!')}}
  else if(O[sira]===p){if(d===900){cezaBak();cek_(p)}else if(d===901){if(cekti)sirayaGec(1)}else{var c=d%1000,r=(d/1000|0)-1,i=p.el.indexOf(c);if(i>=0&&uygun(p,c)&&(c<80||r>=0&&r<4)){cezaBak();oyna(p,i,r)}}}yolla()}};
addEventListener('pagehide',function(){try{KOP&&KOP.masaKapat()}catch(e){}});
function baglan(){if(!KOP){soyle('Telefonla katılma TV Box ve Android uygulamasında çalışır',4);return}try{var u=KOP.masaAc(),q=parent.vxQr;if(u&&q){var s=q(u),i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.indexOf('xmlns')<0?s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'):s);qrAc=i}else soyle('Wi‑Fi bağlantısı gerekli')}catch(e){}}
function tus(k){
 if(bekle){if(k==='ok'){qrAc=null;dagit()}else if(k==='ust'&&!qrAc)baglan();return}
 if(qrAc){qrAc=null;return}
 if(k==='ust'&&renkSec<0){baglan();return}
 var p=O[sira];if(!p||!p.tv||bitis>0)return;
 if(renkSec>=0){if(k==='sol')renkSec=(renkSec+3)%4;else if(k==='sag')renkSec=(renkSec+1)%4;else if(k==='ok'){cezaBak();oyna(p,sec,renkSec)}else if(k==='alt')renkSec=-1;return}
 if(k==='sol')sec=(sec+p.el.length-1)%p.el.length;else if(k==='sag')sec=(sec+1)%p.el.length;
 else if(k==='alt'){if(cekti)sirayaGec(1);else{cezaBak();cek_(p)}}
 else if(k==='ok'){var c=p.el[sec];if(!uygun(p,c)){soyle('Bu kart uymuyor',1.5);A.bip(160,.15,'sawtooth')}else if(c>=80)renkSec=enRenk(p);else{cezaBak();oyna(p,sec,0)}}}
function ilerle(dt){olayT=Math.max(0,olayT-dt);if(uc){uc.t+=dt*3;if(uc.t>=1)uc=null}
 yT-=dt;if(yT<=0){yT=1;yolla()}
 if(bitis>0){bitis-=dt;fisek-=dt;if(fisek<=0){fisek=.3;K.patlat(120+Math.random()*720,90+Math.random()*240,55,300)}if(bitis<=0)A.bitir(kazanan==='Siz'?'Kazandınız!':kazanan+' kazandı!','Yeni el için Tekrar oyna.');return}
 if(bekle||qrAc)return;var p=O[sira];
 if(p.bot){botT-=dt;if(botT<=0){cezaBak();kendi(p)}return}
 sure-=dt;var sessiz=p.id&&KOP&&KOP.masaYas&&KOP.masaYas(p.id)>=8;if(sure<=0||sessiz&&sure<28){soyle(p.ad+' için otomatik oynandı');cezaBak();kendi(p)}}
function kart(g,c,x,y,w,soluk){var h=w*1.5,r=rk(c),e=etiket(c);g.save();g.shadowColor='#0009';g.shadowBlur=10;g.shadowOffsetY=5;K.kutu(g,x,y,w,h,w*.14,'#fff');g.restore();
 if(r<0){var q=(w-8)/2,qh=(h-8)/2;RENK.forEach(function(f,i){g.fillStyle=f;g.fillRect(x+4+(i%2)*q,y+4+(i>>1)*qh,q,qh)})}else K.kutu(g,x+4,y+4,w-8,h-8,w*.1,RENK[r]);
 g.save();g.translate(x+w/2,y+h/2);g.rotate(.785);K.kutu(g,-w*.29,-w*.29,w*.58,w*.58,w*.1,'#ffffffee');g.restore();g.fillStyle='#ffffff40';for(var j=0;j<3;j++){g.beginPath();g.arc(x+w*(.3+j*.2),y+h*.88,w*.045,0,7);g.fill()}
 K.yazi(g,e,x+w/2,y+h/2+2,c===80?w*.22:w*.42,r<0?'#1a1420':RENK[r],'center',1);K.yazi(g,c===80?'★':e,x+w*.2,y+h*.13,w*.2,'#fff','center',1);
 if(soluk){g.fillStyle='#00000088';K.kutu(g,x,y,w,h,w*.14,'#00000088')}}
function arka(g,x,y,w){var h=w*1.5;K.kutu(g,x,y,w,h,w*.14,'#fff');K.kutu(g,x+3,y+3,w-6,h-6,w*.1,'#241a4a');K.yazi(g,'★',x+w/2,y+h/2+1,w*.5,'#ffd36b')}
function qrCiz(g,alt){g.fillStyle='#05070cee';g.fillRect(0,44,960,496);K.kutu(g,350,76,260,260,18,'#fff');if(qrAc&&K.tamam(qrAc))g.drawImage(qrAc,366,92,228,228);else K.yazi(g,'Karekod yok',480,206,20,'#333');K.yazi(g,'Telefonla katılın',480,368,28,'#fff','center',1);K.yazi(g,alt,480,402,17,'#b9c2d8')}
function ciz(g){K.zemin(g,'1632047094596-851f985c6c85',.86);
 K.kutu(g,0,0,960,44,0,'#000000a0');K.yazi(g,'RENK ŞÖLENİ',22,23,22,'#ffd36b','left',1);
 if(bekle){var ad=Object.keys(UZAK).map(function(i){return UZAK[i]});qrCiz(g,'Aynı Wi‑Fi’da karekodu okutun.');K.yazi(g,ad.length?'Masada: '+ad.join(', '):'Oyuncu bekleniyor…',480,446,20,'#ffd36b');K.yazi(g,'Hazır olunca OK tuşuna basın (eksik yerlere bilgisayar oturur)',480,486,17,'#fff');return}
 var ben=O.filter(function(p){return p.tv})[0],diger=O.filter(function(p){return!p.tv}),gen=920/diger.length;
 diger.forEach(function(p,i){var x=20+i*gen,on=O[sira]===p;K.kutu(g,x+4,56,gen-8,104,14,on?'#ffd36b33':'#ffffff12');if(on){g.strokeStyle='#ffd36b';g.lineWidth=3;g.stroke()}K.yazi(g,p.ad+' · '+p.el.length,x+gen/2,76,18,on?'#ffd36b':'#fff','center',1);
  var n=Math.min(p.el.length,10),ad=Math.min(22,(gen-60)/Math.max(1,n-1)),bx=x+gen/2-(ad*(n-1)+34)/2;for(var j=0;j<n;j++)arka(g,bx+j*ad,96,34)});
 var ry=190;K.kutu(g,312,ry-6,336,162,80,RENK[renk]+'40');arka(g,372,ry+4,92);K.yazi(g,'Deste',418,ry+160,13,'#b9c2d8');
 var e=uc?1-Math.pow(1-uc.t,3):1;kart(g,atik[atik.length-1],500,ry+4-(1-e)*60,92);K.yazi(g,RAD[renk],546,ry+160,15,RENK[renk],'center',1);K.yazi(g,yon>0?'→':'←',480,ry+74,26,'#fff');
 if(olayT>0&&!bitis)K.yazi(g,olay,480,364,19,'#ffd36b');
 if(ben){var n=ben.el.length,ad2=Math.min(86,(900-80)/Math.max(1,n-1)),bx2=480-(ad2*(n-1)+80)/2,benSira=O[sira]===ben;
  ben.el.forEach(function(c,i){if(i!==sec)kart(g,c,bx2+i*ad2,390,80,benSira&&!uygun(ben,c))});
  if(n&&ben.el[sec]!==undefined){var s=bx2+sec*ad2;kart(g,ben.el[sec],s,benSira?376:390,80);if(benSira){g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(s-3,373,86,126)}}
  K.yazi(g,benSira?(cekti?'OK: oyna · ▼: pas geç':'Sıra sizde · OK: oyna · ▼: kart çek')+' · '+Math.ceil(sure):'▲: telefonla katıl',480,526,15,benSira?'#fff':'#9aa3bd')}
 else{var s2=O[sira];K.yazi(g,'Sıra: '+s2.ad+(s2.bot?'':' · '+Math.ceil(sure)+' sn'),480,428,34,'#fff','center',1);K.yazi(g,'Kartlarınız telefonunuzda · ▲: karekod',480,480,18,'#b9c2d8')}
 if(renkSec>=0){g.fillStyle='#000000cc';g.fillRect(0,44,960,496);K.yazi(g,'Renk seçin',480,180,34,'#fff','center',1);RENK.forEach(function(f,i){var x=250+i*120,b=i===renkSec;K.kutu(g,x,b?224:240,100,100,22,f);if(b){g.strokeStyle='#fff';g.lineWidth=6;g.stroke()}K.yazi(g,RAD[i],x+50,370,18,b?'#fff':'#9aa3bd')})}
 K.solen(g);
 if(bitis>0){K.kutu(g,220,190,520,150,30,'rgba(12,16,40,.95)');g.strokeStyle='#ffd36b';g.lineWidth=5;g.stroke();K.yazi(g,kazanan==='Siz'?'KAZANDINIZ!':'KAZANAN',480,238,44,'#ffd36b','center',1);K.yazi(g,kazanan,480,298,34,'#fff');K.solen(g)}
 if(qrAc)qrCiz(g,'Yeni oyuncular sıradaki elde oturur. Kapatmak için OK.')}
VXO({id:'renk',ad:'Renk Şöleni',nasil:'Aynı rengi ya da aynı sayıyı atın, elinizi ilk siz bitirin. Bir kartınız kalınca “Son kart” denir. Telefonlarla oynanırsa herkes kartını kendi telefonunda görür.',modlar:[['Kumandayla oyna',function(){telMod=false}],['Telefonlarla oyna',function(){telMod=true}]],kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
