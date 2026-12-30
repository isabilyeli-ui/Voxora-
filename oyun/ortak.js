/* Voxora oyunlari icin ortak iskelet: 960x540 tuval, seviyeler, kumanda */
(function(){'use strict';
var W=window,D=document,o,c,g,durum='menu',sev=1,puan=0,son=0,ses=true,ac=null,tut={},zaman={};
var TUS={ArrowLeft:'sol',ArrowRight:'sag',ArrowUp:'ust',ArrowDown:'alt',' ':'ok',Enter:'ok'};
function $(i){return D.getElementById(i)}
function oku(){try{return Math.max(1,+localStorage.getItem('vxo-'+o.id)||1)}catch(e){return 1}}
function yaz(n){try{if(n>oku())localStorage.setItem('vxo-'+o.id,n)}catch(e){}}
function bip(f,s,t,v){if(!ses)return;try{ac=ac||new(W.AudioContext||W.webkitAudioContext)();var a=ac.createOscillator(),k=ac.createGain(),n=ac.currentTime;a.type=t||'sine';a.frequency.value=f;k.gain.setValueAtTime(v||.09,n);k.gain.exponentialRampToValueAtTime(.001,n+(s||.08));a.connect(k);k.connect(ac.destination);a.start(n);a.stop(n+(s||.08))}catch(e){}}
function boy(){var k=Math.min(innerWidth/960,innerHeight/540),p=Math.min(W.devicePixelRatio||1,1280/(960*k));c.style.width=960*k+'px';c.style.height=540*k+'px';c.width=Math.round(960*k*p);c.height=Math.round(540*k*p);g.setTransform(k*p,0,0,k*p,0,0)}
function perde(baslik,yazi,dugmeler){var p=$('perde');p.innerHTML='<div><h1></h1><p></p><div class="d"></div></div>';p.querySelector('h1').textContent=baslik;p.querySelector('p').textContent=yazi;
 dugmeler.forEach(function(d,i){var b=D.createElement('button');b.type='button';b.textContent=d[0];if(!i)b.className='devam';b.onclick=function(){b.blur();d[1]()};p.querySelector('.d').appendChild(b)});p.style.display='grid'}
function basla(n){sev=n;if(n===1)puan=0;$('perde').style.display='none';tut={};API.tut=tut;o.kur(n);durum='oyun';son=performance.now()}
function menu(){durum='menu';var e=oku(),d=[['Başla',function(){basla(1)}]];if(e>1)d.unshift(['Seviye '+e+' ile devam',function(){basla(e)}]);perde(o.ad,o.nasil,d)}
var API={g:null,bip:bip,tut:tut,
 puan:function(n){puan+=n},seviye:function(){return sev},
 kazan:function(yazi){if(durum!=='oyun')return;durum='bitti';yaz(sev+1);bip(660,.12);setTimeout(function(){bip(880,.12)},110);setTimeout(function(){bip(1175,.25)},220);
  setTimeout(function(){perde('Seviye '+sev+' tamam!',yazi||'Sıradaki seviye biraz daha zor.',[['Sıradaki seviye',function(){basla(sev+1)}],['Ana ekran',menu]])},500)},
 kaybet:function(yazi){if(durum!=='oyun')return;durum='bitti';bip(160,.4,'sawtooth');setTimeout(function(){perde('Olmadı!',(yazi?yazi+' ':'')+'Puan: '+puan,[['Tekrar dene',function(){puan=0;basla(sev)}],['Ana ekran',menu]])},600)},
 ust:function(sag){g.fillStyle='#000000a0';g.fillRect(0,0,960,44);g.font='800 20px system-ui,sans-serif';g.textBaseline='middle';g.textAlign='left';g.fillStyle='#e7c384';g.fillText('Seviye '+sev,22,23);g.textAlign='center';g.fillStyle='#fff';g.fillText('Puan '+puan,480,23);g.textAlign='right';g.fillStyle='#b9c2d8';g.fillText(sag||'',938,23)}};
W.VXO=function(oyun){o=oyun;
 var s=D.createElement('style');s.textContent='html,body{margin:0;height:100%;overflow:hidden;background:#05070c;color:#fff;font-family:system-ui,sans-serif}canvas{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}.tools{position:absolute;left:-200px;top:0}#perde{position:absolute;inset:0;display:grid;place-items:center;background:#05070cd9;text-align:center}#perde>div{max-width:80vw}#perde h1{margin:0 0 1.5vh;font:900 6vw Georgia,serif}#perde p{margin:0 0 4vh;font-size:2.1vw;color:#dbe1ee;line-height:1.5}#perde .d{display:flex;gap:2vw;justify-content:center}#perde button{border:0;border-radius:6vw;padding:1.6vw 3.2vw;font:800 2.1vw system-ui,sans-serif;background:#ffffff26;color:#fff}#perde button.devam{background:#e7c384;color:#160f02}';D.head.appendChild(s);
 c=D.createElement('canvas');D.body.appendChild(c);g=c.getContext('2d');API.g=g;
 var t=D.createElement('div');t.className='tools';t.innerHTML='<button id="pause" type="button">Duraklat</button><button id="sound" type="button">Ses</button>';D.body.appendChild(t);
 var p=D.createElement('div');p.id='perde';D.body.appendChild(p);
 $('pause').onclick=function(){if(durum!=='oyun')return;durum='dur';perde('Duraklatıldı','',[['Devam',function(){$('perde').style.display='none';tut={};API.tut=tut;durum='oyun'}],['Ana ekran',menu]])};
 $('sound').onclick=function(){ses=!ses};
 addEventListener('keydown',function(e){var k=TUS[e.key];if(!k)return;if(durum!=='oyun')return;e.preventDefault();if(tut[k])return;tut[k]=1;zaman[k]=performance.now();o.tus&&o.tus(k)});
 addEventListener('keyup',function(e){var k=TUS[e.key];if(k)delete tut[k]});
 addEventListener('resize',boy);boy();o.kur(1);menu();
 son=performance.now();requestAnimationFrame(function kare(z){var kalan=Math.max(0,Math.min((z-son)/1000,.1));son=z;
  if(durum==='oyun'){while(kalan>0){var a=Math.min(kalan,1/120);
    /* tus basili tutuluyorsa (tek basistan uzun) surekli hareket */
    var uzun={};for(var k in tut)if(z-zaman[k]>440||W.VXO_hemen)uzun[k]=1;o.ilerle(a,uzun);kalan-=a;if(durum!=='oyun')break}}
  o.ciz(g,API);requestAnimationFrame(kare)})};
W.VXO.api=API;
})();
