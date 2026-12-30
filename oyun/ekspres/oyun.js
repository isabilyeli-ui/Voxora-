(function(){'use strict';
var A=VXO.api,v,zaman=0,parla=[];
var VAGON=[['Lokomotif','#5a2a2a',['Kömür kovası','Ceket askısı','Makinist masası']],['Yemek Vagonu','#6a4a1c',['Masa altı','Servis arabası','Menü dolabı']],['Salon','#4a2a5a',['Koltuk arkası','Piyano','Perde kenarı']],['Kütüphane','#1f4a3a',['Kitap rafı','Okuma lambası','Halı altı']],['Yataklı Vagon','#1f3a6a',['Yastık altı','Valiz','Lavabo']],['Bagaj','#3a3440',['Eski sandık','Şapka kutusu','Posta çuvalı']]];
var ADLAR=['Bayan Lale','Doktor Sarp','Kaptan Oya','Ressam Can','Şef Nermin','Profesör Ege','Terzi Gül','Avukat Mert'];
var OZ=[{ad:'palto',d:['mor','yeşil','kırmızı'],ip:['Mor bir iplik','Yeşil bir düğme','Kırmızı bir kumaş parçası'],s:['mor paltolu','yeşil paltolu','kırmızı paltolu']},
 {ad:'şapka',d:['şapkalı','şapkasız'],ip:['Fötr şapkadan düşen bir tüy','Dağınık, şapkasız birinin saç teli'],s:['şapkalı','şapkasız']},
 {ad:'gözlük',d:['gözlüklü','gözlüksüz'],ip:['Kırık bir gözlük camı','“Gözlüksüz de okurum” notu'],s:['gözlüklü','gözlüksüz']},
 {ad:'el',d:['solak','sağlak'],ip:['Sola yatık bir el yazısı','Sağ elle açılmış bir kilit izi'],s:['solak','sağlak']}];
var RENK=['#8a4fd0','#2f9a5f','#d8434a'],TEN=['#f2c9a0','#d9a06c','#a86f45','#f6d7b8'];
function R(n){return Math.floor(Math.random()*n)}
function karis(a){for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
var ESYA=['İnci Kolye','Altın Saat','Zümrüt Yüzük','Gümüş Pusula','Firavun Heykelciği','Kayıp Nota Defteri','Yakut Taç'];
function kur(s){var n=Math.min(4+Math.floor((s-1)/1.5),8),hepsi=[],a,b,c,d;for(a=0;a<3;a++)for(b=0;b<2;b++)for(c=0;c<2;c++)for(d=0;d<2;d++)hepsi.push([a,b,c,d]);karis(hepsi);
 var ad=karis(ADLAR.slice()).slice(0,n),kim=ad.map(function(x,i){return{ad:x,o:hepsi[i],ten:TEN[R(4)],x:false,v:i%6,soru:false}}),suclu=R(n);
 var yerler=karis([0,1,2,3,4,5]).slice(0,4),ipucu={};yerler.forEach(function(w,i){ipucu[w+':'+R(3)]=i});
 v={s:s,kim:kim,suclu:suclu,ipucu:ipucu,bulunan:[],bakildi:{},sure:Math.max(14,24-s),esya:ESYA[(s-1)%ESYA.length],mod:'tren',w:0,sec:0,k:0,soz:'',ayni:0};
 v.soz=v.esya+' trende kayboldu! ✦ parlayan vagonlarda ipucu var; yolcularla da konuşun.';parla=[]}
function isilti(x,y,c){for(var i=0;i<26;i++)parla.push({x:x,y:y,vx:(Math.random()-.5)*360,vy:(Math.random()-.7)*360,o:1,c:c})}
function harca(){v.sure--;if(v.sure<=0&&v.mod!=='kim'){v.mod='kim';v.k=0;v.soz='Tren gara giriyor! Hırsızı şimdi göstermelisiniz.';A.bip(300,.5,'sawtooth')}}
function ara(i){var key=v.w+':'+i;if(v.bakildi[key]){v.soz='Buraya zaten baktınız.';return}v.bakildi[key]=1;
 if(key in v.ipucu){var o=v.ipucu[key],deg=v.kim[v.suclu].o[o];v.bulunan.push([o,deg]);v.soz='İPUCU! '+OZ[o].ip[deg]+' buldunuz → hırsız '+OZ[o].s[deg]+'.';A.puan(100);isilti(160+i*230,300,'#ffe27a');[700,930,1200].forEach(function(f,j){setTimeout(A.bip,j*100,f,.15)})}
 else{v.soz='Burada bir şey yok.';A.bip(200,.12)}harca()}
function konus(){var ic=v.kim.filter(function(k,i){return k.v===v.w});if(!ic.length){v.soz='Bu vagonda kimse yok.';return}
 var k=ic[v.ayni++%ic.length],i=v.kim.indexOf(k);if(k.soru){v.soz=k.ad+': “Söyleyeceklerimi söyledim.”';return}k.soru=true;
 var digerleri=v.kim.filter(function(q,j){return j!==i&&j!==v.suclu&&!q.temiz});
 if(i!==v.suclu&&digerleri.length){var t=digerleri[R(digerleri.length)];t.temiz=true;v.soz=k.ad+': “'+t.ad+' o sırada yanımdaydı, hırsız olamaz.”'}
 else if(i===v.suclu)v.soz=k.ad+': “Ben mi? Ben hep yerimdeydim… Başka soru yok!”';
 else v.soz=k.ad+': “Koridorda telaşlı ayak sesleri duydum.”';A.bip(520,.08,'triangle');harca()}
function tus(k){var m=v.mod,sol=k==='sol'?-1:k==='sag'?1:0;
 if(m==='tren'){if(sol){v.w=(v.w+sol+6)%6;A.bip(500,.03)}if(k==='ok'){v.mod='vagon';v.sec=0;v.ayni=0;v.soz=VAGON[v.w][0]+': nereye bakalım?';A.bip(350,.1)}if(k==='ust'){v.mod='kim';v.k=0}}
 else if(m==='vagon'){if(sol){v.sec=(v.sec+sol+5)%5;A.bip(500,.03)}if(k==='alt'){v.mod='tren'}if(k==='ust'){v.mod='kim';v.k=0}if(k==='ok'){if(v.sec<3)ara(v.sec);else if(v.sec===3)konus();else v.mod='tren'}}
 else if(m==='kim'){var n=v.kim.length;if(sol){v.k=(v.k+sol+n)%n;A.bip(500,.03)}if(k==='alt'){if(v.sure>0)v.mod='tren'}if(k==='ust'){v.kim[v.k].x=!v.kim[v.k].x;A.bip(250,.06)}if(k==='ok'){v.mod='emin'}}
 else if(m==='emin'){if(k==='ok'){var d=v.kim[v.suclu];if(v.k===v.suclu){A.puan(200+v.sure*30);A.kazan(d.ad+' yakalandı, '+v.esya+' bulundu!')}else A.kaybet('Yanlış kişi. Hırsız '+d.ad+' idi.')}else v.mod='kim'}}
function ilerle(dt){zaman+=dt;parla.forEach(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=600*dt;p.o-=dt});parla=parla.filter(function(p){return p.o>0})}
function kutu(g,x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.fill()}
function daire(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function kisi(g,x,y,k,s){var o=k.o;g.save();g.translate(x,y);g.scale(s,s);
 kutu(g,-32,-6,64,72,22,RENK[o[0]]);g.fillStyle='#ffffffcc';g.beginPath();g.moveTo(-10,-6);g.lineTo(10,-6);g.lineTo(0,24);g.fill();
 daire(g,0,-32,26,k.ten);daire(g,-9,-35,3,'#20141c');daire(g,9,-35,3,'#20141c');g.strokeStyle='#7a3a30';g.lineWidth=2.5;g.beginPath();g.arc(0,-24,8,.3,2.8);g.stroke();
 if(o[2]===0){g.strokeStyle='#1c1c28';g.lineWidth=2.5;g.beginPath();g.arc(-9,-35,7,0,7);g.moveTo(16,-35);g.arc(9,-35,7,0,7);g.moveTo(-2,-35);g.lineTo(2,-35);g.stroke()}
 if(o[1]===0){g.fillStyle='#2a1c18';g.fillRect(-32,-55,64,7);kutu(g,-20,-78,40,26,8,'#2a1c18')}else{g.fillStyle='#4a2a18';g.beginPath();g.arc(0,-40,27,3.3,6.1);g.fill()}
 /* kalem tutan el */
 var yon=o[3]===0?-1:1;daire(g,yon*34,28,9,k.ten);g.strokeStyle='#ffe27a';g.lineWidth=5;g.beginPath();g.moveTo(yon*34,28);g.lineTo(yon*46,8);g.stroke();g.restore()}
function manzara(g){var r=g.createLinearGradient(0,0,0,400);r.addColorStop(0,'#060a1e');r.addColorStop(1,'#2a2458');g.fillStyle=r;g.fillRect(0,0,960,540);
 for(var i=0;i<40;i++){g.fillStyle='#ffffff'+(i%3?'66':'cc');g.fillRect((i*137+40)%960,50+(i*71)%200,2,2)}daire(g,830,100,34,'#f4efd0');daire(g,845,92,30,'#1a1d45');
 g.fillStyle='#14163a';for(i=0;i<8;i++){var x=((i*190-zaman*40)%1520+1520)%1520-280;g.beginPath();g.moveTo(x,360);g.lineTo(x+140,230+(i%3)*30);g.lineTo(x+280,360);g.fill()}
 g.fillStyle='#0b0c1f';for(i=0;i<12;i++){x=((i*110-zaman*160)%1320+1320)%1320-120;g.beginPath();g.moveTo(x,380);g.lineTo(x+22,300);g.lineTo(x+44,380);g.fill()}}
function sar(g,t,x,y,en){var s=t.split(' '),l='',n=0;s.forEach(function(w){if(g.measureText(l+w).width>en){g.fillText(l,x,y+n++*24);l=''}l+=w+' '});g.fillText(l,x,y+n*24)}
function ciz(g){g.textBaseline='middle';manzara(g);var i;
 if(v.mod==='tren'){var sal=Math.sin(zaman*9)*1.5;g.fillStyle='#777b8c';g.fillRect(0,372,960,5);for(i=0;i<40;i++)g.fillRect((i*40-zaman*300%40),376,18,6);
  VAGON.forEach(function(w,j){var x=22+j*154,sec=v.w===j,y=(sec?215:235)+sal*(j%2?1:-1);if(sec){var a=g.createRadialGradient(x+72,y+60,10,x+72,y+60,130);a.addColorStop(0,'#ffe27a77');a.addColorStop(1,'#ffe27a00');g.fillStyle=a;g.fillRect(x-60,y-70,264,260)}
   kutu(g,x,y,144,120,14,w[1]);g.fillStyle='#e7c384';g.fillRect(x,y+92,144,6);for(var p=0;p<3;p++)kutu(g,x+12+p*44,y+22,32,40,6,'#ffd98a');v.kim.filter(function(k){return k.v===j}).forEach(function(k,q){daire(g,x+28+q*44,y+46,10,'#2a1830');kutu(g,x+16+q*44,y+52,24,12,5,'#2a1830')});
   daire(g,x+30,y+124,14,'#14141c');daire(g,x+114,y+124,14,'#14141c');g.fillStyle=sec?'#ffe27a':'#dbe1ee';g.font=(sec?'900 17px':'700 14px')+' system-ui';g.textAlign='center';g.fillText(w[0],x+72,y+154);if([0,1,2].some(function(q){return (j+':'+q) in v.ipucu&&!v.bakildi[j+':'+q]})){g.fillStyle='#ffe27a';g.font='900 '+(26+Math.sin(zaman*5+j)*5)+'px system-ui';g.fillText('✦',x+72,y-18)}})}
 else if(v.mod==='vagon'){var w=VAGON[v.w];kutu(g,30,62,900,330,22,w[1]);g.fillStyle='#00000040';g.fillRect(30,300,900,92);for(i=0;i<4;i++){kutu(g,80+i*220,90,140,100,12,'#0c1030');for(var j=0;j<4;j++){g.fillStyle='#ffffff55';g.fillRect(80+i*220+((j*47-zaman*220)%140+140)%140,100+j*22,14,2)}}
  var ic=v.kim.filter(function(k){return k.v===v.w});
  ic.forEach(function(k,q){kisi(g,760+q*90,262,k,1);g.fillStyle='#fff';g.font='700 13px system-ui';g.textAlign='center';g.fillText(k.ad,760+q*90,348+q%2*16)});
  w[2].forEach(function(ad,q){var x=70+q*225,y=235,sec=v.sec===q,b=v.bakildi[v.w+':'+q];kutu(g,x,y,180,105,14,sec?'#ffe27a':'#00000066');kutu(g,x+5,y+5,170,95,11,b?'#2b2b36':'#7a4a24');g.fillStyle='#e7c384';g.fillRect(x+20,y+40,140,5);daire(g,x+90,y+42,8,'#ffe9a8');g.fillStyle=b?'#888':'#fff';g.font='800 16px system-ui';g.textAlign='center';g.fillText(ad+(b?' ✓':''),x+90,y+78)});
  [['Konuş',760],['Trene dön',850]].forEach(function(d,q){var sec=v.sec===3+q,x=q?828:700;kutu(g,x,362,112,34,17,sec?'#ffe27a':'#000000aa');g.fillStyle=sec?'#160f02':'#fff';g.font='900 15px system-ui';g.textAlign='center';g.fillText(d[0],x+56,380)})}
 else{g.fillStyle='#000000a8';g.fillRect(0,44,960,350);var n=v.kim.length,gen=940/n;
  v.kim.forEach(function(k,j){var x=10+j*gen+gen/2,sec=v.k===j;if(sec)kutu(g,x-gen/2+3,78,gen-6,290,14,'#ffe27a40');g.globalAlpha=k.x?.3:1;kisi(g,x,190,k,Math.min(1.05,gen/110));g.fillStyle='#fff';g.font='800 '+(n>6?13:16)+'px system-ui';g.textAlign='center';var p=k.ad.split(' ');g.fillText(p[0],x,292);g.fillText(p[1]||'',x,310);
   g.font='600 '+(n>6?11:13)+'px system-ui';g.fillStyle='#b9c2d8';g.fillText(OZ[3].d[k.o[3]],x,334);if(k.temiz){g.fillStyle='#5ee0a0';g.fillText('✓ şahidi var',x,354)}g.globalAlpha=1;if(k.x){g.fillStyle='#ff6f7d';g.font='900 60px system-ui';g.fillText('✕',x,190)}});
  if(v.mod==='emin'){kutu(g,230,150,500,120,20,'#160f2af2');g.fillStyle='#ffe27a';g.font='900 24px Georgia';g.textAlign='center';g.fillText('Hırsız '+v.kim[v.k].ad+' mı?',480,190);g.fillStyle='#fff';g.font='700 17px system-ui';g.fillText('OK: evet, suçluyorum · başka tuş: vazgeç',480,235)}}
 kutu(g,20,404,620,92,16,'#000000c4');g.fillStyle='#fff';g.font='700 17px system-ui';g.textAlign='left';sar(g,v.soz,38,428,580);
 kutu(g,652,404,288,92,16,'#000000c4');g.fillStyle='#e7c384';g.font='900 15px system-ui';g.fillText('İpuçları '+v.bulunan.length+' / 4',668,422);g.fillStyle='#dbe1ee';g.font='700 14px system-ui';v.bulunan.forEach(function(b,j){g.fillText('• '+OZ[b[0]].s[b[1]],668+(j%2)*135,448+Math.floor(j/2)*24)});
 g.fillStyle='#b9c2d8';g.font='700 14px system-ui';g.textAlign='center';g.fillText(v.mod==='kim'?'◀ ▶ seç · ▲ üstünü çiz · OK suçla · ▼ trene dön':v.mod==='vagon'?'◀ ▶ seç · OK bak · ▲ şüpheliler · ▼ trene dön':'◀ ▶ vagon seç · OK gir · ▲ şüpheliler',480,518);
 parla.forEach(function(p){g.globalAlpha=Math.min(1,p.o);daire(g,p.x,p.y,4,p.c)});g.globalAlpha=1;
 A.ust('Gara '+Math.max(0,v.sure)+' hamle')}
VXO({id:'ekspres',ad:'Gece Ekspresi',nasil:'Trende değerli bir eşya kayboldu. Vagonları arayın, yolcularla konuşun, ipuçlarına uyan hırsızı tren gara varmadan bulun. Her oyunda hırsız değişir.',kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
