(function(){'use strict';
var A=VXO.api,o=null,anim=[],kon=[],yazi=[],sec=1,zaman=0,el=0,dg;
var SE=['♠','♥','♦','♣'],AD=['','','2','3','4','5','6','7','8','9','10','J','Q','K','A'],EL=['Yüksek kart','Per','Döper','Üçlü','Kent','Renk','Ful','Kare','Renkli kent'];
var KISI=[['Siz',480,424],['Deniz',120,250],['Arda',480,94],['Elif',840,250]];
function R(a,b){return a+Math.random()*(b-a)}
function deste(){var d=[],s,r,i,j,t;for(s=0;s<4;s++)for(r=2;r<=14;r++)d.push(r*4+s);for(i=51;i>0;i--){j=Math.floor(Math.random()*(i+1));t=d[i];d[i]=d[j];d[j]=t}return d}
/* 5-7 karttan en iyi elin puani */
function puanla(k){var say={},renk=[[],[],[],[]],i,r;for(i=0;i<k.length;i++){r=k[i]>>2;say[r]=(say[r]||0)+1;renk[k[i]&3].push(r)}
 function sira(l){var v={};l.forEach(function(x){v[x]=1});if(v[14])v[1]=1;for(var h=14;h>=5;h--)if(v[h]&&v[h-1]&&v[h-2]&&v[h-3]&&v[h-4])return h;return 0}
 function skor(t,l){var s=t,i;for(i=0;i<5;i++)s=s*15+(l[i]||0);return s}
 var f=renk.filter(function(l){return l.length>=5})[0];if(f){f.sort(function(a,b){return b-a});r=sira(f);if(r)return skor(8,[r])}
 var g=Object.keys(say).map(Number).sort(function(a,b){return say[b]-say[a]||b-a});
 function kalan(haric,n){return g.filter(function(x){return haric.indexOf(x)<0}).sort(function(a,b){return b-a}).slice(0,n)}
 if(say[g[0]]===4)return skor(7,[g[0]].concat(kalan([g[0]],1)));
 if(say[g[0]]===3&&say[g[1]]>=2)return skor(6,[g[0],g[1]]);
 if(f)return skor(5,f);r=sira(g);if(r)return skor(4,[r]);
 if(say[g[0]]===3)return skor(3,[g[0]].concat(kalan([g[0]],2)));
 if(say[g[0]]===2&&say[g[1]]===2)return skor(2,[g[0],g[1]].concat(kalan([g[0],g[1]],1)));
 if(say[g[0]]===2)return skor(1,[g[0]].concat(kalan([g[0]],3)));
 return skor(0,kalan([],5))}
function tur(s){return Math.floor(s/759375)}
function sans(el_,ortak,rakip,n){var kaz=0,i,j,k;var kul={};el_.concat(ortak).forEach(function(c){kul[c]=1});var d=deste().filter(function(c){return !kul[c]});
 for(i=0;i<n;i++){for(j=0;j<2*rakip+5-ortak.length;j++){k=j+Math.floor(Math.random()*(d.length-j));var t=d[j];d[j]=d[k];d[k]=t}
  var o2=ortak.concat(d.slice(0,5-ortak.length)),b=puanla(el_.concat(o2)),p=5-ortak.length,iyi=1;
  for(j=0;j<rakip;j++){var x=puanla([d[p+2*j],d[p+2*j+1]].concat(o2));if(x>b){iyi=0;break}if(x===b)iyi=.5}kaz+=iyi}
 return kaz/n}
function zor(){var s=A.seviye();return s<3?0:s<5?1:2}
function yaz(t,x,y,c,b){yazi.push({t:t,x:x,y:y,c:c||'#fff',b:b||24,o:1.4})}
function ucur(x0,y0,x1,y1,tip,kart,gec){anim.push({x0:x0,y0:y0,x1:x1,y1:y1,t:-(gec||0),tip:tip,k:kart})}
function kur(s){o={o:KISI.map(function(k,i){return{ad:k[0],x:k[1],y:k[2],para:i?1000+(s-1)*120:1000,kart:[],bahis:0,top:0,pas:false,dis:false,soz:''}}),kor:Math.min(20+(s-1)*10,100),dag:3,hedef:2000+(s-1)*250};anim=[];kon=[];yazi=[];el=0;yeniEl()}
function aktif(){return o.o.filter(function(p){return !p.dis&&!p.pas})}
function koy(p,m){m=Math.min(m,p.para);p.para-=m;p.bahis+=m;p.top+=m;if(m){ucur(p.x,p.y,480,208,'fis');A.bip(1200,.03,'square',.05)}}
function sonraki(i){do{i=(i+1)%4}while(o.o[i].dis);return i}
function yeniEl(){el++;var d=deste();o.d=d;o.masa=[];o.acik=false;o.kazanan=null;
 o.o.forEach(function(p){p.bahis=p.top=0;p.soz='';p.pas=false;if(p.para<=0){p.dis=true}p.kart=p.dis?[]:[d.pop(),d.pop()];p.pas=p.dis});
 o.dag=sonraki(o.dag);var sb=sonraki(o.dag),bb=sonraki(sb);koy(o.o[sb],o.kor/2);koy(o.o[bb],o.kor);o.enY=o.kor;o.sira=sonraki(bb);o.kaldi=aktif().filter(function(p){return p.para>0}).length;o.asama='oyun';o.bekle=1.1;o.gel=zaman;sec=1;
 o.o.forEach(function(p,i){if(!p.dis){ucur(480,208,p.x,p.y,'kart',null,i*.08);ucur(480,208,p.x,p.y,'kart',null,.35+i*.08)}});A.bip(300,.1,'triangle')}
function yap(i,ne){var p=o.o[i],borc=o.enY-p.bahis;
 if(ne==='pas'){p.pas=true;p.soz='Pas';A.bip(220,.08)}
 else if(ne==='gor'){koy(p,borc);p.soz=borc?'Gördü':'Bekledi';if(!borc)A.bip(500,.05)}
 else{var pot=o.o.reduce(function(a,q){return a+q.top},0),ek=ne==='hepsi'?p.para:Math.min(p.para,borc+Math.max(o.kor*2,Math.round(pot*.6/10)*10));koy(p,ek);
   if(p.bahis>o.enY){o.enY=p.bahis;p.soz=p.para?'Artırdı':'HEPSİ!';o.kaldi=aktif().filter(function(q){return q.para>0&&q!==p}).length+1}else p.soz='Gördü';
   if(!p.para){yaz('HEPSİ!',p.x,p.y-70,'#ffd34d',34);A.bip(700,.3,'sawtooth',.1)}}
 o.kaldi--;
 if(aktif().length===1)return bitir();
 var kalanlar=aktif().filter(function(q){return q.para>0});
 if(o.kaldi<=0||!kalanlar.length||(kalanlar.length===1&&kalanlar[0].bahis>=o.enY))return sokak();
 do{o.sira=(o.sira+1)%4}while(o.o[o.sira].pas||o.o[o.sira].para<=0);o.bekle=.75;sec=1}
function sokak(){if(o.masa.length===5)return bitir();var n=o.masa.length?1:3,i;for(i=0;i<n;i++){o.masa.push(o.d.pop());ucur(480,60,330+(o.masa.length-1)*75,208,'kart',null,i*.14);setTimeout(A.bip,i*140,400+i*60,.08,'triangle')}
 o.o.forEach(function(p){p.bahis=0;if(!p.pas)p.soz=p.para?'':'HEPSİ!'});o.enY=0;
 var k=aktif().filter(function(q){return q.para>0});o.kaldi=k.length;
 if(k.length<2){o.asama='bekle';o.bekle=1.1;o.sonra=sokak;return}
 o.asama='oyun';o.sira=o.dag;do{o.sira=(o.sira+1)%4}while(o.o[o.sira].pas||o.o[o.sira].para<=0);o.bekle=1.1;sec=1}
function bitir(){var l=aktif();o.acik=l.length>1;if(l.length>1)while(o.masa.length<5)o.masa.push(o.d.pop());
 l.forEach(function(p){p.s=l.length>1?puanla(p.kart.concat(o.masa)):1});
 var sev=o.o.map(function(p){return p.top}).filter(function(v,i,a){return v>0&&a.indexOf(v)===i}).sort(function(a,b){return a-b}),once=0,kazandi=[];
 sev.forEach(function(v){var pot=0;o.o.forEach(function(p){pot+=Math.max(0,Math.min(p.top,v)-once)});var h=l.filter(function(p){return p.top>=v});if(!h.length)h=l;var en=Math.max.apply(null,h.map(function(p){return p.s})),k=h.filter(function(p){return p.s===en});
  k.forEach(function(p){p.para+=Math.floor(pot/k.length);if(kazandi.indexOf(p)<0)kazandi.push(p)});once=v});
 var ana=kazandi.slice().sort(function(a,b){return b.s-a.s})[0];o.kazanan=kazandi;o.yazisi=ana.ad+(ana.ad==='Siz'?' kazandınız':' kazandı')+(l.length>1?' · '+EL[tur(ana.s)]:'');
 kazandi.forEach(function(p){for(var i=0;i<12;i++)ucur(480,208,p.x,p.y,'fis',null,.3+i*.05)});
 if(kazandi.indexOf(o.o[0])>=0){A.puan(50*A.seviye()+(l.length>1?tur(o.o[0].s)*40:0));[660,880,1100,1320].forEach(function(f,i){setTimeout(A.bip,i*110,f,.18)});var n=l.length>1&&tur(o.o[0].s)>=3?220:90;for(var i=0;i<n;i++)kon.push({x:R(0,960),y:R(-300,0),vx:R(-40,40),vy:R(120,320),c:'hsl('+Math.floor(R(0,360))+',90%,62%)',o:4,r:R(4,9)})}
 else A.bip(200,.3,'sawtooth',.08);
 o.asama='sonuc';o.bekle=1}
function devam(){var ben=o.o[0],rk=o.o.slice(1).filter(function(p){return p.para>0});
 if(ben.para<=0)return A.kaybet('Fişleriniz bitti.');
 if(ben.para>=o.hedef||!rk.length)return A.kazan('Masayı kazandınız! Sıradaki masada rakipler daha usta.');
 yeniEl()}
function bot(i){var p=o.o[i],borc=o.enY-p.bahis,pot=o.o.reduce(function(a,q){return a+q.top},0),z=zor(),rk=Math.max(1,aktif().length-1);
 var e=sans(p.kart,o.masa,rk,[40,110,220][z]),x=e*(rk+1),oran=borc/(pot+borc||1);x+=R(-1,1)*[.6,.3,.12][z];
 if(z===0){if(borc>p.para*.35&&x<1.1)return 'pas';if(x>1.9)return 'art';return borc&&x<.55?'pas':'gor'}
 if(x>2.1&&Math.random()<.5)return p.para<pot*1.2?'hepsi':'art';if(x>1.45)return Math.random()<.7?'art':'gor';
 if(z===2&&!borc&&Math.random()<.12)return 'art';/* blof */
 if(!borc)return 'gor';return (e>oran*(z===2?1.05:.85)&&!(borc>p.para*.4&&x<1.25))?'gor':'pas'}
function secenekler(){var b=o.enY-o.o[0].bahis,p=o.o[0].para;return[['pas','Pas'],['gor',b?'Gör '+Math.min(b,p):'Bekle'],['art','Artır'],['hepsi','Hepsi '+p]]}
function benim(){return o.asama==='oyun'&&o.sira===0&&o.bekle<=0&&o.o[0].para>0&&!o.o[0].pas}
function tus(k){if(o.asama==='sonuc'){if(k==='ok'&&o.bekle<=0)devam();return}
 if(!benim())return;if(k==='sol')sec=(sec+3)%4,A.bip(600,.03);if(k==='sag')sec=(sec+1)%4,A.bip(600,.03);if(k==='ok')yap(0,secenekler()[sec][0])}
function ilerle(dt){zaman+=dt;anim.forEach(function(a){a.t+=dt*3});anim=anim.filter(function(a){return a.t<1});
 kon.forEach(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;p.o-=dt});kon=kon.filter(function(p){return p.o>0&&p.y<560});
 yazi.forEach(function(y){y.o-=dt;y.y-=dt*30});yazi=yazi.filter(function(y){return y.o>0});
 o.bekle-=dt;if(o.bekle>0)return;
 if(o.asama==='bekle')o.sonra();
 else if(o.asama==='oyun'){var p=o.o[o.sira];if(o.sira){yap(o.sira,bot(o.sira))}else if(p.pas||p.para<=0){o.kaldi--;if(o.kaldi<=0)sokak();else{do{o.sira=(o.sira+1)%4}while(o.o[o.sira].pas||o.o[o.sira].para<=0)}}}}
function kutu(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function kart(g,x,y,c,w,kapali,parla){var h=w*1.42;x-=w/2;y-=h/2;g.fillStyle='#0006';kutu(g,x+3,y+5,w,h,7);g.fill();
 if(kapali){g.fillStyle='#8e2452';kutu(g,x,y,w,h,7);g.fill();g.strokeStyle='#e7c384';g.lineWidth=2;kutu(g,x+5,y+5,w-10,h-10,4);g.stroke();g.fillStyle='#e7c384';g.font='900 '+w*.4+'px Georgia';g.textAlign='center';g.fillText('V',x+w/2,y+h/2);return}
 g.fillStyle='#fdfaf2';kutu(g,x,y,w,h,7);g.fill();if(parla){g.strokeStyle='#ffd34d';g.lineWidth=5;g.stroke()}var s=c&3;g.fillStyle=s===1||s===2?'#d0232e':'#141722';g.textAlign='center';g.font='900 '+w*.36+'px system-ui';g.fillText(AD[c>>2],x+w*.28,y+h*.19);g.font=w*.6+'px system-ui';g.fillText(SE[s],x+w*.56,y+h*.62)}
function fis(g,x,y,r){['#d8383a','#1f6fd1','#f4c430'].forEach(function(c,i){g.fillStyle=c;g.beginPath();g.arc(x+i*r*.9-r,y-i*3,r,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.setLineDash([4,4]);g.stroke();g.setLineDash([])})}
function ciz(g){g.textBaseline='middle';var a=g.createRadialGradient(480,230,50,480,270,600);a.addColorStop(0,'#241636');a.addColorStop(1,'#07050f');g.fillStyle=a;g.fillRect(0,0,960,540);
 g.fillStyle='#5a3218';g.beginPath();g.ellipse(480,250,420,190,0,0,7);g.fill();var f=g.createRadialGradient(480,220,30,480,250,400);f.addColorStop(0,'#1c8c5f');f.addColorStop(1,'#0a4a32');g.fillStyle=f;g.beginPath();g.ellipse(480,250,395,168,0,0,7);g.fill();g.strokeStyle='#e7c38466';g.lineWidth=3;g.beginPath();g.ellipse(480,250,340,128,0,0,7);g.stroke();
 var pot=o.o.reduce(function(t,p){return t+p.top},0);fis(g,480,286,13);g.fillStyle='#ffe9a8';g.font='900 22px system-ui';g.textAlign='center';g.fillText('Ortada '+pot,480,314);
 var kz=o.asama==='sonuc'?o.kazanan:[];
 o.masa.forEach(function(c,i){var uc=anim.some(function(n){return n.tip==='kart'&&n.x1===330+i*75&&n.y1===208});if(!uc)kart(g,330+i*75,208,c,66,false,false)});
 o.o.forEach(function(p,i){if(p.dis){g.fillStyle='#ffffff40';g.font='700 16px system-ui';g.textAlign='center';g.fillText(p.ad+' masadan kalktı',p.x,p.y);return}
  var w=i?52:74,hazir=zaman-o.gel>.75,y=p.y+(i===0?-4:0),sirada=o.asama==='oyun'&&o.sira===i;
  if(sirada){var r=g.createRadialGradient(p.x,y,10,p.x,y,100+Math.sin(zaman*6)*8);r.addColorStop(0,'#ffe27a66');r.addColorStop(1,'#ffe27a00');g.fillStyle=r;g.fillRect(p.x-120,y-120,240,240)}
  if(kz.indexOf(p)>=0){g.strokeStyle='#ffd34d';g.lineWidth=3;for(var j=0;j<12;j++){var q=zaman*2+j*.52;g.beginPath();g.moveTo(p.x+Math.cos(q)*70,y+Math.sin(q)*60);g.lineTo(p.x+Math.cos(q)*98,y+Math.sin(q)*84);g.stroke()}}
  if(hazir&&!p.pas){kart(g,p.x-w*.54,y,p.kart[0],w,i>0&&!o.acik,kz.indexOf(p)>=0);kart(g,p.x+w*.54,y,p.kart[1],w,i>0&&!o.acik,kz.indexOf(p)>=0)}
  var ey=i===0?y+2:i===2?y:y+56,ex=i===0?p.x-180:i===2?p.x+148:p.x;g.fillStyle='#000000b0';kutu(g,ex-72,ey-18,144,40,12);g.fill();g.fillStyle=p.pas?'#777f95':'#fff';g.font='800 15px system-ui';g.textAlign='center';g.fillText(p.ad+(o.dag===i?' ●':''),ex,ey-6);g.fillStyle='#e7c384';g.font='800 14px system-ui';g.fillText(p.para+' fiş'+(p.soz?' · '+p.soz:''),ex,ey+11);
  if(p.bahis){var bx=p.x+(480-p.x)*.34,by=y+(240-y)*.36;if(i===0){bx=480+170;by=360}fis(g,bx,by,9);g.fillStyle='#fff';g.font='800 14px system-ui';g.fillText(p.bahis,bx,by+20)}});
 anim.forEach(function(n){if(n.t<0)return;var t=1-Math.pow(1-n.t,3),x=n.x0+(n.x1-n.x0)*t,y=n.y0+(n.y1-n.y0)*t-Math.sin(t*3.14)*30;if(n.tip==='fis')fis(g,x,y,9);else{g.save();g.translate(x,y);g.rotate((1-t)*5);kart(g,0,0,0,50,true);g.restore()}});
 var ben=o.o[0];if(!ben.pas&&zaman-o.gel>.75){var k=ben.kart.concat(o.masa),ad=o.masa.length?EL[tur(puanla(k))]:(ben.kart[0]>>2===ben.kart[1]>>2?'Per':'');if(ad){g.fillStyle='#7df3ff';g.font='900 18px system-ui';g.textAlign='left';g.fillText('Eliniz: '+ad,578,424)}}
 if(benim())secenekler().forEach(function(s,i){var x=135+i*180,a2=i===sec;g.fillStyle=a2?'#e7c384':'#ffffff1f';kutu(g,x,484,150,44,22);g.fill();if(a2){g.strokeStyle='#fff';g.lineWidth=3;g.stroke()}g.fillStyle=a2?'#160f02':'#fff';g.font='900 18px system-ui';g.textAlign='center';g.fillText(s[1],x+75,507)});
 if(o.asama==='sonuc'){g.fillStyle='#000000c8';kutu(g,230,330,500,44,22);g.fill();g.fillStyle='#ffd34d';g.font='900 22px system-ui';g.textAlign='center';g.fillText(o.yazisi,480,353);g.fillStyle='#fff';g.font='700 16px system-ui';if(o.bekle<=0)g.fillText('OK: devam',480,506)}
 kon.forEach(function(p){g.fillStyle=p.c;g.fillRect(p.x,p.y,p.r,p.r*(.5+Math.abs(Math.sin(p.y*.05))))});
 yazi.forEach(function(y){g.globalAlpha=Math.min(1,y.o);g.fillStyle=y.c;g.font='900 '+y.b+'px Georgia';g.textAlign='center';g.fillText(y.t,y.x,y.y)});g.globalAlpha=1;
 A.ust('Hedef '+o.hedef+' · '+['Kolay','Orta','Zor'][zor()])}
VXO({id:'poker',ad:'Poker Gecesi',nasil:'Sağ ve sol tuşla seçin, OK ile oynayın. Hedef fişe ulaşın; her masada rakipler daha usta. Yalnız oyun fişi, para yok.',kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
