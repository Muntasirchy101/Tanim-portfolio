{
/* Smooth scrolling and scroll-linked motion. Off for people who ask their device for less motion. */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement,cl=v=>Math.max(0,Math.min(1,v)),ez=v=>1-(1-v)**3;
const max=()=>root.scrollHeight-innerHeight;let goal=scrollY,pos=scrollY,run=false,tw=null,lt=0;
const step=n=>{const d=Math.min(.05,(n-lt)/1000);lt=n;
if(tw){const k=cl((n-tw.t)/tw.d),e=k<.5?4*k*k*k:1-(2-2*k)**3/2;pos=tw.a+(tw.b-tw.a)*e;goal=pos;if(k>=1)tw=null}else pos+=(goal-pos)*(1-Math.exp(-d*7.5));
if(!tw&&Math.abs(goal-pos)<.4){pos=goal;run=false}scrollTo(0,pos);if(run)requestAnimationFrame(step)};
const kick=()=>{if(!run){run=true;lt=performance.now();requestAnimationFrame(step)}};
window.gliding=()=>run;
window.glide=el=>{if(el.id!=='top')el=el.closest('.pin')||el;glideTo(el.id==='top'?0:el.getBoundingClientRect().top+scrollY-71)};
window.glideTo=b=>{b=Math.max(0,Math.min(max(),b));if(calm)return scrollTo(0,b);pos=scrollY;tw={a:pos,b,t:performance.now(),d:Math.min(1500,650+Math.abs(b-pos)*.16)};kick()};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;const t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;e.preventDefault();glide(t);t.tabIndex=-1;t.focus({preventScroll:true})});
/* EDIT HERE: the page's colour journey, from white through ash to black. section, colour it starts with */
const WAY=[['#top','#ffffff'],['#say','#ffffff'],['#services','#eef1f7'],['#list','#e6ecf7'],['#work','#aeb8d0'],['#documents','#a2acc4'],['#process','#959fb8'],['#about','#3c4463'],['#social','#272d48'],['#brief','#151930'],['.fin','#090b14']].map(([q,c])=>{const e=document.querySelector(q),n=parseInt(c.slice(1),16);return{e,c:[n>>16,n>>8&255,n&255]}});
const lum=c=>{const f=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4;return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};let inkd=null;window.GROUND=[255,255,255];
const tint=()=>{const m=innerHeight*.6;let i=0,b;for(let k=0;k<WAY.length;k++){const q=(WAY[k].e.closest('.pin')||WAY[k].e).getBoundingClientRect();if(q.top<=m){i=k;b=q}}if(!b)return;const A=WAY[i],B=WAY[i+1]||A,t=cl((m-b.top)/b.height),flip=Math.abs(lum(A.c)-lum(B.c))>.22,e=flip?cl((t-.8)/.2):t;let c=A.c.map((v,k)=>v+(B.c[k]-v)*e);
if(A.e.id==='list'&&window.TOURC&&b.top<=80){const n=parseInt(TOURC.slice(1),16);c=[n>>16,n>>8&255,n&255]}
window.GROUND=c;const g=`rgb(${c.map(Math.round).join()})`,dark=lum(c)<.2,hot=c[0]>230&&c[1]<120,k=g+hot;if(k===inkd)return;inkd=k;const y=root.style;y.setProperty('--gr',g);y.setProperty('--ink',dark?'#ffffff':'#10194a');y.setProperty('--inv',dark?'#10194a':'#ffffff');y.setProperty('--cta',hot?'#10194a':'#ff4f2b');y.setProperty('--ctx',hot?'#ffffff':'#10194a')};
addEventListener('scroll',tint,{passive:true});addEventListener('resize',tint);window.tint=tint;tint();
if(!calm){root.classList.add('mv');
addEventListener('wheel',e=>{if(e.ctrlKey||e.defaultPrevented||document.getElementById('menu').open||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
const t=e.target.closest('textarea,select');if(t&&t.scrollHeight>t.clientHeight+2)return;e.preventDefault();tw=null;if(!run)goal=pos=scrollY;goal=Math.max(0,Math.min(max(),goal+e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1)));kick()},{passive:false});
/* a key, the scrollbar or a finger takes over at once */
const stop=()=>{tw=null;run=false;goal=pos=scrollY};addEventListener('keydown',e=>{if(/^(Arrow|Page|Home|End| )/.test(e.key))stop()});addEventListener('touchstart',stop,{passive:true});addEventListener('pointerdown',e=>{if(e.clientX>=root.clientWidth)stop()});
const heads=[...document.querySelectorAll('main h2,.fin h2')].map(h=>{h.innerHTML=h.textContent.split(' ').map(w=>`<span class="w"><span>${w}</span></span>`).join(' ');return[h,[...h.querySelectorAll('.w>span')]]});
/* each block flies in from its own direction: x and y in parts of the screen, turn in degrees */
const DIR=[[-.75,.1,-9],[.75,.12,9],[-.6,.32,12],[.6,-.18,-12],[0,.5,6],[.8,.3,-7]],rise=[];
const add=(q,f)=>document.querySelectorAll(q).forEach((e,i,a)=>{const d=f(i,a.length);e.classList.add('fly');rise.push({e,d,lag:d[3]||0})});
add('.top2>div',()=>[.7,.1,6]);add('.goals button',i=>[i%2?.8:-.8,(i%3-1)*.12,i%2?10:-10,i*.05]);add('.hd p',()=>[-.6,.05,-4,.1]);add('.hd .arr',()=>[.5,0,14,.1]);
add('.ind>svg',()=>[-.35,.16,-5]);add('.ind>div',()=>[.35,.16,5]);add('.cap',()=>[0,.22,0]);
add('.steps li',i=>[...[[-.8,.1,-12],[-.35,.5,10],[.1,-.35,-8],[-.1,.5,8],[.35,-.3,-10],[.8,.15,12]][i%6],i*.04]);
add('.abt figure',()=>[-.8,.12,-10]);add('.abt .tx>p,.abt .tx>h3',i=>[.75,i%2?.14:-.06,i%2?6:-5,i*.03]);add('.facts>div>h3',i=>[[-.7,0,.7][i],.1,[-6,4,6][i]]);add('.facts li',i=>[i<4?-.8:i<8?(i%2?-.5:.5):.8,i>3&&i<8?.3:.05,i%2?8:-8,(i%4)*.05]);
add('.br>div:nth-of-type(1)',()=>[-.7,.1,-6]);add('.br>div:nth-of-type(2)',()=>[.7,.1,6]);add('.now',()=>[0,.18,0]);
const place=()=>{for(const o of rise){let y=0,n=o.e;const sec=o.sec=o.e.closest('section');if(n instanceof SVGElement)n=n.parentNode;while(n&&n!==sec){y+=n.offsetTop;n=n.offsetParent}o.y=y}};
const $=i=>document.getElementById(i),pic=$('pic'),who=document.querySelector('.who'),act=document.querySelector('.act'),fan=$('fan'),shelf=$('shelf'),fin=document.querySelector('.fin'),fi=fin.querySelector('img'),fig=document.querySelector('.abt figure img');fig.parentNode.style.cssText='overflow:hidden;border-radius:24px';
/* industries and documents travel sideways while the page scrolls down (mouse screens) */
const pins=[['work','rail'],['documents','shelf']].map(([a,b])=>{const sec=$(a),w=document.createElement('div');w.className='pin';sec.before(w);w.append(sec);return{sec,w,el:$(b),d:0}});
const measure=()=>{for(const p of pins){const on=true,nr=innerWidth<=820;p.nr=nr;p.el.style.cssText='scroll-snap-type:none;overflow-x:hidden;touch-action:pan-y';p.d=on?p.el.scrollWidth-p.el.clientWidth:0;p.h=p.sec.offsetHeight;p.top=Math.min(0,innerHeight-p.h);p.sec.style.position=on?'sticky':'';p.sec.style.top=on?p.top+'px':'';p.k=p.el.id==='shelf'?(nr?.85:1.1):(nr?1.05:.85);p.st=p.el.id==='shelf'?240:p.el.firstElementChild.offsetWidth+parseFloat(getComputedStyle(p.el).columnGap||20);p.w.style.height=on?p.h+p.d*p.k+'px':'';p.el._go=on?x=>glideTo(p.w.getBoundingClientRect().top+scrollY-p.top+Math.max(0,Math.min(p.d,x))*p.k):null}};
measure();place();const mo=new ResizeObserver(()=>{measure();place();ask()});mo.observe(root);document.fonts.ready.then(()=>{measure();place();ask()});
/* a sideways swipe moves the same track; when things stop, the nearest card settles in the middle */
let down=false,nap=0;const settle=()=>{clearTimeout(nap);nap=setTimeout(()=>{if(down)return;if(gliding())return settle();for(const p of pins){if(!p.nr)continue;const x=(p.top-p.w.getBoundingClientRect().top)/p.k;if(x<=2||x>=p.d-2)continue;const t=Math.min(p.d,Math.round(x/p.st)*p.st);if(Math.abs(t-x)>3)p.el._go(t)}},170)};
addEventListener('scroll',settle,{passive:true});addEventListener('touchstart',()=>{down=true},{passive:true});for(const n of['touchend','touchcancel'])addEventListener(n,()=>{down=false;settle()},{passive:true});
for(const p of pins){let g=null;p.el.addEventListener('touchstart',e=>{const t=e.touches[0];g={x:t.clientX,y:t.clientY,s:p.el.scrollLeft,on:0,t:performance.now()}},{passive:true});
p.el.addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;if(!g.on&&Math.hypot(dx,dy)>8)g.on=Math.abs(dx)>Math.abs(dy)?1:-1;if(g.on===1){g.dx=dx;const x=Math.max(0,Math.min(p.d,g.s-dx*1.15));scrollTo(0,p.w.getBoundingClientRect().top+scrollY-p.top+x*p.k)}},{passive:true});
p.el.addEventListener('touchend',()=>{if(g&&g.on===1){const q=performance.now()-g.t<320&&Math.abs(g.dx)>28,a=Math.round(g.s/p.st),b=q?a-Math.sign(g.dx):Math.round(p.el.scrollLeft/p.st);p.el._go(b*p.st)}g=null},{passive:true})}
const said=document.querySelector('#say p'),swd=[...said.children],fl=fin.querySelector('.l1'),f2=fin.querySelector('.l2');let due=false;const draw=()=>{due=false;const V=innerHeight,y=scrollY;for(const p of pins)if(p.d)p.el.scrollLeft=cl((p.top-p.w.getBoundingClientRect().top)/(p.d*p.k))*p.d;
if(y<V*1.4){const wide=innerWidth>1000;pic.style.transform=`translateY(${y*(wide?.32:.18)}px)`;if(wide){who.style.transform=act.style.transform=`translateY(${-y*.16}px)`}else who.style.transform=act.style.transform=''}
const reads=[],end0=max()-y<4,X=innerWidth;for(const[h,w]of heads){const b=h.getBoundingClientRect();if(b.bottom>-99&&b.top<V+99)reads.push([0,w,(V*.96-b.top)/(V*.34)]);else if(b.bottom<=-99)reads.push([0,w,9])}
const tops=new Map();for(const o of rise){let t=tops.get(o.sec);if(t===undefined){t=o.sec.getBoundingClientRect().top;tops.set(o.sec,t)}reads.push([1,o,cl(end0?1:(V*.98-(t+o.y))/(V*.44)-o.lag)/(1-o.lag)])}
const f=fan.getBoundingClientRect(),q=fin.getBoundingClientRect(),g=fig.parentNode.getBoundingClientRect(),end=max()-y<4;
for(const[k,o,p]of reads){if(k){const v=ez(cl(p)),e=o.e,u=1-v,d=o.d;if(o.v===v)continue;o.v=v;e.style.transform=v===1?'':`translate3d(${(u*d[0]*X).toFixed(1)}px,${(u*d[1]*V).toFixed(1)}px,0) rotate(${(u*d[2]).toFixed(2)}deg)`;e.style.opacity=v===1?'':Math.min(1,.05+v*1.3).toFixed(3);e.style.setProperty('--p',v.toFixed(3))}
else o.forEach((s,i)=>{const v=ez(cl(end?1:p*1.5-i*.1)),u=1-v;s.style.transform=v===1?'':`translate3d(${(u*X*(i%2?.55:-.55)).toFixed(1)}px,${(u*(i%3-1)*90).toFixed(1)}px,0) rotate(${(u*(i%2?14:-14)).toFixed(1)}deg)`;s.style.opacity=v===1?'':v.toFixed(3)})}
{const b=said.getBoundingClientRect();if(b.bottom>-50&&b.top<V+50){const n=swd.length,q=(V*.95-b.top)/(b.height+V*.12);swd.forEach((w,i)=>{const v=ez(cl((q-i/n*.8)*5)),u=1-v;w.style.transform=v===1?'':`translate3d(${(u*X*(i%2?.5:-.5)).toFixed(1)}px,${(u*(i%3-1)*60).toFixed(1)}px,0) rotate(${(u*(i%2?10:-10)).toFixed(1)}deg)`})}}
fanOpen(ez(cl((V*.98-f.top)/(V*.6))));const fp=cl((V-q.top)/Math.min(V,q.height));fi.style.translate=`0 ${((1-ez(fp))*150).toFixed(1)}px`;{const u=end||X<=820?0:1-ez(cl(fp*1.15-.1));fl.style.transform=u?`translateX(${(-u*X*.6).toFixed(1)}px) rotate(${(-u*10).toFixed(1)}deg)`:'';f2.style.transform=u?`translateX(${(u*X*.6).toFixed(1)}px) rotate(${(u*10).toFixed(1)}deg)`:''}
fig.style.transform=`scale(1.16) translateY(${((cl((V-g.top)/(V+g.height))-.5)*-11).toFixed(2)}%)`};
const ask=()=>{if(!due){due=true;requestAnimationFrame(draw)}};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);document.addEventListener('toggle',ask,true);draw()}
}
