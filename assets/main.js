(function(){var m=document.querySelector('.menu'),u=document.querySelector('.ml');
if(m)m.addEventListener('click',function(){var o=u.classList.toggle('open');m.setAttribute('aria-expanded',o)});
document.querySelectorAll('.caret').forEach(function(c){c.addEventListener('click',function(){var li=c.parentNode,o=li.classList.toggle('open');c.setAttribute('aria-expanded',o)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('li.open').forEach(function(l){l.classList.remove('open')})});
var sl=document.querySelectorAll('.slide'),dt=document.querySelectorAll('.dots button'),i=0,t;
function go(n){i=(n+sl.length)%sl.length;sl.forEach(function(s,k){s.classList.toggle('on',k===i)});dt.forEach(function(d,k){d.classList.toggle('on',k===i)})}
function auto(){clearInterval(t);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)t=setInterval(function(){go(i+1)},6500)}
if(sl.length){dt.forEach(function(d,k){d.addEventListener('click',function(){go(k);auto()})});
var p=document.querySelector('.pv'),n=document.querySelector('.nx');if(p)p.onclick=function(){go(i-1);auto()};if(n)n.onclick=function(){go(i+1);auto()};
var sc=document.querySelector('.slider');sc.addEventListener('mouseenter',function(){clearInterval(t)});sc.addEventListener('mouseleave',auto);auto()}
var fb=document.querySelectorAll('.filters button'),cs=document.querySelectorAll('.card[data-tag]');
fb.forEach(function(b){b.addEventListener('click',function(){fb.forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');
cs.forEach(function(c){c.hidden=!(b.dataset.f==='all'||c.dataset.tag.split(' ').indexOf(b.dataset.f)>-1)})})});
var f=document.getElementById('cf');if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f),
s=encodeURIComponent('Enquiry from '+d.get('name')+' ('+d.get('topic')+')'),
b=encodeURIComponent(d.get('message')+'\n\n'+d.get('name')+'\n'+d.get('company')+'\n'+d.get('email'));
location.href='mailto:info@secutechglobal.co.ke?subject='+s+'&body='+b});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.bt,.tile,.pc,.card,.tl li,.why div,.ln,.nums div,.ib,.stats .in,.pt,.vm div,.fcards div,.sy').forEach(function(el){el.classList.add('rv');io.observe(el)})}})();
(function(){var w=document.getElementById('wa');if(!w)return;var fab=document.getElementById('wafab'),p=document.getElementById('wap'),h=document.getElementById('wahi'),d=fab.querySelector('.dot');
function open(o){p.hidden=!o;fab.setAttribute('aria-expanded',o);h.hidden=true;if(o&&d)d.hidden=true}
fab.addEventListener('click',function(){open(p.hidden)});
w.querySelectorAll('[data-x]').forEach(function(b){b.addEventListener('click',function(){open(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')open(false)});
setTimeout(function(){if(p.hidden&&!sessionStorage.getItem('wahi')){h.hidden=false;try{sessionStorage.setItem('wahi','1')}catch(e){}}},2500)})();
(function(){
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
var sp=document.createElement('div');sp.id='sp';document.body.appendChild(sp);
var hd=document.querySelector('header');
function sc(){var h=document.documentElement;sp.style.transform='scaleX('+(scrollY/((h.scrollHeight-innerHeight)||1))+')';if(hd)hd.classList.toggle('sc',scrollY>20)}
addEventListener('scroll',sc,{passive:true});sc();
if(rm)return;
var host=document.querySelector('.slider')||document.querySelector('.ph');
if(host){var s=document.createElement('div');s.className='stage3d';s.setAttribute('aria-hidden','true');
s.innerHTML='<div class="stack3d"><div class="pl" style="--i:0"><b>Control</b></div><div class="pl" style="--i:1"><b>Power</b></div><div class="pl" style="--i:2"><b>Network</b></div><div class="pl" style="--i:3"><b>Buildings</b></div></div>';
host.appendChild(s);var st=s.firstChild;
if(fine)addEventListener('pointermove',function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;st.style.setProperty('--rx',(58-y*16)+'deg');st.style.setProperty('--rz',(-38+x*24)+'deg')})}
if('IntersectionObserver' in window){var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,t0=null;
function f(t){t0=t0||t;var k=Math.min(1,(t-t0)/1500),v=Math.round(el._t*(1-Math.pow(1-k,3)));el.textContent=v+el._s;if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)})},{threshold:.6});
document.querySelectorAll('.stats b,.nums b').forEach(function(el){var m=el.textContent.trim().match(/^(\d+)(\D*)$/);if(!m||+m[1]>1900)return;el._t=+m[1];el._s=m[2];el.textContent='0'+m[2];co.observe(el)})}
if(fine)document.querySelectorAll('.bt,.ln,.tile,.pc,.card,.why div,.fcards div,.info div,.vm .b,.nums div,.sy,.stats .in,.pt').forEach(function(c){
c.addEventListener('pointerenter',function(){c.classList.add('tt')});
c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,k=r.width>700?2.5:8;
c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');
c.style.transform='perspective(900px) rotateY('+(x-.5)*k+'deg) rotateX('+(.5-y)*k+'deg) translateY(-4px)'});
c.addEventListener('pointerleave',function(){c.classList.remove('tt');c.style.transform=''})});
})();
(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
document.querySelectorAll('.sec .ic').forEach(function(e,i){e.style.setProperty('--d',(-(i%6)*.75)+'s')});
if(/solutions/.test(location.pathname)){var s=document.querySelector('.stage3d');if(s){s.classList.add('cube');
s.innerHTML='<div class="cube3d"><i>Smart<br>Buildings</i><i>Technology<br>Infrastructure</i><i>Enterprise<br>Solutions</i><i>Transmission<br>&amp; Distribution</i><i>One<br>System</i><i>SCADA<br>&amp; Control</i></div>'}}
})();
