
try{(function(){
 // Kapløbet: en time i virkeligheden tager ni sekunder på skærmen
 var K=document.getElementById('kap'),q=function(i){return document.getElementById(i)};
 var igen=K.querySelector('.igen'),LAND=15.4/25.6*100,T=4500,id;
 igen.hidden=false;igen.style.visibility='hidden';var ro=matchMedia('(prefers-reduced-motion:reduce)').matches;
 // ligger over linjen med midten på stedet, men starter helt inde på siden
 function saet(e,a,b,p){var x=a+(b-a)*p;e.style.left=x+'%';e.style.transform='translateX('+(a?-50:-50*Math.min(1,p*3))+'%)';}
 function tegn(m){
  q('m1').textContent=Math.round(Math.min(m,30));q('m2').textContent=Math.round(m);
  q('s1').textContent=m<30?'min.':'min. Fremme.';q('s2').textContent=m<60?'min.':'min. Fremme.';
  saet(q('f1'),0,100,Math.min(m/30,1));saet(q('bil'),0,LAND,Math.min(m/20,1));saet(q('f2'),LAND,100,Math.max(0,(m-20)/40));
  q('bil').style.opacity=m<20?1:0;q('f2').style.opacity=m<20?0:1;
 }
 function koer(){cancelAnimationFrame(id);igen.setAttribute('aria-disabled','true');var t0;id=requestAnimationFrame(function trin(t){t0=t0||t;var m=Math.min(60,(t-t0)/T*60);tegn(m);if(m<60)id=requestAnimationFrame(trin);else{igen.style.visibility='visible';igen.removeAttribute('aria-disabled')}})}
 igen.onclick=function(){if(igen.getAttribute('aria-disabled')!=='true')koer()};
 if(ro||!('IntersectionObserver'in window)){q('bil').style.cssText='opacity:1;left:'+LAND/2+'%;transform:translateX(-50%)';igen.hidden=true;return}
 new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();koer()}},{threshold:1}).observe(K.querySelector('.nu .navne'));
})();}catch(e){}
try{(function(){var d=document.getElementById('del');d.hidden=false;d.onclick=function(){var u=location.href.split('#')[0];if(navigator.share)navigator.share({title:document.title,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){d.textContent='Linket er kopieret';setTimeout(function(){d.textContent='Del siden'},3000)})}})();}catch(e){}
// Fælles hjælp til de to levende kort
var RO=matchMedia('(prefers-reduced-motion:reduce)').matches;
function mel(t,a,b){t=(t-a)/(b-a);t=t<0?0:t>1?1:t;return t*t*(3-2*t)}
// Kamera: v=[midte x, midte y, bredde, højde], som altid skal kunne ses
function kamera(svg,v){var w=svg.clientWidth||1,h=svg.clientHeight||1,u=Math.max(v[2]/w,v[3]/h);svg.setAttribute('viewBox',(v[0]-u*w/2)+' '+(v[1]-u*h/2)+' '+u*w+' '+u*h);svg.style.setProperty('--u',u);return u}
function glid(a,b,p){var r=b[2]/a[2],k=Math.abs(r-1)<1e-3?p:(Math.pow(r,p)-1)/(r-1);return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]*Math.pow(r,p),a[3]*Math.pow(b[3]/a[3],p)]}
try{(function(){
 // Zoomer ud fra Lolland til hele Sjælland, og vejene løber sammen
 var S=document.getElementById('oest'),sek=S.closest('section'),igen=sek.querySelector('.igen');
 var TAET=[1600,1800,2300,2000],HEL=[4050,-2650,10700,17200],LOL=[S.clientWidth<600?1950:2150,S.clientWidth<600?1750:1900,5200,3500];
 var alle=function(q){return[].slice.call(S.querySelectorAll(q))};
 var mk=alle('.mk').map(function(g){return[g,g.dataset.p]}),net=alle('.net path'),by=alle('.by .mk'),stam=S.querySelector('.stam'),syd=S.querySelector('.syd'),roed=alle('.roed'),fjern=alle('.fjern'),B=S.querySelector('.biler');
 var VEJE=[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14],[15,16,17,1,2,3,4,5,6,7,8,9,10,11,12,13,14],[18,19,17,1,2,3,4,5,6,7,8,9,10,11,12,13,14],[20,21,19,17,1,2,3,4,5,6,7,8,9,10,11,12,13,14],[22,23,24,3,4,5,6,7,8,9,10,11,12,13,14],[25,23,24,3,4,5,6,7,8,9,10,11,12,13,14],[26,27,4,5,6,7,8,9,10,11,12,13,14],[28,29,30,27,4,5,6,7,8,9,10,11,12,13,14],[31,29,30,27,4,5,6,7,8,9,10,11,12,13,14],[32,33,34,35,36,37,38,8,9,10,11,12,13,14],[39,40,35,36,37,38,8,9,10,11,12,13,14],[41,42,40,35,36,37,38,8,9,10,11,12,13,14],[43,42,40,35,36,37,38,8,9,10,11,12,13,14],[44,45,10,11,12,13,14],[46,36,37,38,8,9,10,11,12,13,14],[47,37,38,8,9,10,11,12,13,14],[48,7,8,9,10,11,12,13,14],[49,50,9,10,11,12,13,14],[51,38,8,9,10,11,12,13,14],[52,50,9,10,11,12,13,14],[53,54,55,45,10,11,12,13,14],[56,11,12,13,14],[57,14],[58,12,13,14],[59,2,3,4,5,6,7,8,9,10,11,12,13,14],[60,24,3,4,5,6,7,8,9,10,11,12,13,14],[61,62,63,6,7,8,9,10,11,12,13,14],[64,54,55,45,10,11,12,13,14],[65,30,27,4,5,6,7,8,9,10,11,12,13,14],[66,62,63,6,7,8,9,10,11,12,13,14],[67,63,6,7,8,9,10,11,12,13,14],[68,21,19,17,1,2,3,4,5,6,7,8,9,10,11,12,13,14],[69,16,17,1,2,3,4,5,6,7,8,9,10,11,12,13,14],[70,5,6,7,8,9,10,11,12,13,14],[71,13,14],[72,34,35,36,37,38,8,9,10,11,12,13,14],[73,55,45,10,11,12,13,14],[74,33,34,35,36,37,38,8,9,10,11,12,13,14]],biler=[],id,NS='http://www.w3.org/2000/svg';
 function streg(p,a){p.style.strokeDasharray=a>=1?'none':a+' 2';p.style.visibility=a<=0?'hidden':'visible'}
 function ruter(){VEJE.forEach(function(v,i){for(var k=0;k<1;k++){var c=document.createElementNS(NS,'circle');B.appendChild(c);biler.push({c:c,v:v.map(function(j){return net[j]}).concat(stam),f:(i*.618+k*.5)%1,h:.06})}});
  [.1,.35,.6,.85].forEach(function(f){var c=document.createElementNS(NS,'circle');B.appendChild(c);biler.push({c:c,v:[syd],f:f,h:.13})});
  biler.forEach(function(b){b.l=b.v.map(function(p){return p.L||(p.L=p.getTotalLength())});b.sum=b.l.reduce(function(a,x){return a+x},0)})}
 function tegn(t){
  var u=kamera(S,t<9?glid(LOL,HEL,mel(t,3,5.6)):glid(HEL,LOL,mel(t,12.9,15.5)));S.querySelector('.bor').style.opacity=mel(t,3.8,5.4);
  mk.forEach(function(m){m[0].setAttribute('transform','translate('+m[1]+') scale('+u+')')});
  var P=mel(t,4.2,7);net.forEach(function(p){var a=+p.dataset.a,z=+p.dataset.z;streg(p,z>a?(P-a)/(z-a):P>=z?1:0)});
  by.forEach(function(g){g.style.opacity=mel(t,2.8,3.6)});fjern.forEach(function(g){g.style.opacity=mel(t,2.6,3.4)});
  streg(stam,mel(t,6.2,7.4));streg(syd,mel(t,6.2,7.4));streg(roed[0],1);streg(roed[1],1);var sk=Math.max(1-mel(t,3,3.8),mel(t,14.5,15.5));alle('.skilt15').forEach(function(g){g.style.opacity=sk});fjern.forEach(function(g){if(t>12.9)g.style.opacity=1-mel(t,13.5,14.5)});
  var o=mel(t,7,7.8)*(1-mel(t,26.5,27.5));
  biler.forEach(function(b){var d=((b.f+t*b.h*.6)%1)*b.sum,i=0;while(i<b.l.length-1&&d>b.l[i])d-=b.l[i++];var q=b.v[i].getPointAtLength(d);b.c.setAttribute('cx',q.x);b.c.setAttribute('cy',q.y);b.c.setAttribute('r',u*2);b.c.style.opacity=o});
 }
 var nu=30;function koer(){cancelAnimationFrame(id);if(!biler.length)ruter();igen.style.visibility='hidden';var t0;id=requestAnimationFrame(function trin(t){t0=t0||t;nu=(t-t0)/1000*1.7;tegn(nu);if(nu>16.5)igen.style.visibility='visible';if(nu<27.7)id=requestAnimationFrame(trin)})}
 addEventListener('resize',function(){if(nu<30)tegn(nu)});S._tegn=function(t){cancelAnimationFrame(id);if(!biler.length)ruter();nu=t;tegn(t)};
 if(RO||!('IntersectionObserver'in window)){return}
 igen.hidden=false;igen.onclick=koer;tegn(nu=0);
 S._tegn(30);igen.style.visibility='visible';igen.textContent='Afspil';
})();}catch(e){}
try{(function(){
 // Kragenæs Havn: M/F Askø ud, vente, ind igen. Færgerne er billeder af 3D-modeller, set skråt ovenfra
 var F=document.getElementById('film'),S=document.getElementById('havn'),q=function(i){return document.getElementById(i)},knap=F.querySelector('.spil'),pas=F.querySelector('.pas'),SI=.70711;
 var trin=[].slice.call(F.querySelectorAll('.trin button')),T=[0,6,12.5,17.5],STILL=[4.8,9.6,15,23.4],SLUT=25,t=0,id,sidst,ude;
 var FE='billeder/b01-7c84508f.webp';
 var BANE={h_asko:[[6,1052,519],[7.4,1200,524],[9.4,1540,540],[10.8,1900,548],[13.2,4010,556],[17.8,4010,556],[21,1560,540],[22.2,1200,524],[23.2,1052,519]],
  h_femo:[[1.4,2100,20],[4.2,1352,338],[8.2,1352,338],[9.3,1255,476],[10.6,1060,519],[16,1060,519],[17.2,1280,470],[19.4,2300,-60],[20.4,3200,-560]]};
 function sted(b,t){if(t<=b[0][0])return b[0].slice(1);for(var i=1;i<b.length;i++)if(t<b[i][0]){var a=b[i-1],c=b[i],p=b[i-2]||a,n=b[i+1]||c,s=(t-a[0])/(c[0]-a[0]);
   var h=function(k){if(a[1]===c[1]&&a[2]===c[2])return a[k];var d=c[0]-a[0],m=function(x,y,z){return x===y||y===z||(y[1]===z[1]&&y[2]===z[2])||(x[1]===y[1]&&x[2]===y[2])?0:(z[k]-x[k])/(z[0]-x[0])*d},m0=m(p,a,c),m1=m(a,c,n),s2=s*s,s3=s2*s;return(2*s3-3*s2+1)*a[k]+(s3-2*s2+s)*m0+(3*s2-2*s3)*c[k]+(s3-s2)*m1};return[h(1),h(2)]}
  return b[b.length-1].slice(1)}
 q('h_asko').querySelector('.lo image').setAttribute('href','billeder/b10-99df2cc4.webp');q('h_femo').querySelector('.lo image').setAttribute('href',FE);
 [['h_asko',6,4],['h_femo',4,3]].forEach(function(e){var i=q(e[0]).querySelector('.lo image');i.setAttribute('width',e[1]);i.setAttribute('height',e[2])});
 function tegn(){
  var SM=S.clientWidth<700,HA=SM?[1162,318,490,300]:[1148,318,600,318],UD=SM?[2580,393,4100,900]:[2560,393,3500,900],z=mel(t,9.4,12.4)*(1-mel(t,18.4,21.2)),u=kamera(S,glid(HA,UD,z)),vb=S.getAttribute('viewBox').split(' ').map(Number),inde=function(x,b){return Math.min(vb[0]+vb[2]-b-6*u,Math.max(vb[0]+b+6*u,x))};
  ['h_fejo','h_femo','h_asko'].forEach(function(n){var g=q(n),b=BANE[n],p=b?sted(b,t):[1160,429],m=Math.max(1,n==='h_asko'?u*(SM?.55:.95):u*(SM?.36:.5)),r=0,fart=0;
   if(b){var p2=sted(b,t+.08),dx=p2[0]-p[0],vy=p2[1]-p[1];fart=Math.min(1,Math.sqrt(dx*dx+vy*vy)/12)}
   if(n==='h_femo')r=t<8.2?160:t<9.3?160-mel(t,8.2,8.8)*10:t<10.6?150+mel(t,9.2,10.2)*30:t<16.4?180:180+mel(t,16.4,17.5)*160;
   if(n==='h_asko')r=t<12.5?0:mel(t,16.6,17.8)*180;
   g.setAttribute('transform','translate('+p[0]+' '+p[1]*SI+') scale('+m+')');
   if(n==='h_femo'&&SM)g.style.opacity=1-mel(z,.25,.6);var kv=g.querySelector('.kv');kv.style.opacity=fart;kv.setAttribute('transform','scale(1 '+SI+') rotate('+(b&&fart>.05?Math.atan2(vy,dx)*180/Math.PI:0)+')');
   var hi=[].slice.call(g.querySelectorAll('.hi use')),best=0,ba=1e9;hi.forEach(function(e,i){var d=Math.abs(((+e.getAttribute('data-r')-r+540)%360)-180);if(d<ba){ba=d;best=i}});
   var lav=b&&(z>.35||ba>12);hi.forEach(function(e,i){e.style.display=!lav&&i===best?'':'none'});g.querySelector('.lo').style.display=lav?'':'none';
   if(lav){var k=((Math.round(r/15)%24)+24)%24;if(n==='h_femo')k=Math.max(0,Math.min(11,k-12));var kol=n==='h_asko'?6:4;g.querySelector('.lo svg').setAttribute('viewBox',k%kol+' '+(k/kol|0)+' 1 1')}
   var tg=q('t_'+n.slice(2)),uu=Math.max(u,.4)*(SM?.74:1),dy=-(n==='h_fejo'?52:50)*m-22*uu;
   if(n==='h_asko')dy=z<.3?18*m+30*uu:-52*m-26*uu;
   tg.setAttribute('transform','translate('+inde(p[0],74*uu)+' '+(p[1]*SI+dy)+') scale('+uu+')');tg.style.opacity=n==='h_asko'&&p[0]>vb[0]+vb[2]-20*m?0:n==='h_asko'?Math.min(1,Math.abs(z-.3)*(z<.3?4:2.5)):(1-mel(z,.05,.3))*(n==='h_fejo'&&SM?1-mel(t,7.8,8.3)*(1-mel(t,22,23)):1)});
  var s=q('h_skilt'),f=sted(BANE.h_femo,t),us=u*(SM?.8:1);s.setAttribute('transform','translate('+inde(f[0],70*us)+' '+(f[1]*SI+20+30*us)+') scale('+us+')');s.style.opacity=mel(t,4.1,4.5)*(1-mel(t,8,8.4));
  var k=mel(t,12,12.8)*(1-mel(t,17.4,18));S.querySelector('.km').style.opacity=k;q('h_km').style.opacity=k;q('h_km').setAttribute('transform','translate(2400 '+(393-14*u)+') scale('+u*1.25+')');
  pas.style.opacity=mel(t,7,7.8);
  var min=400+mel(t,6,12.5)*4+Math.min(1,Math.max(0,(t-12.5)/5))*26+mel(t,18,23)*5;F.querySelector('.ur .t').setAttribute('transform','rotate('+min/2+')');F.querySelector('.ur .m').setAttribute('transform','rotate('+min%60*6+')');
  var n=0;T.forEach(function(x,i){if(t>=x)n=i});trin.forEach(function(b,i){if(i===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
 }
 function stop(){cancelAnimationFrame(id);id=0;knap.textContent=t>=SLUT?'Se det igen':'Afspil'}
 function koer(){if(t>=SLUT)t=0;sidst=0;knap.textContent='Pause';cancelAnimationFrame(id);id=requestAnimationFrame(function f(n){if(sidst)t+=Math.min(.1,(n-sidst)/1000);sidst=n;tegn();if(t<SLUT)id=requestAnimationFrame(f);else stop()})}
 trin.forEach(function(b,i){b.onclick=function(){if(RO){t=STILL[i];tegn()}else{t=T[i];koer()}}});
 addEventListener('resize',tegn);S._tegn=function(x){stop();t=x;tegn()};
 if(RO||!('IntersectionObserver'in window)){t=STILL[0];tegn();return}
 tegn();knap.hidden=false;knap.onclick=function(){ude=0;id?stop():koer()};
 knap.textContent='Afspil';new IntersectionObserver(function(e){if(!e[0].isIntersecting&&id)stop()},{threshold:.2}).observe(S);
})();}catch(e){}

try{(function(){
 // Knips: færgen sejler ind til lejet i Bandholm, rampen går ned, og bilen kører om bord
 var S=document.getElementById('leje'),q=function(i){return document.getElementById(i)},K=S.parentNode.querySelector('.knips'),st=S.querySelector('.st'),tom=S.querySelector('.tom'),SP=[].slice.call(document.querySelectorAll('#sparet b')),id;
 function tegn(t){
  var p=1-Math.pow(1-Math.min(1,t/2.6),2.2),r=mel(t,2.5,3.2);
  q('l_f').style.visibility=t>0?'visible':'hidden';q('l_f').setAttribute('transform','translate('+(620+(1-p)*960)+' '+(190+Math.sin(t*3)*2*(1-p))+')');
  tom.style.opacity=t>0?1-mel(t,1.4,2.3):1;q('l_r').setAttribute('transform','rotate('+(-26+27*r)+' 200 290)');
  q('l_p').setAttribute('d','M200,'+(322+4*r)+'L'+(236+4*r)+','+(272+20*r));
  var b=mel(t,3.2,4.7);q('l_b').setAttribute('transform','translate('+(62+308*b)+' '+(236+14*b)+') scale('+(.62-.1*b)+')');
  st.textContent=t<=0?'Her er plads':t<3.2?'':'30 minutter til Askø';st.style.opacity=t<=0?1:mel(t,3.2,3.6);
  SP.forEach(function(b,i){var v=mel(t,3.4+i*.55,4.3+i*.55),n=b.getAttribute('data-til'),d=n.indexOf(',')>0?1:0;b.textContent=(parseFloat(n.replace(',','.'))*v).toFixed(d).replace('.',',');if(t<=0)b.textContent=n;b.parentNode.classList.toggle('af',t>0&&v<.02)});
 }
 S._tegn=tegn;tegn(0);K.hidden=false;
 K.onclick=function(){cancelAnimationFrame(id);if(RO){tegn(6.5);return}var t0;K.textContent='Knips igen';id=requestAnimationFrame(function f(n){t0=t0||n;var t=(n-t0)/1000;tegn(t);if(t<6.4)id=requestAnimationFrame(f)})};
})();}catch(e){}

try{(function(){ // Kopiér forslaget til politikere
 var k=document.getElementById('kopi'),f=document.getElementById('forslag');if(!k||!navigator.clipboard)return;k.hidden=false;
 k.onclick=function(){navigator.clipboard.writeText(f.textContent).then(function(){k.textContent='Kopieret'},function(){var r=document.createRange();r.selectNodeContents(f);var s=getSelection();s.removeAllRanges();s.addRange(r);k.textContent='Teksten er markeret'});setTimeout(function(){k.textContent='Kopiér teksten'},3000)};
})();}catch(e){}


try{(function(){ // Send til en kollega, og kildelinks der åbner listen
 var k=document.getElementById('kollega'),f=document.getElementById('forslag');if(k&&f)k.href='mailto:?subject='+encodeURIComponent('Askøfærgen tilbage til Bandholm')+'&body='+encodeURIComponent('Se handlingsplanen: '+location.href.split('#')[0]+'#politiker\n\n'+f.textContent);[].forEach.call(document.querySelectorAll('.fold'),function(d){if(location.hash==='#'+d.id)d.open=true});
 function aabn(){var e=/^#k-/.test(location.hash)&&document.getElementById(location.hash.slice(1));if(e){document.getElementById('kilder').open=true;e.scrollIntoView();}}
 addEventListener('hashchange',aabn);aabn();[].forEach.call(document.querySelectorAll('.kl'),function(a){a.addEventListener('click',function(){document.getElementById('kilder').open=true})});
})();}catch(e){}
try{(function(){
var D=[{"navn":"2000","v":6.3579,"x":1.286,"tekst":"6,4 afgange om dagen","p":{"y":53.918,"t":"35.000 passagerer"},"m":{"y":50.992,"t":"27.500 km"}},{"navn":"2001","v":6.2795,"x":4.502,"tekst":"6,3 afgange om dagen","p":{"y":49.296,"t":"32.000 passagerer"},"m":{"y":50.225,"t":"27.000 km"}},{"navn":"2002","v":6.3945,"x":7.717,"tekst":"6,4 afgange om dagen","p":{"y":56.999,"t":"37.000 passagerer"},"m":{"y":51.144,"t":"27.500 km"}},{"navn":"2003","v":6.4055,"x":10.932,"tekst":"6,4 afgange om dagen","p":{"y":52.377,"t":"34.000 passagerer"},"m":{"y":51.231,"t":"27.600 km"}},{"navn":"2004","v":6.6366,"x":14.148,"tekst":"6,6 afgange om dagen","p":{"y":53.918,"t":"35.000 passagerer"},"m":{"y":53.226,"t":"28.700 km"}},{"navn":"2005","v":6.6877,"x":17.363,"tekst":"6,7 afgange om dagen","p":{"y":53.918,"t":"35.000 passagerer"},"m":{"y":53.49,"t":"28.800 km"}},{"navn":"2006","v":6.5808,"x":20.579,"tekst":"6,6 afgange om dagen","p":{"y":46.215,"t":"30.000 passagerer"},"m":{"y":52.635,"t":"28.300 km"}},{"navn":"2007","v":6.4301,"x":23.794,"tekst":"6,4 afgange om dagen","p":{"y":46.215,"t":"30.000 passagerer"},"m":{"y":51.43,"t":"27.700 km"},"u":{"y":67.364,"t":"36,9 mio. kr."}},{"navn":"2008","v":8.9317,"x":27.01,"tekst":"8,9 afgange om dagen","p":{"y":64.702,"t":"42.000 passagerer"},"m":{"y":71.633,"t":"38.600 km"},"u":{"y":68.459,"t":"37,5 mio. kr."}},{"navn":"2009","v":7.011,"x":30.225,"tekst":"7,0 afgange om dagen","p":{"y":61.621,"t":"40.000 passagerer"},"m":{"y":56.075,"t":"30.200 km"},"u":{"y":62.617,"t":"34,3 mio. kr."}},{"navn":"2010","v":7.2795,"x":33.441,"tekst":"7,3 afgange om dagen","p":{"y":64.702,"t":"42.000 passagerer"},"m":{"y":58.223,"t":"31.400 km"},"u":{"y":67.729,"t":"37,1 mio. kr."}},{"navn":"2011","v":7.7123,"x":36.656,"tekst":"7,7 afgange om dagen","p":{"y":60.08,"t":"39.000 passagerer"},"m":{"y":61.685,"t":"33.200 km"},"u":{"y":68.094,"t":"37,3 mio. kr."}},{"navn":"2012","v":8.2486,"x":39.871,"tekst":"8,2 afgange om dagen","p":{"y":61.621,"t":"40.000 passagerer"},"m":{"y":66.154,"t":"35.600 km"},"u":{"y":66.999,"t":"36,7 mio. kr."}},{"navn":"2013","v":7.5014,"x":43.087,"tekst":"7,5 afgange om dagen","p":{"y":61.621,"t":"40.000 passagerer"},"m":{"y":59.997,"t":"32.300 km"},"u":{"y":66.086,"t":"36,2 mio. kr."}},{"navn":"2014","v":8.0356,"x":46.302,"tekst":"8,0 afgange om dagen","p":{"y":72.404,"t":"47.000 passagerer"},"m":{"y":64.27,"t":"34.600 km"},"u":{"y":64.808,"t":"35,5 mio. kr."}},{"navn":"2015","v":7.8356,"x":49.518,"tekst":"7,8 afgange om dagen","p":{"y":64.702,"t":"42.000 passagerer"},"m":{"y":62.671,"t":"33.700 km"},"u":{"y":69.007,"t":"37,8 mio. kr."}},{"navn":"2016","v":7.9809,"x":52.733,"tekst":"8,0 afgange om dagen","p":{"y":60.08,"t":"39.000 passagerer"},"m":{"y":64.008,"t":"34.500 km"},"u":{"y":64.078,"t":"35,1 mio. kr."}},{"navn":"2017","v":7.9397,"x":55.949,"tekst":"7,9 afgange om dagen","p":{"y":63.161,"t":"41.000 passagerer"},"m":{"y":63.503,"t":"34.200 km"},"u":{"y":66.086,"t":"36,2 mio. kr."}},{"navn":"2018","v":8.074,"x":59.164,"tekst":"8,1 afgange om dagen","p":{"y":64.702,"t":"42.000 passagerer"},"m":{"y":64.578,"t":"34.800 km"},"u":{"y":63.713,"t":"34,9 mio. kr."}},{"navn":"2019","v":8.0877,"x":62.379,"tekst":"8,1 afgange om dagen","p":{"y":64.702,"t":"42.000 passagerer"},"m":{"y":64.687,"t":"34.800 km"},"u":{"y":69.007,"t":"37,8 mio. kr."}},{"navn":"2020","v":7.9617,"x":65.595,"tekst":"8,0 afgange om dagen","p":{"y":77.026,"t":"50.000 passagerer (corona)"},"m":{"y":66.329,"t":"35.700 km"},"u":{"y":66.268,"t":"36,3 mio. kr."}},{"navn":"2021","v":9.0493,"x":68.81,"tekst":"9,0 afgange om dagen","p":{"y":77.026,"t":"50.000 passagerer (corona)"},"m":{"y":74.63,"t":"40.200 km"},"u":{"y":71.563,"t":"39,2 mio. kr."}},{"navn":"2022","v":8.9863,"x":72.026,"tekst":"9,0 afgange om dagen","p":{"y":67.783,"t":"44.000 passagerer"},"m":{"y":71.891,"t":"38.700 km"},"u":{"y":74.666,"t":"40,9 mio. kr."}},{"navn":"2023","v":9.1507,"x":75.241,"tekst":"9,2 afgange om dagen","p":{"y":61.621,"t":"40.000 passagerer"},"m":{"y":73.206,"t":"39.400 km"},"u":{"y":73.206,"t":"40,1 mio. kr."}},{"navn":"2024","v":7.4481,"x":81.35,"tekst":"7,4 afgange om dagen","p":{"y":56.999,"t":"37.000 passagerer"},"m":{"y":65.627,"t":"35.300 km"},"u":{"y":70.467,"t":"38,6 mio. kr."}},{"navn":"2025","v":6.926,"x":84.566,"tekst":"6,9 afgange om dagen","p":{"y":50.837,"t":"33.000 passagerer"},"m":{"y":89.939,"t":"48.400 km"},"u":{"y":72.475,"t":"39,7 mio. kr."}},{"navn":"2026","v":5.8022,"x":87.781,"tekst":"5,8 afgange om dagen, januar til september"},{"navn":"Kommunens plan","v":4,"x":98.714,"tekst":"4 afgange om dagen"}],rod=document.querySelector('.fk'),felt=rod.querySelector('.fk-felt'),plot=rod.querySelector('.fk-plot'),ud=rod.querySelector('.fk-aflaes'),
 b=[].slice.call(rod.querySelectorAll('.fk-b')),valgt=-1,start=ud.cloneNode(true),mrk=null,finger=matchMedia('(hover:none)').matches;
function ny(t,k,s){var e=document.createElement(t);if(k)e.className=k;if(s!=null)e.textContent=s;return e}
function til(k){return rod.querySelector('#fk-'+k).checked}
start.appendChild(document.createTextNode(' '));
start.appendChild(ny('span','fk-svag',(finger?'Tryk':'Peg')+' på et år og se tallene.'));
function vis(i){
 valgt=i;[].slice.call(rod.querySelectorAll('.fk-vp')).forEach(function(e){e.remove()});if(mrk){mrk.remove();mrk=null}
 b.forEach(function(e,n){e.classList.toggle('fk-lys',n===i)});plot.classList.toggle('fk-har',i>=0);
 ud.textContent='';
 if(i<0){[].slice.call(start.cloneNode(true).childNodes).forEach(function(n){ud.appendChild(n)});felt.setAttribute('aria-valuetext','Intet år valgt');akser(null);return}
 var r=D[i],s=r.navn+': '+r.tekst;
 ud.appendChild(ny('span','fk-aar',r.navn));ud.appendChild(ny('strong','',r.tekst));
 var rk=ny('span','fk-rk');
 ['m','u'].forEach(function(k){if(!til(k)||i===27)return;var v=r[k],t=v?v.t:{p:'ingen passagertal endnu',m:'ingen km-tal endnu',u:i<7?'udgifter kendes fra 2007':'ingen udgifter endnu'}[k];
  s+=', '+t;rk.appendChild(document.createTextNode(' '));rk.appendChild(ny('i','fk-'+k,t));
  if(v){var d=ny('span','fk-pt fk-vp fk-'+k);d.style.setProperty('--x',r.x+'%');d.style.setProperty('--y',v.y+'%');d.style.zIndex=4;plot.appendChild(d)}});
 ud.appendChild(rk);
 if(i<27){mrk=ny('span','fk-a fk-valgt',r.navn);mrk.style.setProperty('--c',Math.max(1.6,r.x)+'%');felt.appendChild(mrk)}
 akser(mrk);
 felt.setAttribute('aria-valuenow',i);felt.setAttribute('aria-valuetext',s);
}
function akser(m){var q=m&&m.getBoundingClientRect();[].slice.call(felt.querySelectorAll('.fk-a:not(.fk-valgt)')).forEach(function(e){var a=e.getBoundingClientRect();e.style.opacity=q&&a.right>q.left-2&&a.left<q.right+2?0:1})}
function find(e){var q=plot.getBoundingClientRect(),x=(e.clientX-q.left)/q.width*100,m=0;D.forEach(function(r,i){if(Math.abs(r.x-x)<Math.abs(D[m].x-x))m=i});return m}
var ned=-1;
felt.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'||e.buttons){var i=find(e);if(i!==valgt)vis(i)}});
felt.addEventListener('pointerdown',function(e){var i=find(e);ned=valgt;if(e.pointerType!=='mouse'&&i===ned)vis(-1);else vis(i)});
felt.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')vis(-1)});
/* rammen vises kun ved piletaster og Tab, aldrig ved mus */
var tab=false;document.addEventListener('keydown',function(e){tab=e.key==='Tab'});document.addEventListener('pointerdown',function(){tab=false;felt.classList.remove('fk-tast')},true);
felt.addEventListener('focus',function(){if(tab)felt.classList.add('fk-tast')});
felt.addEventListener('blur',function(){felt.classList.remove('fk-tast');setTimeout(function(){if(!rod.querySelector('.fk-valg').contains(document.activeElement))vis(-1)},0)});
felt.addEventListener('keydown',function(e){var k=e.key,i=valgt;
 if(k==='ArrowRight'||k==='ArrowUp')i=i<0?0:Math.min(27,i+1);else if(k==='ArrowLeft'||k==='ArrowDown')i=i<0?27:Math.max(0,i-1);
 else if(k==='Home')i=0;else if(k==='End')i=27;else if(k==='Escape')i=-1;else return;e.preventDefault();felt.classList.add('fk-tast');vis(i)});
rod.querySelector('.fk-valg').addEventListener('change',function(){vis(valgt)});
felt.tabIndex=0;felt.setAttribute('role','slider');felt.setAttribute('aria-label','Vælg et år med piletasterne');felt.setAttribute('aria-valuemin',0);felt.setAttribute('aria-valuemax',27);felt.setAttribute('aria-valuenow',0);
vis(-1);
/* faergerne sejler vaek */
if('IntersectionObserver'in window&&b[0].animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 var st=rod.querySelector('.fk-stakke'),io=new IntersectionObserver(function(l){if(!l[0].isIntersecting)return;io.disconnect();
  ['.fk-s2','.fk-s3'].forEach(function(q,n){[].slice.call(st.querySelectorAll(q+' .fk-vaek')).forEach(function(e,i){
   e.animate([{opacity:1,transform:'none'},{opacity:1,transform:'none',offset:.15},{opacity:0,transform:'translateX(130%)'}],{duration:1000,delay:500+n*900+i*170,easing:'cubic-bezier(.5,0,.8,.6)',fill:'backwards'})})})
 },{threshold:.35});io.observe(st)}
})();}catch(e){}

try{(function(){ // færgerne synker, når man når til dem
 if(RO||!('IntersectionObserver'in window))return;[].forEach.call(document.querySelectorAll('.synk'),function(s){s.classList.add('oppe');new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();s.classList.remove('oppe')}},{threshold:.35}).observe(s)})})();}catch(e){}

try{(function(){
// Filmen i toppen: grøn, lukket, omvejen, CO2, pengene, fire ture, brand
var S=document.getElementById('hf'),C=document.getElementById('hfc');if(!S)return;var q=function(s){return S.querySelector(s)},al=function(s,r){return[].slice.call((r||S).querySelectorAll(s))};
var T=[0,6.5,12,18.5,25,31,36.5],SLUT=44,t=0,id,sidst,knap=C.querySelector('.spil'),seg=al('.hfp b',C),tx=al('.hft>div',C),nr=-1;
al('image[data-b]').forEach(function(i){i.setAttribute('href',document.getElementById('b_'+i.getAttribute('data-b')).src)});
var g=q('#hf_g'),v=q('#hf_v'),s=q('#hf_s'),gr=q('.gr'),L={g:g.getTotalLength(),v:v.getTotalLength(),s:s.getTotalLength()},E={g:g,v:v,s:s},mk=al('.mk').map(function(e){return[e,e.getAttribute('data-p').split(' ').map(Number)]});
var fl=al('.fl').map(function(e){return[e,e.getAttribute('transform')]}),ry=al('.ry'),fr=al('.fr'),br=al('.br'),tu=al('.ture svg',C),pen=C.querySelector('.pen'),tur=C.querySelector('.ture'),km=C.querySelector('.km'),kg=C.querySelector('.kg'),pu=q('.pust'),P=[];
for(var i=0;i<46;i++){var c=document.createElementNS('http://www.w3.org/2000/svg','image');c.setAttribute('href',document.getElementById('b_roeg').src);pu.appendChild(c);P.push(c)}
function paa(b,p){var l=L[b],a=E[b].getPointAtLength(l*p),x=E[b].getPointAtLength(Math.max(0,l*p-14)),y=E[b].getPointAtLength(Math.min(l,l*p+14));return[a.x,a.y,Math.atan2(y.y-x.y,y.x-x.x)*180/Math.PI]}
// færgens ture: [fra tid, til tid, vej, fra, til]
var F=[[0,2.9,'g',1,0],[3.3,6.3,'g',0,1],[8.4,12.6,'s',1,0],[15.2,18.4,'s',0,1],[19,21.8,'s',1,0],[22.2,25,'s',0,1],[25.6,29,'s',1,0],[29.6,33.4,'s',0,1],[34,38,'s',1,0]],B=[[12.6,15,'v',0,1],[19,21.2,'v',0,1],[21.8,24.2,'v',0,1]];
function hvor(R,t){var r=R[0];for(var i=0;i<R.length;i++)if(t>=R[i][0])r=R[i];var k=Math.max(0,Math.min(1,(t-r[0])/(r[1]-r[0])));k=.11+.78*k*k*(3-2*k);var p=paa(r[2],r[3]+(r[4]-r[3])*k);if(r[4]<r[3])p[2]+=180;p[3]=k;return p}
function ram(f){ // f: det, der skal ses. Teksten står til venstre og nederst på computeren
 var w=S.clientWidth||1,h=S.clientHeight||1,bred=innerWidth>980,x0=bred?w*.475:w*.03,x1=w*.97,y0=h*.05,y1=bred?h-C.offsetHeight-h*.03:h*.96;
 var u=Math.max((f[2]-f[0])/(x1-x0),(f[3]-f[1])/(y1-y0));return[(f[0]+f[2])/2-u*((x0+x1)/2-w/2),(f[1]+f[3])/2-u*((y0+y1)/2-h/2),u*w,u*h]}
var TAET=[1640,1110,2260,2040],HEL=[930,985,2220,2060],OE=[1690,1100,2230,1500];
function farve(a,b,p){return'rgb('+a.map(function(x,i){return Math.round(x+(b[i]-x)*p)}).join(',')+')'}
function tegn(){
 var a=mel(t,8.3,11.8),b=mel(t,35.6,38.4),c=mel(t,41,43.4),SK=innerWidth>980?HEL:[880,985,2420,2060],v1=glid(ram(TAET),ram(SK),a),u=kamera(S,b?(c?glid(ram(OE),ram(SK),c):glid(ram(SK),ram(OE),b)):v1),n=0;
 T.forEach(function(x,i){if(t>=x)n=i;seg[i].style.transform='scaleX('+Math.max(0,Math.min(1,(t-x)/((T[i+1]||SLUT)-x)))+')'});
 if(n!==nr){tx.forEach(function(e,i){e.classList.toggle('paa',i===n)});nr=n}
 var doe=mel(t,7,8.4),sv=mel(t,37.4,40);S.style.setProperty('--o',sv?farve([217,18,11],[84,22,14],sv):farve([31,168,85],[217,18,11],doe));C.parentNode.querySelector('.hfw').style.opacity=b*(1-c);
 gr.style.opacity=1-mel(t,6.9,7.5);g.style.opacity=mel(t,6.9,7.5);
 var vv=mel(t,12.6,15),ss=mel(t,15.2,18.4);v.style.strokeDashoffset=1-vv;s.style.strokeDashoffset=1-ss;v.style.opacity=vv>0?1:0;s.style.opacity=ss>0?1:0;
 var f=hvor(F,t),fs=u*(innerWidth>980?1:.72)*(1-.25*b*(1-c));q('#hf_f').setAttribute('transform','translate('+f[0]+' '+f[1]+') scale('+fs+')');billede(q('#hf_f'),f[2]);q('#hf_f').style.opacity=1-mel(t,37.4,38.4);
 var bi=hvor(B,t),bo=(t>12.4&&t<15.2)||(t>18.9&&t<24.4)?1:0;q('#hf_b').style.opacity=bo;q('#hf_b').setAttribute('transform','translate('+bi[0]+' '+bi[1]+') scale('+u*1.15+')');billede(q('#hf_b'),bi[2]);
 mk.forEach(function(m){var p=m[1],k=m[0].classList,z=u,o=1;
  if(k.contains('fnavn')){p=[f[0]-30*fs,f[1]+4*u];o=1-mel(t,6.2,6.8)}
  if(k.contains('kra'))o=mel(t,9.2,10.2)*(k.contains('prk')?1:1-mel(t,20.5,21.5)*(1-mel(t,25.4,26.4)));if(k.contains('foer'))o=mel(t,1,1.6)*(1-mel(t,6.6,7))+mel(t,11.3,12)*(1-mel(t,36,37))+mel(t,42.4,43.4);if(k.contains('nu'))o=mel(t,16,17)*(1-mel(t,19,19.8))+mel(t,42.4,43.4);if(k.contains('vej'))o=mel(t,13.6,14.4)*(1-mel(t,18.7,19.2))+mel(t,26,26.6)*(1-mel(t,36,37))+mel(t,42.4,43.4);
  if(k.contains('luk')){o=mel(t,6.7,6.95)*(1-mel(t,10.6,11.4));z=u*(1+(1-mel(t,6.7,7.05))*.9)}
  m[0].style.opacity=o;m[0].style.visibility=o<.01?'hidden':'visible';m[0].setAttribute('transform','translate('+p[0]+' '+p[1]+') scale('+z+')')});
 // røgen lægger sig langs hele omvejen, mens CO2 tælles op
 P.forEach(function(e,i){var n=P.length,x=i/n,ny=mel(t,18.9+x*4.6,20.4+x*4.6),vaek=1-mel(t,25.2,26.6);if(!ny||!vaek){e.style.opacity=0;return}var w=x<.45?paa('v',x/.45):paa('s',(x-.45)/.55),st=(17+50*x*(.72+.28*((i*7)%5)/4))*(innerWidth>980?1.2:.92)*u*(.35+.65*ny);e.style.opacity=.86*ny*vaek;e.setAttribute('width',st*1.6);e.setAttribute('height',st*1.2);e.setAttribute('x',w[0]-st*.8+Math.sin(i*2.4)*11*u);e.setAttribute('y',w[1]-st*.6-(5+((i*5)%4)*5+Math.sin(t*.9+i)*2.5)*u*ny-(1-vaek)*40*u)});
 // branden
 var ild=mel(t,36.8,39.2),so=mel(t,37.6,40);fl.forEach(function(e,i){var k=Math.max(0,Math.min(1,ild*2.2-(i%7)*.18))*(1+.55*c),d=1+.16*Math.sin(t*9+i*1.9)+.08*Math.sin(t*17+i);e[0].style.opacity=k?1:0;e[0].setAttribute('transform',e[1]+' scale('+k*(1+.05*Math.sin(t*7+i*2.3))+' '+k*d+')')});
 ry.forEach(function(e,i){var a=(t*.42+i*.37)%1;var w=34+a*70;e.style.opacity=ild*(1-a)*.8;e.setAttribute('width',w);e.setAttribute('height',w*.75);e.setAttribute('x',+e.getAttribute('data-x')+a*26-w/2);e.setAttribute('y',+e.getAttribute('data-y')-26-a*95-w*.4)});
 br.forEach(function(e){e.style.opacity=so});fr.forEach(function(e){e.style.opacity=1-so});
 tur.style.opacity=mel(t,.6,1.2)*(1-mel(t,6.2,6.5))+mel(t,31,31.5)*(1-mel(t,36.2,36.5));tu.forEach(function(e,i){var o=t<20?mel(t,.8+i*.22,1.1+i*.22):i<4?1:1-.8*mel(t,32+(8-i)*.32,32.4+(8-i)*.32);e.style.opacity=o;e.style.fill=t<20?'#2FD06F':i<4&&t>32?'#FF5A4F':'#fff'});
 pen.style.opacity=mel(t,25.4,26)*(1-mel(t,30.7,31));km.style.opacity=mel(t,12.2,12.8)*(1-mel(t,18.2,18.5));kg.style.opacity=mel(t,18.9,19.4)*(1-mel(t,24.8,25.1));kg.children[1].textContent=Math.round(103+75*mel(t,19.4,23.4));km.children[1].textContent=(5.9+(25.6-5.9)*mel(t,13,18)).toFixed(1).replace('.',',');
}
function billede(e,r){var n=((Math.round(r/15)%24)+24)%24;e.firstChild.setAttribute('viewBox',n%6+' '+(n/6|0)+' 1 1')}
function stop(){cancelAnimationFrame(id);id=0;knap.textContent=t>=SLUT?'Se den igen':'Afspil'}
function koer(){if(t>=SLUT)t=0;sidst=0;knap.textContent='Pause';cancelAnimationFrame(id);id=requestAnimationFrame(function f(n){if(sidst)t+=Math.min(.1,(n-sidst)/1000);sidst=n;if(t>SLUT)t=SLUT;tegn();if(t<SLUT)id=requestAnimationFrame(f);else stop()})}
S._tegn=function(x){stop();t=x;tegn()};S._T=T;addEventListener('resize',tegn);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){tegn()});
if(RO||!('IntersectionObserver'in window)){t=SLUT;tegn();return}
knap.hidden=false;var selv=0;knap.onclick=function(){if(id){stop();selv=1}else{selv=0;koer()}};tegn();
new IntersectionObserver(function(e){if(e[0].isIntersecting){if(!id&&!selv&&t<SLUT)koer()}else if(id)stop()},{threshold:.35}).observe(S);
})();}catch(e){}

