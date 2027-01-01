(function(){'use strict';
var A=VXO.api,K=KIT,sut,sat,M,H,ox,oy,ben,gor,yil,sure,top,yon,saat=0;
var Y={ust:[0,-1,1,4],sag:[1,0,2,8],alt:[0,1,4,1],sol:[-1,0,8,2]};
function kur(s){sut=Math.min(9+s*2,25);sat=Math.min(6+s,14);H=Math.floor(Math.min(900/sut,450/sat));ox=(960-sut*H)/2;oy=56+(460-sat*H)/2;
 M=[];for(var i=0;i<sut*sat;i++)M.push(0);var g=[0],y=[0];y[0]=1;var gz={0:1};
 while(g.length){var c=g[g.length-1],x=c%sut,t=c/sut|0,K2=[];for(var k in Y){var d=Y[k],a=x+d[0],b=t+d[1];if(a>=0&&a<sut&&b>=0&&b<sat&&!gz[b*sut+a])K2.push([b*sut+a,d[2],d[3]])}
  if(!K2.length){g.pop();continue}var s2=K2[Math.random()*K2.length|0];M[c]|=s2[1];M[s2[0]]|=s2[2];gz[s2[0]]=1;g.push(s2[0])}
 ben={x:0,y:0};gor={x:0,y:0};yil=[];while(yil.length<3){var q=1+Math.random()*(sut*sat-2)|0;if(yil.indexOf(q)<0)yil.push(q)}top=sure=Math.round(25+sut*sat*.35)}
function tus(k){var d=Y[k];if(!d)return;var c=ben.y*sut+ben.x;if(!(M[c]&d[2])){A.bip(140,.05);return}
 /* koridorda bir sonraki kavsaga kadar kayar */
 do{ben.x+=d[0];ben.y+=d[1];c=ben.y*sut+ben.x;var i=yil.indexOf(c);if(i>=0){yil.splice(i,1);A.puan(25*A.seviye());A.bip(1100,.15,'triangle');A.patla(ox+ben.x*H+H/2,oy+ben.y*H+H/2,'#ffd36b',24)}
  var ac=M[c]&~d[3];}while(ac===d[2]&&!(ben.x===sut-1&&ben.y===sat-1));
 A.bip(420,.03);if(ben.x===sut-1&&ben.y===sat-1){A.puan(Math.ceil(sure));A.kazan('Çıkışı buldunuz!')}}
function ilerle(dt,uzun){saat+=dt;sure-=dt;K.tekrar(uzun,tus);var u=Math.min(1,dt*18);gor.x+=(ben.x-gor.x)*u;gor.y+=(ben.y-gor.y)*u;if(sure<=0)A.kaybet('Süre doldu.')}
function ciz(g){K.zemin(g,'1641712695162-884b8cf773bb',.72);K.kutu(g,ox-10,oy-10,sut*H+20,sat*H+20,14,'#0b1a10e6');
 g.strokeStyle='#4fae5c';g.lineWidth=Math.max(5,H*.2);g.lineCap='round';g.beginPath();
 for(var c=0;c<M.length;c++){var x=ox+(c%sut)*H,y=oy+(c/sut|0)*H,m=M[c];if(!(m&1)){g.moveTo(x,y);g.lineTo(x+H,y)}if(!(m&8)){g.moveTo(x,y);g.lineTo(x,y+H)}if(c%sut===sut-1&&!(m&2)){g.moveTo(x+H,y);g.lineTo(x+H,y+H)}if((c/sut|0)===sat-1&&!(m&4)){g.moveTo(x,y+H);g.lineTo(x+H,y+H)}}g.stroke();
 var ex=ox+(sut-.5)*H,ey=oy+(sat-.5)*H;g.save();g.shadowColor='#ffd36b';g.shadowBlur=24;g.fillStyle='#ffd36b';g.beginPath();g.arc(ex,ey,H*.28+Math.sin(saat*4)*2,0,7);g.fill();g.restore();
 yil.forEach(function(c){var x=ox+(c%sut+.5)*H,y=oy+((c/sut|0)+.5)*H;g.fillStyle='#ffe27a';g.beginPath();for(var i=0;i<10;i++){var r=i%2?H*.13:H*.3,a=i*Math.PI/5-Math.PI/2+saat;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.fill()});
 var bx=ox+(gor.x+.5)*H,by=oy+(gor.y+.5)*H,d=g.createRadialGradient(bx-H*.1,by-H*.12,1,bx,by,H*.32);d.addColorStop(0,'#fff');d.addColorStop(.4,'#5fd3ff');d.addColorStop(1,'#1560a8');g.save();g.shadowColor='#5fd3ff';g.shadowBlur=18;g.fillStyle=d;g.beginPath();g.arc(bx,by,H*.32,0,7);g.fill();g.restore();
 K.kutu(g,20,524,920,8,4,'#ffffff22');K.kutu(g,20,524,Math.max(8,920*sure/top),8,4,sure<10?'#ff4d5e':'#e7c384');A.ust(Math.ceil(sure)+' sn')}
VXO({id:'labirent',ad:'Labirent',nasil:'Yön tuşlarıyla yolu bulun, yıldızları toplayın, süre bitmeden altın çıkışa ulaşın.',kur:kur,tus:tus,ilerle:ilerle,ciz:ciz});
})();
