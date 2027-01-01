/* Voxora oyunlari icin ortak iskelet: 960x540 tuval, seviyeler, kumanda */
(function(){'use strict';
var W=window,D=document,o,c,g,durum='menu',sev=1,puan=0,son=0,ses=true,ac=null,tut={},zaman={};
var TUS={ArrowLeft:'sol',ArrowRight:'sag',ArrowUp:'ust',ArrowDown:'alt',' ':'ok',Enter:'ok'};
function $(i){return D.getElementById(i)}
function oku(){try{return Math.max(1,+localStorage.getItem('vxo-'+o.id)||1)}catch(e){return 1}}
function yaz(n){try{if(n>oku())localStorage.setItem('vxo-'+o.id,n)}catch(e){}}
function bip(f,s,t,v){if(!ses)return;try{ac=ac||new(W.AudioContext||W.webkitAudioContext)();var a=ac.createOscillator(),k=ac.createGain(),n=ac.currentTime;a.type=t||'sine';a.frequency.value=f;k.gain.setValueAtTime(v||.09,n);k.gain.exponentialRampToValueAtTime(.001,n+(s||.08));a.connect(k);k.connect(ac.destination);a.start(n);a.stop(n+(s||.08))}catch(e){}}
var K=1,DIK=false,parca=[],sars=0;
function boy(){DIK=innerHeight>innerWidth;var W1=DIK?innerHeight:innerWidth,H1=DIK?innerWidth:innerHeight,k=Math.min(W1/960,H1/540),p=Math.min(W.devicePixelRatio||1,1280/(960*k),2);K=k;
 c.style.width=960*k+'px';c.style.height=540*k+'px';c.style.transform='translate(-50%,-50%)'+(DIK?' rotate(90deg)':'');c.width=Math.round(960*k*p);c.height=Math.round(540*k*p);g.setTransform(k*p,0,0,k*p,0,0);
 var v=$('perde');if(v){v.style.width=W1+'px';v.style.height=H1+'px';v.style.transform='translate(-50%,-50%)'+(DIK?' rotate(90deg)':'');v.style.setProperty('--u',W1/100+'px')}}
function patla(x,y,renk,n,hiz){for(var i=0;i<n&&parca.length<260;i++){var a=Math.random()*6.283,h=(hiz||220)*(.25+Math.random());parca.push({x:x,y:y,vx:Math.cos(a)*h,vy:Math.sin(a)*h,o:1,r:2+Math.random()*3,c:renk})}}
function parcaCiz(dt){for(var i=parca.length-1;i>=0;i--){var q=parca[i];q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.96;q.vy*=.96;q.o-=dt*1.8;if(q.o<=0){parca.splice(i,1);continue}g.globalAlpha=q.o;g.fillStyle=q.c;g.fillRect(q.x-q.r,q.y-q.r,q.r*2,q.r*2)}g.globalAlpha=1}
/* dokunma: oyunun kendi dokun() islevi yoksa kaydirma = yon tusu, dokunus = tamam */
function nokta(e){var r=c.getBoundingClientRect();return DIK?[(e.clientY-r.top)/K,(r.right-e.clientX)/K]:[(e.clientX-r.left)/K,(e.clientY-r.top)/K]}
var bas0=null;
function dokunma(tip,e){if(durum!=='oyun')return;var q=nokta(e);e.preventDefault();
 if(o.dokun){o.dokun(tip,q[0],q[1]);return}
 if(tip==='bas'){bas0={x:q[0],y:q[1],gitti:false};return}
 if(!bas0)return;var dx=q[0]-bas0.x,dy=q[1]-bas0.y;
 if(tip==='surukle'&&Math.max(Math.abs(dx),Math.abs(dy))>28){o.tus&&o.tus(Math.abs(dx)>Math.abs(dy)?(dx>0?'sag':'sol'):(dy>0?'alt':'ust'));bas0={x:q[0],y:q[1],gitti:true}}
 if(tip==='birak'){if(!bas0.gitti)o.tus&&o.tus('ok');bas0=null}}
function perde(baslik,yazi,dugmeler){var p=$('perde');p.innerHTML='<div><h1></h1><p></p><div class="d"></div></div>';p.querySelector('h1').textContent=baslik;p.querySelector('p').textContent=yazi;
 dugmeler.forEach(function(d,i){var b=D.createElement('button');b.type='button';b.textContent=d[0];if(!i)b.className='devam';b.onclick=function(){b.blur();d[1]()};p.querySelector('.d').appendChild(b)});p.style.display='grid';boy()}
function basla(n){sev=n;parca=[];if(n===1)puan=0;$('perde').style.display='none';tut={};API.tut=tut;o.kur(n);durum='oyun';son=performance.now()}
function menu(){durum='menu';var e=oku(),d=o.modlar?o.modlar.map(function(m){return [m[0],function(){if(m[1])m[1]();basla(e)}]}):[['Başla',function(){basla(1)}]];if(!o.modlar&&e>1)d.unshift(['Seviye '+e+' ile devam',function(){basla(e)}]);perde(o.ad,o.nasil,d)}
var API={g:null,bitir:function(baslik,yazi){if(durum!=='oyun')return;durum='bitti';bip(660,.12);setTimeout(function(){bip(990,.25)},140);setTimeout(function(){perde(baslik,yazi||'',[['Tekrar oyna',function(){basla(sev)}],['Ana ekran',menu]])},900)},bip:bip,tut:tut,patla:patla,salla:function(n){sars=Math.max(sars,n)},
 puan:function(n){puan+=n},seviye:function(){return sev},
 kazan:function(yazi){if(durum!=='oyun')return;durum='bitti';yaz(sev+1);bip(660,.12);setTimeout(function(){bip(880,.12)},110);setTimeout(function(){bip(1175,.25)},220);
  setTimeout(function(){perde('Seviye '+sev+' tamam!',yazi||'Sıradaki seviye biraz daha zor.',[['Sıradaki seviye',function(){basla(sev+1)}],['Ana ekran',menu]])},500)},
 kaybet:function(yazi){if(durum!=='oyun')return;durum='bitti';bip(160,.4,'sawtooth');setTimeout(function(){perde('Olmadı!',(yazi?yazi+' ':'')+'Puan: '+puan,[['Tekrar dene',function(){puan=0;basla(sev)}],['Ana ekran',menu]])},600)},
 ust:function(sag){g.fillStyle='#000000a0';g.fillRect(0,0,960,44);g.font='800 20px system-ui,sans-serif';g.textBaseline='middle';g.textAlign='left';g.fillStyle='#e7c384';g.fillText('Seviye '+sev,22,23);g.textAlign='center';g.fillStyle='#fff';g.fillText('Puan '+puan,480,23);g.textAlign='right';g.fillStyle='#b9c2d8';g.fillText(sag||'',938,23)}};
W.VXO=function(oyun){o=oyun;
 var s=D.createElement('style');s.textContent='html,body{margin:0;height:100%;overflow:hidden;background:#05070c;color:#fff;font-family:system-ui,sans-serif}canvas{position:absolute;left:50%;top:50%;touch-action:none}.tools{position:absolute;left:-200px;top:0}#perde{position:absolute;left:50%;top:50%;display:grid;place-items:center;background:#05070cd9;text-align:center}#perde>div{max-width:calc(var(--u)*80)}#perde h1{margin:0 0 calc(var(--u)*1);font:900 calc(var(--u)*6) Georgia,serif;color:#f4e3bb}#perde p{margin:0 0 calc(var(--u)*2.5);font-size:calc(var(--u)*2.1);color:#dbe1ee;line-height:1.5}#perde .d{display:flex;gap:calc(var(--u)*2);justify-content:center}#perde button{border:0;border-radius:99px;padding:calc(var(--u)*1.5) calc(var(--u)*3.2);font:800 calc(var(--u)*2.1) system-ui,sans-serif;background:#ffffff26;color:#fff}#perde button.devam{background:#e7c384;color:#160f02}';D.head.appendChild(s);
 c=D.createElement('canvas');D.body.appendChild(c);g=c.getContext('2d');API.g=g;
 var t=D.createElement('div');t.className='tools';t.innerHTML='<button id="pause" type="button">Duraklat</button><button id="sound" type="button">Ses</button>';D.body.appendChild(t);
 var p=D.createElement('div');p.id='perde';D.body.appendChild(p);
 $('pause').onclick=function(){if(durum!=='oyun')return;durum='dur';perde('Duraklatıldı','',[['Devam',function(){$('perde').style.display='none';tut={};API.tut=tut;durum='oyun'}],['Ana ekran',menu]])};
 $('sound').onclick=function(){ses=!ses};
 addEventListener('keydown',function(e){var k=TUS[e.key];if(!k)return;if(durum!=='oyun')return;e.preventDefault();if(tut[k])return;tut[k]=1;zaman[k]=performance.now();o.tus&&o.tus(k)});
 addEventListener('keyup',function(e){var k=TUS[e.key];if(k)delete tut[k]});
 c.addEventListener('pointerdown',function(e){try{c.setPointerCapture(e.pointerId)}catch(x){}dokunma('bas',e)});c.addEventListener('pointermove',function(e){if(e.buttons)dokunma('surukle',e)});c.addEventListener('pointerup',function(e){dokunma('birak',e)});
 addEventListener('resize',boy);boy();o.kur(1);menu();
 son=performance.now();requestAnimationFrame(function kare(z){var kalan=Math.max(0,Math.min((z-son)/1000,.1));son=z;
  if(durum==='oyun'){while(kalan>0){var a=Math.min(kalan,1/120);
    /* tus basili tutuluyorsa (tek basistan uzun) surekli hareket */
    var uzun={};for(var k in tut)if(z-zaman[k]>440||W.VXO_hemen)uzun[k]=1;o.ilerle(a,uzun);kalan-=a;if(durum!=='oyun')break}}
  g.save();if(sars>0){g.translate((Math.random()-.5)*sars,(Math.random()-.5)*sars);sars=Math.max(0,sars-60*Math.max(.001,Math.min(.05,(z-(W.__z||z))/1000)))}o.ciz(g,API);parcaCiz(durum==='dur'?0:Math.min(.05,(z-(W.__z||z))/1000));W.__z=z;g.restore();requestAnimationFrame(kare)})};
W.VXO.api=API;
})();
