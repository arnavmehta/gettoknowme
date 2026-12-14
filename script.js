function count(el){const to=+el.dataset.to,d=+el.dataset.d||0,s=el.dataset.s||'',t0=performance.now();
(function f(t){const k=Math.min((t-t0)/1500,1);el.textContent=(to*(1-Math.pow(1-k,3))).toFixed(d)+s;if(k<1)requestAnimationFrame(f)})(t0)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){count(e.target);io.unobserve(e.target)}}),{threshold:.4});
document.querySelectorAll('[data-to]').forEach(el=>io.observe(el));
document.querySelectorAll('.yr').forEach(e=>e.textContent=new Date().getFullYear());
const f=document.getElementById('form');
if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
location.href='mailto:arnavmehta804@gmail.com?subject='+encodeURIComponent('Message from '+d.get('name'))+'&body='+encodeURIComponent(d.get('msg')+'\n\nReply to: '+d.get('email'))};

const sel='.cr,.bd2>*,.lc,.nx>*,.it,.tc,.spi,.facts,.bt,.pt,.mq,.dcard,.tile,.acard,h2,.lead,.row,.ed,.cols>div,.proj>div,.rows a,.stats>div,.two>*,.card,.tag,.cta';
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');setTimeout(()=>t.style.transitionDelay='0ms',1400);rv.unobserve(t)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll(sel).forEach(el=>{if(el.closest('.hero')&&!el.matches('.tag,.cta'))return;el.classList.add('rv');el.style.transitionDelay=(Math.min([...el.parentNode.children].indexOf(el),5)*110+(el.closest('.hero')?900:0))+'ms';rv.observe(el)});
const bar=document.createElement('div');bar.className='bar';document.body.append(bar);
addEventListener('scroll',()=>{bar.style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'},{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"]');if(!a||e.metaKey||e.ctrlKey||a.target)return;e.preventDefault();document.body.classList.add('out');setTimeout(()=>location.href=a.href,350)});
addEventListener('pageshow',()=>document.body.classList.remove('out'));

document.querySelectorAll('.bt').forEach(t=>t.addEventListener('pointermove',e=>{const r=t.getBoundingClientRect();t.style.setProperty('--mx',(e.clientX-r.left)+'px');t.style.setProperty('--my',(e.clientY-r.top)+'px')}));

const sks=document.querySelectorAll('.sk'),pis=document.querySelectorAll('.pi'),pn=document.querySelector('.pn');
if(pn){const cols=[['#B9BCE8','#000'],['#E9D5CF','#000'],['#E9E0D2','#000'],['#073B3A','#fff'],['#062D30','#fff']];let cur=0,timer;
const stop=()=>clearInterval(timer);
function pick(i){cur=i;sks.forEach((b,k)=>b.classList.toggle('on',k===i));pis.forEach((p,k)=>p.classList.toggle('on',k===i));pn.style.background=cols[i%5][0];pn.style.color=cols[i%5][1]}
sks.forEach((b,i)=>['mouseenter','focus','click'].forEach(ev=>b.addEventListener(ev,()=>{stop();pick(i)})));
pick(0);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(()=>pick((cur+1)%sks.length),2600)}

