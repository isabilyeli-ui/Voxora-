(function(){'use strict';
var A=VXO.api,H=30,SU=32,SA=16,ust=52,yil,yon,sira,yem,engel,hiz,t,yenen,hedef,duvar;
var V={sol:[-1,0],sag:[1,0],ust:[0,-1],alt:[0,1]};
function dolu(x,y){return yil.some(function(p){return p[0]===x&&p[1]===y})||engel.some(function(p){return p[0]===x&&p[1]===y})}
function yemKoy(){do{yem=[1+Math.floor(Math.random()*(SU-2)),1+Math.floor(Math.random()*(SA-2))]}while(dolu(yem[0],yem[1]))}
function kur(s){yil=[[8,8],[7,8],[6,8],[5,8]];yon=[1,0];sira=[];engel=[];hiz=Math.min(8+s*1.1,19);t=0;yenen=0;hedef=5+Math.min(s,7);duvar=s>=3;
 var n=Math.min((s-1)*5,45);while(engel.length<n){var x=Math.floor(Math.random()*SU),y=Math.floor(Math.random()*SA);if(Math.abs(y-8)>1&&!dolu(x,y))engel.push([x,y])}yemKoy()}
function tus(k){var v=V[k];if(!v)return;var o=sira.length?sira[sira.length-1]:yon;if(v[0]===-o[0]&&v[1]===-o[1])return;if(v[0]===o[0]&&v[1]===o[1])return;if(sira.length<3)sira.push(v)}
function ilerle(dt){t+=dt*hiz;if(t<1)return;t-=1;if(sira.length)yon=sira.shift();var x=yil[0][0]+yon[0],y=yil[0][1]+yon[1];
 if(x<0||x>=SU||y<0||y>=SA){if(duvar)return A.kaybet('Duvara çarptınız.');x=(x+SU)%SU;y=(y+SA)%SA}
 var ye=x===yem[0]&&y===yem[1];if(!ye)yil.pop();if(dolu(x,y))return A.kaybet('Yılan bir yere çarptı.');yil.unshift([x,y]);
 if(ye){yenen++;A.puan(10*A.seviye());A.bip(700+yenen*40,.07);if(yenen>=hedef)A.kazan();else yemKoy()}}
function kutu(g,x,y,b,r,c){g.fillStyle=c;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+b,y,x+b,y+b,r);g.arcTo(x+b,y+b,x,y+b,r);g.arcTo(x,y+b,x,y,r);g.arcTo(x,y,x+b,y,r);g.fill()}
function ciz(g){g.fillStyle='#090b14';g.fillRect(0,0,960,540);
 for(var i=0;i<SU;i++)for(var j=0;j<SA;j++){g.fillStyle=(i+j)%2?'#10261f':'#12302a';g.fillRect(i*H,ust+j*H,H,H)}
 if(duvar){g.strokeStyle='#ff6f7d';g.lineWidth=4;g.strokeRect(2,ust,956,SA*H)}
 engel.forEach(function(p){kutu(g,p[0]*H+2,ust+p[1]*H+2,H-4,5,'#7b6a58')});
 g.fillStyle='#ff5d5d';g.beginPath();g.arc(yem[0]*H+15,ust+yem[1]*H+16,11,0,7);g.fill();g.fillStyle='#5ee06a';g.fillRect(yem[0]*H+14,ust+yem[1]*H+1,4,8);
 for(var k=yil.length-1;k>=0;k--){var p=yil[k];kutu(g,p[0]*H+1,ust+p[1]*H+1,H-2,10,k?(k%2?'#46c98b':'#3bb47c'):'#8ef5bd')}
 var b=yil[0];g.fillStyle='#062015';[[-1,-1],[1,1]].forEach(function(d){g.beginPath();g.arc(b[0]*H+15+yon[0]*6+Math.abs(yon[1])*d[0]*6,ust+b[1]*H+15+yon[1]*6+Math.abs(yon[0])*d[1]*6,3,0,7);g.fill()});
 A.ust('Elma '+yenen+' / '+hedef)}
VXO({id:'yilan',ad:'Yılan',nasil:'Yön tuşlarıyla yılanı yönlendirin, elmaları yiyin. Her seviyede hız artar, engeller çoğalır.',kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
