(function(){
var d=document,q=function(s){return d.querySelector(s)},A=function(s,k){return [].slice.call((k||d).querySelectorAll(s))};
// menu na telefonie: zamyka się przyciskiem, tapnięciem poza, Esc, linkiem i przewinięciem
var ham=q('.ham'),menu=q('.menu'),y0=0;
function otw(){return menu.classList.contains('otw')}
function m(o){menu.classList.toggle('otw',o);ham.setAttribute('aria-expanded',o);ham.querySelector('.sr').textContent=o?ham.dataset.z:ham.dataset.o}
ham.addEventListener('click',function(){y0=scrollY;m(!otw())});
d.addEventListener('click',function(e){if(!otw()||e.target.closest('.ham'))return;var w=e.target.closest('.menu');if(!w)e.preventDefault();if(!w||e.target.closest('.menu a'))m(false)},true);
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&otw()){m(false);ham.focus()}});
addEventListener('scroll',function(){if(otw()&&Math.abs(scrollY-y0)>40)m(false)},{passive:true});
// formularz pokazowy: sprawdza pola, niczego nie wysyła
var f=q('#termin'),w=q('#wynik'),dz=new Date();dz.setMinutes(dz.getMinutes()-dz.getTimezoneOffset());f.data.min=dz.toISOString().slice(0,10);
function spr(p){var v=p.value.trim(),ok=p.name==='data'?v&&v>=p.min:p.name==='osoby'?/^\d+$/.test(v)&&+v>0:p.name==='kontakt'?/^\S+@\S+\.\S+$/.test(v)||v.replace(/\D/g,'').length>=9:true;
p.setAttribute('aria-invalid',!ok);d.getElementById('b-'+p.name).textContent=ok?'':p.dataset.zle;return ok}
var pola=[f.data,f.osoby,f.kontakt];
pola.forEach(function(p){p.addEventListener('input',function(){w.textContent='';if(p.getAttribute('aria-invalid')==='true')spr(p)})});
f.addEventListener('submit',function(e){e.preventDefault();var z=pola.filter(function(p){return !spr(p)});w.textContent=z.length?'':f.dataset.ok;if(z.length)z[0].focus();else w.scrollIntoView({block:'nearest'})});
// zgoda i mapa: Google dopiero po kliknięciu albo po akceptacji
var ck=q('.ck'),mapa=q('.mapa'),kl='lasstocki-zgoda';
function daj(){try{return localStorage.getItem(kl)}catch(e){return null}}
function mapuj(){if(mapa.querySelector('iframe'))return;var i=d.createElement('iframe');i.title=mapa.dataset.t;i.src=mapa.dataset.src;i.referrerPolicy='no-referrer-when-downgrade';mapa.textContent='';mapa.appendChild(i)}
function patrz(){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();mapuj()}},{rootMargin:'200px'}).observe(mapa)}
A('.ck button').forEach(function(b){b.addEventListener('click',function(){try{localStorage.setItem(kl,b.value)}catch(e){}ck.hidden=true;if(b.value==='tak')patrz()})});
if(daj()==='tak')patrz();
q('#ust').addEventListener('click',function(){ck.hidden=false;ck.querySelector('button').focus()});
q('#pokaz').addEventListener('click',mapuj);
// powiększanie zdjęć i butelek
var L=q('.lupa'),im=L.querySelector('img'),op=L.querySelector('p'),gr=[],n=0;
function pok(i){n=(i+gr.length)%gr.length;var a=gr[n],b=a.classList.contains('pan');L.classList.toggle('bw',b);L.style.setProperty('--k',b?getComputedStyle(a).getPropertyValue('--k'):'');im.src=a.dataset.duze||a.getAttribute('href');im.alt=op.textContent=a.dataset.podpis}
A('.zdj,.pan').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var u=a.closest('ul');gr=u?A('.zdj,.pan',u):[a];
A('.l-p,.l-n',L).forEach(function(b){b.hidden=gr.length<2;b.style.display=gr.length<2?'none':''});pok(gr.indexOf(a));L.showModal()})});
q('.l-x').onclick=function(){L.close()};q('.l-p').onclick=function(){pok(n-1)};q('.l-n').onclick=function(){pok(n+1)};
var sx=null,ruch=false;L.addEventListener('pointerdown',function(e){sx=e.clientX;ruch=false});
L.addEventListener('pointerup',function(e){if(sx===null)return;var r=e.clientX-sx;sx=null;if(Math.abs(r)>45&&gr.length>1){ruch=true;pok(n+(r<0?1:-1))}});
L.addEventListener('click',function(e){if(!ruch&&!e.target.closest('button,img'))L.close();ruch=false});im.draggable=false;
L.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')pok(n-1);if(e.key==='ArrowRight')pok(n+1)});
})();