const st=document.querySelector('.stage');
if(st){const cols=[['#B9BCE8','#000'],['#E9D5CF','#000'],['#E9E0D2','#000'],['#ffffff','#000'],['#073B3A','#fff']];
const bs=[...st.querySelectorAll('.bb')].map((el,i)=>({el,i,x:0,y:0,vx:0,vy:0,r:0,drag:false}));
let W=0,H=0,vis=true,mouse=null;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const draw=()=>bs.forEach(b=>b.el.style.transform=`translate(${(b.x-b.r).toFixed(1)}px,${(b.y-b.r).toFixed(1)}px)`);
function size(){W=st.clientWidth;H=st.clientHeight;const s=Math.max(.85,Math.min(1,W/950));
bs.forEach(b=>{const d=(138+(b.i*37%46))*s;b.r=d/2;const e=b.el.style;e.width=e.height=d+'px';e.fontSize=(d*.092).toFixed(1)+'px';e.background=cols[b.i%5][0];e.color=cols[b.i%5][1];b.x=Math.min(W-b.r,Math.max(b.r,b.x));b.y=Math.min(H-b.r,Math.max(b.r,b.y))})}
function place(){bs.forEach((b,k)=>{for(let t=0;t<300;t++){b.x=b.r+Math.random()*(W-2*b.r);b.y=b.r+Math.random()*(H-2*b.r);if(!bs.slice(0,k).some(o=>Math.hypot(o.x-b.x,o.y-b.y)<o.r+b.r+6))break}
const a=Math.random()*6.283;b.vx=Math.cos(a)*.8;b.vy=Math.sin(a)*.8})}
function step(){for(const b of bs){if(b.drag)continue;
const sp=Math.hypot(b.vx,b.vy);if(sp>.8){b.vx*=.985;b.vy*=.985}else if(sp<.35){b.vx+=(Math.random()-.5)*.12;b.vy+=(Math.random()-.5)*.12}
b.x+=b.vx;b.y+=b.vy;
if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)}if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx)}
if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy)}if(b.y>H-b.r){b.y=H-b.r;b.vy=-Math.abs(b.vy)}
if(mouse){const dx=b.x-mouse.x,dy=b.y-mouse.y,d=Math.hypot(dx,dy),m=b.r+90;if(d<m&&d>1){const f=(m-d)/m*.6;b.vx+=dx/d*f;b.vy+=dy/d*f}}}
for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const a=bs[i],c=bs[j],dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy),m=a.r+c.r;
if(d<m&&d>0){const nx=dx/d,ny=dy/d,o=(m-d)/2;
if(!a.drag){a.x-=nx*o;a.y-=ny*o}if(!c.drag){c.x+=nx*o;c.y+=ny*o}
const rv=(c.vx-a.vx)*nx+(c.vy-a.vy)*ny;if(rv<0){if(!a.drag){a.vx+=rv*nx;a.vy+=rv*ny}if(!c.drag){c.vx-=rv*nx;c.vy-=rv*ny}}}}
draw()}
size();place();draw();addEventListener('resize',()=>{size();draw()});
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(st);
st.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){const r=st.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top}}});
st.addEventListener('pointerleave',()=>mouse=null);
bs.forEach(b=>{const el=b.el;
el.addEventListener('pointerdown',e=>{b.drag=true;el.classList.add('drag');el.setPointerCapture(e.pointerId);const r=st.getBoundingClientRect();b.ox=e.clientX-r.left-b.x;b.oy=e.clientY-r.top-b.y;b.vx=b.vy=b.mx=b.my=0});
el.addEventListener('pointermove',e=>{if(!b.drag)return;const r=st.getBoundingClientRect(),nx=Math.min(W-b.r,Math.max(b.r,e.clientX-r.left-b.ox)),ny=Math.min(H-b.r,Math.max(b.r,e.clientY-r.top-b.oy));b.mx=nx-b.x;b.my=ny-b.y;b.x=nx;b.y=ny;draw()});
const up=()=>{if(!b.drag)return;b.drag=false;el.classList.remove('drag');const k=Math.min(1,18/(Math.hypot(b.mx,b.my)||1))*.8;b.vx=b.mx*k;b.vy=b.my*k};
el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)});
(function loop(){if(vis&&!calm)step();requestAnimationFrame(loop)})()}
const clock=document.getElementById('clock');
if(clock){const tick=()=>clock.textContent='It is '+new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit',hour12:true})+' in Pune';tick();setInterval(tick,30000)}
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const v=b.dataset.copy;
try{await navigator.clipboard.writeText(v)}catch(e){const t=document.createElement('textarea');t.value=v;document.body.append(t);t.select();document.execCommand('copy');t.remove()}
const o=b.textContent;b.textContent='Copied';setTimeout(()=>b.textContent=o,1600)}));
const orb=document.querySelector('.orb'),ow=document.querySelector('.orbw');
if(orb&&ow){ow.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=orb.getBoundingClientRect();orb.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.18}px)`});ow.addEventListener('pointerleave',()=>orb.style.transform='')}

