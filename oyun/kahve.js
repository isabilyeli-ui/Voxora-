/* Voxora kahvehanesi: ozgun karikatur oyuncular, balonlar, takilmalar, hediyeler, ses, defter, kayit */
(function(){'use strict';
var K=window.KIT,W=window;
function sec(a){return a[Math.random()*a.length|0]}
var KISI=[
{ad:'Hüsnü Amca',ten:'#e8b48c',sac:'#d9d9d9',tip:'kasket',biyik:'pos',burun:1.35,gom:'#5b6b3a',huy:'bilmis',
 laf:['Ben bu oyunu sen doğmadan oynardım.','Hayat dediğin bir el oyun evladım.','Feleğin çemberinden geçtim, senden mi korkacağım?','Gençlik acele eder, usta bekler.','Bizim zamanımızda böyle oynayanı kahveye almazlardı.']},
{ad:'Nermin Teyze',ten:'#f0c2a0',sac:'#6b3f2a',tip:'topuz',gozluk:1,burun:1,gom:'#8a3f6b',kupe:1,huy:'sinirli',
 laf:['Yine mi sen? Sinirim tepemde!','Börek fırında, uzatma!','O gözlüğün altından her şeyi görüyorum.','Hile varsa terlik hazır!','Bey, şu adama bir şey söyle!']},
{ad:'Şevket',ten:'#d99f73',sac:'#161016',tip:'jole',biyik:'ince',burun:1,gom:'#a01830',papyon:1,huy:'capkin',
 laf:['Bu masaya güzellik geldi, oyun bahane.','Kaybetsem de gönlün olsun.','Bakışın kozdan kuvvetli.','Aynaya baktım, yine yakışıklıyım.','Bir gazoz ısmarlasam barışır mıyız?']},
{ad:'Fıkracı Cemil',ten:'#eab088',sac:'#c4621e',tip:'kivircik',burun:1.5,gom:'#2f6f9a',disli:1,huy:'fikraci',
 laf:['Bir fıkra daha var, kaçmayın!','Ben gülmekten taşımı göremiyorum.','Durun durun, sonu çok komik!','Kimse gülmüyor ama ben bayıldım.']},
{ad:'Fatma Abla',ten:'#dfa37c',sac:'#241610',tip:'esarp',burun:.9,gom:'#1f7a6a',kupe:1,huy:'kiskanc',
 laf:['Buna hep iyi şey geliyor, neden?','Kız sen de ne şanslıymışsın, bal!','Kıskanmıyorum, sadece çatlıyorum.','Dün rüyamda yeniyordum, ne oldu şimdi?']},
{ad:'Rıza Usta',ten:'#c98e66',sac:'#3a2c22',tip:'kel',biyik:'firca',kas:1,burun:1.4,gom:'#555a66',huy:'agir',
 laf:['Acele yok, çay demleniyor.','Bu işin matematiği var, sende yok.','Ustaya saygı, sonra hamle.','Vidayı da böyle sıkarım, rakibi de.']},
{ad:'Labali Nuri',ten:'#f2c49c',sac:'#a5702f',tip:'dagi',burun:1.1,gom:'#c98a12',disli:1,huy:'labali',
 laf:['Dün gece rüyamda okey taşı yedim.','Ha bu arada, kedim muhtar adayı.','Ben niye buradaydım ya?','Konuşmazsam hamle gelmiyor vallahi.','Karşı masanın çayı daha demli, ben oraya bakıyorum.']}];
var FIKRA=['Temel saati sormuş, adam “beşe beş var” demiş. Temel: “Yirmi beş eder!”','Hoca göle yoğurt çalmış. “Tutmaz” demişler. “Ya tutarsa?” demiş.','Garson, bu çay soğuk! Efendim, buzlu çay fiyatı almadık.','Doktor “yürüyüş yap” dedi. Ben de kahveye yürüyorum.','Temel asansöre binmiş, “çıkıyor mu” demişler, “yok, ben içindeyim” demiş.','Adam tavlada hep yenilmiş, sonunda tavlayı suçlamış. Tavla: “Zarı sen attın!”'];
var ORT={bekle:['Hadi oynasana, sıra sende!','Uyudun mu be ustam?','Çayın soğudu, hadi!','Düşünürken yaşlandık valla.','Akşama kadar bekleriz, sen rahat ol.'],cek:['Bismillah, gelsin güzeli!','Bu sefer tutacak.','Bakalım ne çıkacak.'],yerden:['Oo, yerden aldı; bir işler dönüyor!','O taş sana yaramaz sandım.'],at:['Al bakalım, hayrını gör.','Bu bana lazım değil.','Buyur, ikramım olsun.'],kir:['Kırdım, kusura bakma!','Geç, kapıda bekle!','Acıdı mı?'],dubes:['Zar tutma usta!','Bu zar ısmarlama mı?','Bal! Resmen bal!'],gele:['Gele! Otur bakalım.','Zar sana küstü.'],kazan:['Çaylar senden!','Bu iş böyle oynanır!','Yarın yine beklerim.'],mars:['Mars oldun, geçmiş olsun!'],el:['El benim!','Gel bakalım buraya.'],koz:['Koz bende, ayağınızı denk alın!'],ihale:['Yürek yemiş!','Bakalım tutacak mı?'],batti:['Battın hocam, geçmiş olsun!'],pas:['Ben yokum bu turda.','Pas, çayımı içeceğim.'],artir:['Artırıyorum, dizin titredi mi?','Yürek isteyen gelsin!'],allin:['Hepsi ortaya! Evi de koyacaktım.','Ya herro ya merro!']};
var CEVAP={bekle:['Acele işe şeytan karışır.','Sen kendi taşına bak.','Düşünüyorum, yasak mı?'],dubes:['Kıskanma, çatlarsın!','Maşallah de, nazar değecek.'],kir:['Bunu unutmam!','Gülme komşuna, gelir başına.'],kazan:['Bir el kazandı, şımardı.','Tesadüf canım, tesadüf.','Hile var bu işte!'],allin:['Blöf bu, kokusu burada.','Anneni ara, harçlık iste.'],batti:['Peçete vereyim mi?','Üzülme, çay var.'],artir:['Kime hava atıyorsun?','Cebinde akrep var senin.'],genel:['Hadi oradan!','Sen onu külahıma anlat.','Bak bak, laflara bak.','Yan masa duydu, güldü sana.','Aman, sanki paşa oldu.','Çok konuşma, oyna.']};
var YAN=['Yan masa! Sizin oyun oyun değil, dedikodu.','Ocakçı, masaya dört çay, biri açık olsun!','Yan masadaki yine taş saklıyor, gördüm.','Muhtar duydun mu, bizim burada şampiyon çıktı.','Karşı masa, sesinizi kısın, ustalar oynuyor!'];
K.kisiler=function(n){return K.karistir(KISI.slice()).slice(0,n)};
K.kisi=function(ad){for(var i=0;i<KISI.length;i++)if(KISI[i].ad===ad)return KISI[i];return null};
var agiz={};K.konustur=function(ad,ms){agiz[ad]=performance.now()+ms};K.mod=function(ad,m,ms){yuzMod[ad]={m:m,bit:performance.now()+(ms||3000)}};
K.ORT=ORT;K.CEVAP=CEVAP;K.FIKRA=FIKRA;K.YAN=YAN;
var koltuk={},balon=[],ucan=[],sonSoz='',sonZ=0,bosT=18,sabir=0,yuzMod={};
function simdi(){return performance.now()}
K.sifirla=function(){koltuk={};balon=[];ucan=[];sabir=0;bosT=14;yuzMod={}};
K.koltuk=function(ad,x,y,bx,by){koltuk[ad]={x:x,y:y,bx:bx,by:by}};
/* ---- ses ---- */
var sesliAcik=function(){try{return localStorage.getItem('vx-sesli')!=='0'}catch(e){return true}};
K.sesli=sesliAcik;
K.sesDegistir=function(){try{localStorage.setItem('vx-sesli',sesliAcik()?'0':'1')}catch(e){}return sesliAcik()};
var okuZ=0;
K.oku=oku;
function oku(m){if(!sesliAcik()||simdi()<okuZ)return;okuZ=simdi()+1500+m.length*70;try{if(W.VxExt&&W.VxExt.oku){W.VxExt.oku(m);return}if(W.speechSynthesis){var u=new SpeechSynthesisUtterance(m);u.lang='tr-TR';u.rate=1.05;speechSynthesis.cancel();speechSynthesis.speak(u)}}catch(e){}}
var ac=null,gur=null;
function tik(f,q,sure,ses,gecik){try{ac=ac||new(W.AudioContext||W.webkitAudioContext)();if(!gur){gur=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate);var d=gur.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1}var t=ac.currentTime+(gecik||0),s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=gur;fl.type='bandpass';fl.frequency.value=f;fl.Q.value=q;g.gain.setValueAtTime(ses,t);g.gain.exponentialRampToValueAtTime(.001,t+sure);s.connect(fl);fl.connect(g);g.connect(ac.destination);s.start(t);s.stop(t+sure)}catch(e){}}
K.ses=function(ne){if(ne==='pul'){tik(900,6,.07,.9);tik(2200,8,.04,.4,.012)}else if(ne==='tas'){tik(2600,9,.05,.8);tik(1500,7,.05,.5,.02)}else if(ne==='kart'){tik(3800,.8,.09,.25)}else if(ne==='zar'){for(var i=0;i<7;i++)tik(1200+Math.random()*1600,7,.04,.6,i*.06+Math.random()*.03)}else if(ne==='cay'){tik(5200,30,.25,.5);tik(5600,30,.2,.4,.13)}};
/* ---- balon ---- */
function koy(ad,metin,gecik){var z=simdi()+(gecik||0);balon=balon.filter(function(b){return b.ad!==ad});if(balon.length>1)balon.shift();balon.push({ad:ad,t:metin,bas:z,bit:z+2600+metin.length*45,okundu:0})}
function baska(ad){var l=Object.keys(koltuk).filter(function(a){return a!==ad&&K.kisi(a)});return l.length?sec(l):null}
K.laf=function(ad,tur,olasilik){if(olasilik&&Math.random()>olasilik)return;var z=simdi();if(olasilik&&z-sonZ<6000)return;var k=K.kisi(ad),m=sec(ORT[tur]||['...']);if(k&&Math.random()<.35)m=sec(k.laf);if(m===sonSoz)return;sonSoz=m;sonZ=z;koy(ad,m);yuzMod[ad]={m:tur==='kazan'||tur==='mars'||tur==='dubes'?'mutlu':tur==='gele'||tur==='batti'?'uzgun':'',bit:z+3500};
 var o=baska(ad);if(o&&Math.random()<.5){var c=K.kisi(o),r=sec(CEVAP[tur]||CEVAP.genel);if(c.huy==='sinirli'||c.huy==='kiskanc')yuzMod[o]={m:'kizgin',bit:z+5500};koy(o,r,2100);
  if(c.huy==='capkin'&&Math.random()<.4)K.hediye(o,ad,'💋');else if(tur==='batti')K.hediye(o,ad,'🧻');else if(tur==='kazan'&&Math.random()<.5)K.hediye(o,ad,c.huy==='capkin'?'🍾':c.huy==='sinirli'?'🩴':'👏')}};
K.hediye=function(kim,kime,ne){var a=koltuk[kim],b=koltuk[kime];if(!a||!b||ucan.length>3)return;ucan.push({a:a,b:b,e:ne,t:0});K.ses('cay')};
/* kendiliginden sohbet: fikra, yan masaya laf, cay ismarlama, huya gore laf */
function sohbet(){var l=Object.keys(koltuk).filter(function(a){return K.kisi(a)});if(!l.length)return;var ad=sec(l),k=K.kisi(ad),r=Math.random(),o=baska(ad);
 if(k.huy==='fikraci'&&r<.7){koy(ad,sec(FIKRA));if(o)koy(o,sec(['Hahaha, yine mi bu!','Güldüm ama belli etmiyorum.','Bunu dedemden dinlemiştim.']),6500)}
 else if(r<.25){koy(ad,sec(YAN));if(o)koy(o,sec(['Aman duymasınlar!','Doğru söze ne denir.','Sen önce kendi masanı toparla.']),3000)}
 else if(r<.4&&o){koy(ad,'Benden sana bir çay.');K.hediye(ad,o,'☕');koy(o,sec(['Ellerine sağlık.','Rüşvetle olmaz bu iş.','Şekerli olsaydı bari.']),2600)}
 else if(k.huy==='capkin'&&o&&r<.7){koy(ad,sec(k.laf));K.hediye(ad,o,sec(['🌹','💋','🍾']));koy(o,sec(['Önüne bak sen!','Yine başladı bizimki.','Gülü al, kozu ver.']),2600)}
 else{koy(ad,sec(k.laf));if(o&&Math.random()<.6)koy(o,sec(CEVAP.genel),2600)}}
/* insanin sirasinda beklenirse takil; arada bir sohbet */
K.bekle=function(dt,insan){bosT-=dt;if(bosT<=0){bosT=17+Math.random()*14;if(!balon.length)sohbet()}
 if(!insan){sabir=0;return}sabir+=dt;if(sabir>11){sabir=-8;var l=Object.keys(koltuk).filter(function(a){return K.kisi(a)});if(l.length)K.laf(sec(l),'bekle')}};
K.lafAl=function(){var z=simdi();for(var i=balon.length-1;i>=0;i--)if(z>=balon[i].bas&&z<balon[i].bit)return balon[i].ad+': “'+balon[i].t+'”';return''};
/* ---- karikatur yuz ---- */
K.yuz=function(g,ad,x,y,r,aktif){var k=K.kisi(ad);if(!k){g.fillStyle='#31406a';g.beginPath();g.arc(x,y,r,0,7);g.fill();K.yazi(g,String(ad||'?').charAt(0).toUpperCase(),x,y+1,r,'#fff');return}
 var z=simdi(),md=yuzMod[ad]&&z<yuzMod[ad].bit?yuzMod[ad].m:'',konus=z<(agiz[ad]||0)||balon.some(function(b){return b.ad===ad&&z>=b.bas&&z<b.bas+1800}),u=r/40,kirp=(z+ad.length*700)%4200<140;
 function el(cx,cy,rx,ry,c){g.fillStyle=c;g.beginPath();g.ellipse(x+cx*u,y+cy*u,rx*u,ry*u,0,0,7);g.fill()}
 function ciz2(c,w,pts){g.strokeStyle=c;g.lineWidth=w*u;g.lineCap='round';g.beginPath();g.moveTo(x+pts[0]*u,y+pts[1]*u);g.quadraticCurveTo(x+pts[2]*u,y+pts[3]*u,x+pts[4]*u,y+pts[5]*u);g.stroke()}
 g.save();g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=aktif?'#ffd36b':'#25345c';g.fill();g.clip();
 var s=konus?Math.sin(z/90)*1.2:Math.sin(z/900+ad.length)*.6;y+=s*u;
 el(0,44,34,20,k.gom);if(k.papyon){el(-6,27,6,4,'#111');el(6,27,6,4,'#111');el(0,27,3,3,'#111')}
 if(k.tip==='topuz'){el(0,-30,13,12,k.sac);el(0,-6,29,28,k.sac)}if(k.tip==='esarp'){el(0,-2,31,33,'#c23b5a');el(0,24,14,9,'#c23b5a')}if(k.tip==='kivircik')for(var i=0;i<11;i++){var a=Math.PI+i*Math.PI/10;el(Math.cos(a)*25,-5+Math.sin(a)*25,9,9,k.sac)}
 el(-25,2,6,8,k.ten);el(25,2,6,8,k.ten);if(k.kupe){el(-26,11,3,3,'#ffd36b');el(26,11,3,3,'#ffd36b')}
 el(0,2,24,27,k.ten);
 if(k.tip==='kel'){el(-22,-6,5,9,k.sac);el(22,-6,5,9,k.sac);el(-7,-19,7,3,'#ffffff55')}
 if(k.tip==='jole'){el(0,-20,25,11,k.sac);el(9,-27,15,9,k.sac);el(-12,-24,8,3,'#ffffff33')}
 if(k.tip==='dagi')for(var j=-3;j<=3;j++){g.fillStyle=k.sac;g.beginPath();g.moveTo(x+(j*7-6)*u,y-16*u);g.lineTo(x+(j*9)*u,y+(-34-(j&1)*7)*u);g.lineTo(x+(j*7+6)*u,y-16*u);g.fill()}
 if(k.tip==='topuz'){el(-14,-18,13,9,k.sac);el(14,-18,13,9,k.sac)}if(k.tip==='esarp'){el(0,-21,23,8,'#c23b5a');el(-8,-23,3,3,'#fff');el(9,-21,3,3,'#fff')}if(k.tip==='kivircik'){el(-10,-21,11,8,k.sac);el(8,-23,12,8,k.sac)}
 if(k.tip==='kasket'){el(-21,-8,5,8,k.sac);el(21,-8,5,8,k.sac);el(0,-22,27,11,'#4a4038');el(4,-14,24,5,'#2e2822')}
 /* kas, goz */
 var kk=md==='kizgin'?5:md==='uzgun'?-4:0,kw=k.kas?5:3;ciz2(k.tip==='kel'?'#2a1c10':k.sac==='#d9d9d9'?'#8d8d8d':k.sac,kw,[-18,-11-kk/2,-11,-15,-4,-11+kk]);ciz2(k.tip==='kel'?'#2a1c10':k.sac==='#d9d9d9'?'#8d8d8d':k.sac,kw,[4,-11+kk,11,-15,18,-11-kk/2]);
 if(kirp){ciz2('#222',2,[-15,-4,-10,-3,-5,-4]);ciz2('#222',2,[5,-4,10,-3,15,-4])}else{el(-10,-4,6,6,'#fff');el(10,-4,6,6,'#fff');var bx=aktif?Math.sin(z/500)*1.5:0;el(-9+bx,-3,2.8,2.8,'#1a1410');el(9+bx,-3,2.8,2.8,'#1a1410')}
 if(k.gozluk){g.strokeStyle='#33261c';g.lineWidth=2.4*u;[-10,10].forEach(function(c){g.beginPath();g.arc(x+c*u,y-4*u,9*u,0,7);g.stroke()});ciz2('#33261c',2,[-2,-5,0,-8,2,-5])}
 el(0,5,5.5*k.burun,6.5*k.burun,'#00000018');el(0,4,5*k.burun,6*k.burun,k.ten);el(-2,2,2*k.burun,2*k.burun,'#ffffff44');el(-14,8,5,3,'#e2705044');el(14,8,5,3,'#e2705044');
 var ay=17+(k.burun-1)*4;
 if(konus){el(0,ay,7,3+Math.abs(Math.sin(z/85))*5,'#5a1a1a');el(0,ay+3,4,2,'#d9606a')}
 else if(md==='mutlu'){g.fillStyle='#5a1a1a';g.beginPath();g.arc(x,y+(ay-2)*u,10*u,0,Math.PI);g.fill();el(0,ay-.5,8,2,'#fff')}
 else if(md==='kizgin'||md==='uzgun')ciz2('#5a1a1a',3,[-9,ay+4,0,ay-3,9,ay+4]);
 else ciz2('#5a1a1a',3,[-9,ay-1,0,ay+6,9,ay-1]);
 if(k.disli&&(konus||md==='mutlu'))el(0,ay-1,3.5,2.5,'#fff');
 var by=ay-6,bc=k.sac==='#d9d9d9'?'#e8e8e8':'#241810';
 if(k.biyik==='pos'){ciz2(bc,7,[0,by,-12,by-4,-20,by+7]);ciz2(bc,7,[0,by,12,by-4,20,by+7])}else if(k.biyik==='ince'){ciz2(bc,2.5,[-1,by,-7,by-2,-13,by-2]);ciz2(bc,2.5,[1,by,7,by-2,13,by-2])}else if(k.biyik==='firca')el(0,by,13,4.5,bc);
 g.restore();g.strokeStyle=aktif?'#fff':'#e7c384';g.lineWidth=aktif?4:2.5;g.beginPath();g.arc(x,y-s*u,r,0,7);g.stroke()};
/* ---- balonlar ve hediyeler en ustte ---- */
function sar(g,t,en){var s=t.split(' '),l=[''],i;for(i=0;i<s.length;i++){var d=l[l.length-1],y=d?d+' '+s[i]:s[i],w=g.measureText?g.measureText(y).width:y.length*8;if(w>en&&d)l.push(s[i]);else l[l.length-1]=y}return l}
var zC=0;
K.sahne=function(g){var z=simdi(),dt=Math.min(.05,(z-(zC||z))/1000);zC=z;
 balon=balon.filter(function(b){return z<b.bit});
 balon.forEach(function(b){if(z<b.bas)return;var p=koltuk[b.ad];if(!p)return;if(!b.okundu){b.okundu=1;oku(b.t)}
  g.font='800 15px system-ui,sans-serif';var l=sar(g,b.t,230),en=0;l.forEach(function(s){en=Math.max(en,g.measureText?g.measureText(s).width:s.length*8)});var w=en+28,h=l.length*19+16,k=Math.min(1,(z-b.bas)/160),cx=Math.max(w/2+8,Math.min(952-w/2,p.bx)),cy=Math.max(h/2+48,Math.min(534-h/2,p.by));
  g.save();g.translate(cx,cy);g.scale(k,k);g.translate(-cx,-cy);g.shadowColor='#0009';g.shadowBlur=14;K.kutu(g,cx-w/2,cy-h/2,w,h,16,'#fffdf4');g.shadowBlur=0;g.strokeStyle='#3a2206';g.lineWidth=2.5;g.stroke();
  var dx=p.x-cx,dy=p.y-cy,ux=Math.max(-w/2+18,Math.min(w/2-18,dx)),alt=dy>0?h/2:-h/2;if(Math.abs(dy)>h/2){g.fillStyle='#fffdf4';g.beginPath();g.moveTo(cx+ux-9,cy+alt);g.lineTo(cx+ux+(dx-ux)*.35,cy+alt+(dy>0?13:-13));g.lineTo(cx+ux+9,cy+alt);g.fill()}
  l.forEach(function(s,i){K.yazi(g,s,cx,cy-h/2+18+i*19,15,'#2a1804')});g.restore()});
 for(var i=ucan.length-1;i>=0;i--){var u=ucan[i];u.t+=dt/1.3;var t=Math.min(1,u.t),x=u.a.x+(u.b.x-u.a.x)*t,y=u.a.y+(u.b.y-u.a.y)*t-Math.sin(t*3.14)*90;g.font=(34+Math.sin(t*3.14)*14)+'px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(u.e,x,y);if(u.t>1.6)ucan.splice(i,1)}};
/* ---- aile defteri ---- */
K.defter={al:function(){try{return JSON.parse(localStorage.getItem('vx-defter'))||{}}catch(e){return{}}},
 ekle:function(ad,oyun,n){var d=K.defter.al(),k=d[ad]||(d[ad]={t:0});k.t+=n||1;k[oyun]=(k[oyun]||0)+(n||1);k.z=Date.now();try{localStorage.setItem('vx-defter',JSON.stringify(d))}catch(e){}},
 ozet:function(){var d=K.defter.al(),l=Object.keys(d).sort(function(a,b){return d[b].t-d[a].t});return l.length?'Kahvehane defteri: '+l.slice(0,4).map(function(a){return a+' '+d[a].t}).join(' · ')+(l.length>1?' — çaylar '+l[l.length-1]+'’den!':''):''}};
/* ---- yarim kalan oyun ---- */
K.sakla=function(id,o){try{localStorage.setItem('vx-yarim-'+id,JSON.stringify({z:Date.now(),o:o}))}catch(e){}};
K.yarim=function(id){try{var x=JSON.parse(localStorage.getItem('vx-yarim-'+id));return x&&Date.now()-x.z<7*864e5?x.o:null}catch(e){return null}};
K.sil=function(id){try{localStorage.removeItem('vx-yarim-'+id)}catch(e){}};
/* yanda kucuk karekod: oyun sirasinda da telefonla masaya oturulur */
K.miniQr=function(g,img,x,y){if(!img||!K.tamam(img))return;g.save();g.shadowColor='#000a';g.shadowBlur=10;K.kutu(g,x,y,92,108,10,'#fff');g.restore();g.drawImage(img,x+7,y+6,78,78);K.yazi(g,'Telefonla katıl',x+46,y+96,10.5,'#1c1200')};
})();