try{(function(){ // røgen vokser ud af skorstenen, når man når ned til den
 var c=null;if(!c||RO||!('IntersectionObserver'in window))return;c.classList.add('klar5');new IntersectionObserver(function(e,o){if(e[0].isIntersecting){c.classList.add('ud5');o.disconnect()}},{threshold:.35}).observe(c);
})();}catch(e){}
try{(function(){ // tidslinjen: alt ud eller kun vendepunkterne
 var k=document.getElementById('tlalt'),d=[].slice.call(document.querySelectorAll('.tl details')),f=d.map(function(e){return e.open});if(!k)return;k.hidden=false;var ude=0;k.onclick=function(){ude=!ude;d.forEach(function(e,i){e.open=ude||f[i]});k.textContent=ude?'Vis kun vendepunkterne':'Fold det hele ud'};
})();}catch(e){}

try{(function(){ // på den rigtige side spiller klippet på stedet, når man trykker. Alle andre steder åbner YouTube på det rigtige sekund
 if(!/(^|\.)bevare?bandholm\.dk$/.test(location.hostname))return;var a=document.querySelector('.klip');a.addEventListener('click',function(e){e.preventDefault();var f=document.createElement('iframe');f.className='klipram';f.title='COWI svarer på borgermødet 2. september 2026';f.allow='autoplay; encrypted-media; fullscreen';f.src='https://www.youtube-nocookie.com/embed/a_Y0KalePbM?start=4365&end=4377&autoplay=1&rel=0';a.replaceWith(f);f.focus()})})();}catch(e){}
