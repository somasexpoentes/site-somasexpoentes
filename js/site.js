document.getElementById('y').textContent=new Date().getFullYear();
(function(){var l=document.querySelector('.lightbox'),im=l.querySelector('img'),ct=l.querySelector('.lb-count'),set=[],n=0;
function show(k){n=(k+set.length)%set.length;im.src=set[n].getAttribute('data-full')||set[n].src;im.alt=set[n].alt;ct.textContent=(set.length>1?(n+1)+' / '+set.length+' · ':'')+set[n].alt;l.querySelectorAll('.lb-btn').forEach(function(b){b.style.display=set.length>1?'':'none'});}
function open(g,k){set=[].slice.call(g.querySelectorAll('img'));show(k);l.classList.add('open');}
function close(){l.classList.remove('open');}
document.querySelectorAll('.gallery').forEach(function(g){g.querySelectorAll('img').forEach(function(i,k){i.addEventListener('click',function(){open(g,k)})});var b=g.querySelector('.gmore');if(b)b.addEventListener('click',function(){open(g,0)});});
l.querySelector('.lb-prev').addEventListener('click',function(e){e.stopPropagation();show(n-1)});
l.querySelector('.lb-next').addEventListener('click',function(e){e.stopPropagation();show(n+1)});
im.addEventListener('click',function(e){e.stopPropagation();if(set.length>1)show(n+1)});
l.addEventListener('click',close);
document.addEventListener('keydown',function(e){if(!l.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1);});
var x0=null;l.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});l.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40){show(d<0?n+1:n-1)}x0=null},{passive:true});
})();
(function(){document.querySelectorAll('.ba').forEach(function(b){var P=JSON.parse(b.getAttribute('data-pairs')),box=b.querySelector('.ba-box'),r=box.querySelector('input'),bf=box.querySelector('.ba-before'),af=box.querySelector('.ba-after'),t=b.querySelectorAll('.ba-tabs button');
function upd(){box.style.setProperty('--p',r.value+'%')}r.addEventListener('input',upd);
t.forEach(function(x,k){x.addEventListener('click',function(){t.forEach(function(y){y.classList.remove('on');y.setAttribute('aria-selected','false')});x.classList.add('on');x.setAttribute('aria-selected','true');var base=bf.src.slice(0,bf.src.lastIndexOf('img/'));bf.src=base+P[k][0];af.src=base+P[k][1];r.value=50;upd();})});
P.forEach(function(q){q.forEach(function(u){var i=new Image();i.src=bf.src.slice(0,bf.src.lastIndexOf('img/'))+u})});});})();
(function(){var f=document.querySelector('.qform form');if(!f)return;var e=document.getElementById('qerr');
if(/[?&]enviado=1/.test(location.search)){document.getElementById('qok').hidden=false;}
f.addEventListener('submit',function(ev){var t=0;f.querySelectorAll('input[type=file]').forEach(function(i){[].forEach.call(i.files,function(x){t+=x.size})});if(t>10*1024*1024){ev.preventDefault();e.hidden=false;e.scrollIntoView({block:'center'});}else{e.hidden=true;}});
})();
(function(){var CF_TOKEN='';/* Cloudflare Web Analytics: sem cookies */
if(CF_TOKEN){var c=document.createElement('script');c.defer=true;c.src='https://static.cloudflareinsights.com/beacon.min.js';c.setAttribute('data-cf-beacon',JSON.stringify({token:CF_TOKEN}));document.body.appendChild(c);}})();
(function(){var d=new Date(),m=d.getMonth(),day=d.getDate();
if(!((m===11&&day>=1)||(m===0&&day<=6)))return; /* fora da época: site normal */
var h=document.documentElement;h.classList.add('natal');var en=(h.lang||'').indexOf('en')===0;
var bar=document.createElement('div');bar.className='xmas-bar';bar.setAttribute('role','note');
bar.innerHTML='<span class="st" aria-hidden="true">✦</span>'+(en?'<b>Season\'s Greetings!</b> Somas &amp; Expoentes wishes you a Merry Christmas and a Happy New Year.':'<b>Boas Festas!</b> A Somas &amp; Expoentes deseja-lhe um Feliz Natal e um Próspero Ano Novo.')+'<span class="st" aria-hidden="true">✦</span>';
document.body.insertBefore(bar,document.body.firstChild);
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
document.querySelectorAll('.hero,.band').forEach(function(el){var c=document.createElement('canvas');c.className='snow';c.setAttribute('aria-hidden','true');el.insertBefore(c,el.firstChild);
var x=c.getContext('2d'),W,Hh,f=[],N=el.classList.contains('hero')?70:35;
function rs(){W=c.width=el.offsetWidth;Hh=c.height=el.offsetHeight}rs();addEventListener('resize',rs);
for(var i=0;i<N;i++)f.push({x:Math.random()*W,y:Math.random()*Hh,r:Math.random()*2.2+.8,v:Math.random()*.6+.3,w:Math.random()*Math.PI*2});
(function t(){x.clearRect(0,0,W,Hh);x.fillStyle='rgba(255,255,255,.8)';f.forEach(function(p){p.y+=p.v;p.w+=.01;p.x+=Math.sin(p.w)*.3;if(p.y>Hh+5){p.y=-5;p.x=Math.random()*W}x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()});requestAnimationFrame(t)})();});
})();
