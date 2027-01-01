(function(){'use strict';
var A=VXO.api,K=KIT,T,hedef,anim=0,yeni=[],oldu;
var R={2:['#efe6d8','#4a3b2a'],4:['#eadbb8','#4a3b2a'],8:['#f2a65a','#fff'],16:['#ee8a45','#fff'],32:['#ec6a4c','#fff'],64:['#e84a33','#fff'],128:['#e8c85a','#3a2c00'],256:['#e8c03f','#3a2c00'],512:['#e2b020','#2a1f00'],1024:['#3fb58a','#fff'],2048:['#7a4cf0','#fff'],4096:['#2a2a55','#fff']};
function kur(s){hedef=[128,256,512,1024,2048,4096][Math.min(s-1,5)];T=[];for(var i=0;i<16;i++)T.push(0);yeni=[];oldu=0;ekle();ekle()}
function ekle(){var b=[];T.forEach(function(v,i){if(!v)b.push(i)});if(!b.length)return;var i=b[Math.random()*b.length|0];T[i]=Math.random()<.9?2:4;yeni.push(i);anim=.18}
function idx(k,a,b){return k==='sol'?a*4+b:k==='sag'?a*4+3-b:k==='ust'?b*4+a:(3-b)*4+a}
function tus(k){if(k==='ok'||oldu)return;var degisti=0,kaz=0;yeni=[];for(var a=0;a<4;a++){var s=[];for(var b=0;b<4;b++){var v=T[idx(k,a,b)];if(v)s.push(v)}var c=[];for(var i=0;i<s.length;i++){if(s[i]===s[i+1]){c.push(s[i]*2);kaz+=s[i]*2;i++}else c.push(s[i])}for(var b=0;b<4;b++){var j=idx(k,a,b),n=c[b]||0;if(T[j]!==n)degisti=1;T[j]=n}}
 if(!degisti)return;A.puan(kaz);A.bip(kaz?500+Math.min(kaz,600):240,.06,'triangle');ekle();
 if(Math.max.apply(0,T)>=hedef){oldu=1;return A.kazan(hedef+' taşına ulaştınız!')}
 if(T.indexOf(0)<0&&!T.some(function(v,i){return(i%4<3&&v===T[i+1])||(i<12&&v===T[i+4])})){oldu=1;A.kaybet('Hamle kalmadı.')}}
function ilerle(dt){anim=Math.max(0,anim-dt)}
function ciz(g){K.zemin(g,'1568828668638-b1b4014d91a2',.84);K.kutu(g,252,56,456,456,18,'#231d33e8');
 for(var i=0;i<16;i++){var x=264+(i%4)*110,y=68+(i/4|0)*110,v=T[i];K.kutu(g,x,y,102,102,14,'#ffffff12');if(!v)continue;var s=yeni.indexOf(i)>=0?1-anim*2:1,r=R[v]||R[4096],w=102*s;K.kutu(g,x+(102-w)/2,y+(102-w)/2+4,w,w,14,'#0006');K.kutu(g,x+(102-w)/2,y+(102-w)/2,w,w,14,r[0]);K.yazi(g,String(v),x+51,y+53,v<100?46:v<1000?38:30,r[1],'center',1)}
 K.yazi(g,'Hedef',126,240,18,'#b9c2d8');K.yazi(g,String(hedef),126,286,48,'#e7c384','center',1);K.yazi(g,'Aynı sayıları',834,262,17,'#b9c2d8');K.yazi(g,'birleştirin',834,288,17,'#b9c2d8');A.ust('')}
VXO({id:'iki-bin',ad:'2048',nasil:'Yön tuşlarıyla taşları kaydırın. Aynı sayılar birleşir. Hedef sayıya ulaşın.',kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
