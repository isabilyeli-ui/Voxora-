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
var sesliAcik=function(){try{return localStorage.getItem('vx-sohbet')==='1'}catch(e){return false}};
K.sesli=sesliAcik;
K.sesDegistir=function(){try{localStorage.setItem('vx-sohbet',sesliAcik()?'0':'1')}catch(e){}return sesliAcik()};
var okuZ=0;
K.oku=oku;
function oku(m){if(!sesliAcik()||simdi()<okuZ)return;okuZ=simdi()+1500+m.length*70;try{if(W.VxExt&&W.VxExt.oku){W.VxExt.oku(m);return}if(W.speechSynthesis){var u=new SpeechSynthesisUtterance(m);u.lang='tr-TR';u.rate=1.05;speechSynthesis.cancel();speechSynthesis.speak(u)}}catch(e){}}
var ac=null,gur=null;
function tik(f,q,sure,ses,gecik){try{ac=ac||new(W.AudioContext||W.webkitAudioContext)();if(!gur){gur=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate);var d=gur.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1}var t=ac.currentTime+(gecik||0),s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=gur;fl.type='bandpass';fl.frequency.value=f;fl.Q.value=q;g.gain.setValueAtTime(ses,t);g.gain.exponentialRampToValueAtTime(.001,t+sure);s.connect(fl);fl.connect(g);g.connect(ac.destination);s.start(t);s.stop(t+sure)}catch(e){}}
K.ses=function(ne){if(ne==='pul'){tik(900,6,.07,.9);tik(2200,8,.04,.4,.012)}else if(ne==='tas'){tik(2600,9,.05,.8);tik(1500,7,.05,.5,.02)}else if(ne==='kart'){tik(3800,.8,.09,.25)}else if(ne==='zar'){for(var i=0;i<7;i++)tik(1200+Math.random()*1600,7,.04,.6,i*.06+Math.random()*.03)}else if(ne==='cay'){tik(5200,30,.25,.5);tik(5600,30,.2,.4,.13)}};
/* ---- balon ---- */
function koy(ad,metin,gecik){var z=simdi()+(gecik||0);balon=balon.filter(function(b){return b.ad!==ad});if(balon.length>1)balon.shift();balon.push({ad:ad,t:metin,bas:z,bit:z+2600+metin.length*45,okundu:0})}
function baska(ad){var l=Object.keys(koltuk).filter(function(a){return a!==ad&&K.kisi(a)});return l.length?sec(l):null}
K.laf=function(ad,tur,olasilik){if(!sesliAcik())return;if(olasilik&&Math.random()>olasilik)return;var z=simdi();if(olasilik&&z-sonZ<6000)return;var k=K.kisi(ad),m=sec(ORT[tur]||['...']);if(k&&Math.random()<.35)m=sec(k.laf);if(m===sonSoz)return;sonSoz=m;sonZ=z;koy(ad,m);yuzMod[ad]={m:tur==='kazan'||tur==='mars'||tur==='dubes'?'mutlu':tur==='gele'||tur==='batti'?'uzgun':'',bit:z+3500};
 var o=baska(ad);if(o&&Math.random()<.5){var c=K.kisi(o),r=sec(CEVAP[tur]||CEVAP.genel);if(c.huy==='sinirli'||c.huy==='kiskanc')yuzMod[o]={m:'kizgin',bit:z+5500};koy(o,r,2100);
  if(c.huy==='capkin'&&Math.random()<.4)K.hediye(o,ad,'💋');else if(tur==='batti')K.hediye(o,ad,'🧻');else if(tur==='kazan'&&Math.random()<.5)K.hediye(o,ad,c.huy==='capkin'?'🍾':c.huy==='sinirli'?'🩴':'👏')}};
K.hediye=function(kim,kime,ne){if(!sesliAcik())return;var a=koltuk[kim],b=koltuk[kime];if(!a||!b||ucan.length>3)return;ucan.push({a:a,b:b,e:ne,t:0});K.ses('cay')};
/* kendiliginden sohbet: fikra, yan masaya laf, cay ismarlama, huya gore laf */
function sohbet(){var l=Object.keys(koltuk).filter(function(a){return K.kisi(a)});if(!l.length)return;var ad=sec(l),k=K.kisi(ad),r=Math.random(),o=baska(ad);
 if(k.huy==='fikraci'&&r<.7){koy(ad,sec(FIKRA));if(o)koy(o,sec(['Hahaha, yine mi bu!','Güldüm ama belli etmiyorum.','Bunu dedemden dinlemiştim.']),6500)}
 else if(r<.25){koy(ad,sec(YAN));if(o)koy(o,sec(['Aman duymasınlar!','Doğru söze ne denir.','Sen önce kendi masanı toparla.']),3000)}
 else if(r<.4&&o){koy(ad,'Benden sana bir çay.');K.hediye(ad,o,'☕');koy(o,sec(['Ellerine sağlık.','Rüşvetle olmaz bu iş.','Şekerli olsaydı bari.']),2600)}
 else if(k.huy==='capkin'&&o&&r<.7){koy(ad,sec(k.laf));K.hediye(ad,o,sec(['🌹','💋','🍾']));koy(o,sec(['Önüne bak sen!','Yine başladı bizimki.','Gülü al, kozu ver.']),2600)}
 else{koy(ad,sec(k.laf));if(o&&Math.random()<.6)koy(o,sec(CEVAP.genel),2600)}}
/* insanin sirasinda beklenirse takil; arada bir sohbet */
K.bekle=function(dt,insan){if(!sesliAcik())return;bosT-=dt;if(bosT<=0){bosT=45+Math.random()*40;if(!balon.length)sohbet()}
 if(!insan){sabir=0;return}sabir+=dt;if(sabir>25){sabir=-40;var l=Object.keys(koltuk).filter(function(a){return K.kisi(a)});if(l.length)K.laf(sec(l),'bekle')}};
K.lafAl=function(){var z=simdi();for(var i=balon.length-1;i>=0;i--)if(z>=balon[i].bas&&z<balon[i].bit)return balon[i].ad+': “'+balon[i].t+'”';return''};
/* ---- karikatur yuz ---- */
var FOTO={'Hüsnü Amca':'1533101585792-27f81a845550','Nermin Teyze':'1566616213894-2d4e1baee5d8','Şevket':'1500648767791-00dcc994a43e','Fıkracı Cemil':'1568602471122-7832951cc4c5','Fatma Abla':'1573497019940-1c28c88b4f3e','Rıza Usta':'1552058544-f2b08422138a','Labali Nuri':'1566492031773-4f4e44671857'};
K.yuz=function(g,ad,x,y,r,aktif){var i=FOTO[ad]?K.foto(FOTO[ad],160,160):null;g.save();g.beginPath();g.arc(x,y,r,0,7);g.fillStyle='#31406a';g.fill();
 if(i&&K.tamam(i)){g.clip();g.drawImage(i,x-r,y-r,r*2,r*2)}else K.yazi(g,String(ad||'?').charAt(0).toUpperCase(),x,y+1,r,'#fff');
 g.restore();g.strokeStyle=aktif?'#ffd36b':'#e7c38466';g.lineWidth=aktif?4:2;g.beginPath();g.arc(x,y,r,0,7);g.stroke()};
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
