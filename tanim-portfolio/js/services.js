{
/* Services: each one fills the screen. Picture and words arrive from opposite sides as you scroll; Three.js draws the silk, the portrait and its orbit. */
const root=document.documentElement;if(root.classList.contains('mv')){
const tour=document.getElementById('list'),stg=tour.firstElementChild,cv=stg.querySelector('canvas'),pans=[...stg.querySelectorAll('.pan')],seg=[...stg.querySelectorAll('.seg button')],N=pans.length,D=window.TOUR;
const cl=v=>Math.max(0,Math.min(1,v)),sm=v=>v*v*(3-2*v),out=v=>1-(1-v)**3;
const parts=pans.map(p=>({w:[...p.querySelectorAll('h3 span')],d:p.querySelector('.tx>p'),tx:p.querySelector('.tx'),more:p.querySelector('.more'),c:[...p.querySelectorAll('.chip')],im:p.querySelector('.ph img')}));
let V=innerHeight,ST=V;const fit=()=>{V=stg.clientHeight||innerHeight;ST=V*1.05;tour.style.height=V+ST*(N-1)+V*.25+'px'};fit();const fo=new ResizeObserver(fit);fo.observe(stg);
window.tourGo=k=>glideTo(tour.getBoundingClientRect().top+scrollY+k*ST+(k?0:4));
/* -1 = still waiting at its side, 0 = in place, 1 = gone */
const phase=t=>t<0?-cl((-t-.2)/.42):cl((t-.2)/.42);
const move=(e,x,o,y=0,z=0)=>{e.style.transform=x||y||z?`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${z.toFixed(2)}deg)`:'';e.style.opacity=o>=1?'':o.toFixed(3)};
let last=null;const html=P=>{if(P===last)return;last=P;const W=innerWidth,near=Math.max(0,Math.min(N-1,Math.round(P)));stg.style.color=D[near][2];stg.style.backgroundColor=D[near][1];if(window.TOURC!==D[near][1]){window.TOURC=D[near][1];window.tint&&tint()}
pans.forEach((p,k)=>{const t=P-k,a=phase(t),on=Math.abs(a)<1;p.classList.toggle('in',on);seg[k].style.setProperty('--f',cl(t+.5).toFixed(3));if(!on)return;
const side=k%2?-1:1,q=parts[k],m=Math.abs(a),go=side;/* words live on this side and leave by it */
q.w.forEach((e,i)=>{const v=a<0?1-out(cl((1-m)*1.5-i*.1)):sm(cl(m*1.3-(q.w.length-1-i)*.06));move(e,go*v*W*(.5+i*.06),1-v*.6,a<0?0:-v*50,go*v*5)});
{const v=a<0?1-out(cl((1-m)*1.5-.28)):sm(cl(m*1.25));move(q.d,go*v*W*.6,1-v);move(q.more,go*v*W*.8,1-v)}
q.c.forEach((e,i)=>{const r=(i*7%5)/5,v=a<0?1-out(cl((1-m)*1.7-.3-r*.3-i*.012)):sm(cl(m*1.5-r*.25));move(e,go*v*W*(.45+r*.4),1-v*.8,v*(r-.5)*120,go*v*(r-.5)*24)});
q.im.style.transform=`translateX(calc(-50% - ${(side*sm(m)*W*.7).toFixed(1)}px))`})};
let S=null;const build=()=>{S=false;if(!window.THREE)return;let r;try{r=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){return}
r.setPixelRatio(Math.min(devicePixelRatio||1,1.5));r.autoClear=false;
const C=h=>{const n=parseInt(h.slice(1),16);return new THREE.Vector3((n>>16)/255,(n>>8&255)/255,(n&255)/255)},cols=D.map(d=>C(d[1]));
const full='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const silk=new THREE.ShaderMaterial({vertexShader:full,depthTest:false,depthWrite:false,uniforms:{a:{value:cols[0]},b:{value:cols[0]},k:{value:0},t:{value:0},asp:{value:1},dir:{value:1},sh:{value:0}},fragmentShader:`varying vec2 v;uniform vec3 a,b;uniform float k,t,asp,dir,sh;
float H(vec2 p){for(float i=1.;i<5.;i++){p+=.62/i*sin(i*1.35*p.yx+vec2(t*.22+i,t*.17-i*1.7));}return sin(p.x*1.1+p.y*.8)+.5*sin(p.y*1.9-p.x*.6+t*.12);}
void main(){vec2 p=(v-.5)*vec2(asp,1.)*2.3+vec2(sh,0.);float h=H(p),e=.012;vec3 n=normalize(vec3(h-H(p+vec2(e,0.)),h-H(p+vec2(0.,e)),e*2.4));
float d=dot(n,normalize(vec3(-.45,.6,.75))),s=pow(max(0.,dot(n,normalize(vec3(-.2,.35,.95)))),26.);
float x=dir>0.?v.x:1.-v.x,w=smoothstep(0.,.012,k*1.5-.25-x-.07*h);vec3 c=mix(a,b,w);float lum=dot(c,vec3(.3,.6,.1));
c*=mix(1.+d*.42-.12,.955+d*.085,smoothstep(.1,.45,lum));c+=s*mix(vec3(.12,.15,.30),vec3(.085),smoothstep(.1,.45,lum));gl_FragColor=vec4(c,1.);}`});
const bg=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),silk);q.frustumCulled=false;bg.add(q);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.1,60);cam.position.z=11;sc.add(new THREE.HemisphereLight('#ffffff','#8890c0',2.2));const sun=new THREE.DirectionalLight('#ffffff',3);sun.position.set(-3,5,6);sc.add(sun);
const geo=new THREE.PlaneGeometry(1199/1312,1,40,20),tx={},ld=new THREE.TextureLoader();
const get=u=>tx[u]||(tx[u]=ld.load('images/'+u+'.webp',t=>{t.ok=true},undefined,()=>{}));
const men=D.map(d=>{const m=new THREE.Mesh(geo,new THREE.ShaderMaterial({transparent:true,uniforms:{m:{value:null},bend:{value:0},fade:{value:0},f0:{value:0}},vertexShader:'varying vec2 v;uniform float bend;void main(){v=uv;vec3 p=position;float c=uv.x-.5;p.z+=bend*(c*c*2.4-.2);p.y-=bend*.05*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D m;uniform float fade,f0;void main(){vec4 c=texture2D(m,v);float a=c.a*mix(1.,smoothstep(f0,f0+.16,v.y),fade);if(a<.02)discard;gl_FragColor=vec4(c.rgb,a);}'}));m.visible=false;m.renderOrder=2;sc.add(m);return m});
/* the orbit: its near half is drawn over the portrait, its far half behind */
const orb=new THREE.Group(),rm=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.25,metalness:.2}),half=(o)=>{const g=new THREE.Mesh(new THREE.TorusGeometry(1,.011,14,110,Math.PI),rm);g.renderOrder=o;return g};const far=half(1),nearH=half(3);nearH.rotation.z=Math.PI;orb.add(far,nearH);rm.depthTest=false;rm.transparent=true;
const balls=[.15,.095,.06].map((s,i)=>{const b=new THREE.Mesh(new THREE.SphereGeometry(s*.62,40,28),new THREE.MeshStandardMaterial({color:['#ff4f2b','#ffc23c','#ffffff'][i],roughness:.18,metalness:.05,depthTest:false,transparent:true}));orb.add(b);return b});sc.add(orb);
let W=1,H=1,vh=1,vw=1,nar=false;const size=()=>{W=cv.clientWidth;H=cv.clientHeight;if(!W||!H)return;r.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();vh=2*11*Math.tan(16*Math.PI/180);vw=vh*W/H;silk.uniforms.asp.value=W/H;nar=innerWidth<=820};size();const so=new ResizeObserver(size);so.observe(cv);
stg.classList.add('gl');let px=0,py=0,mx=0,my=0,oc=new THREE.Color();stg.addEventListener('pointermove',e=>{mx=e.clientX/W*2-1;my=e.clientY/H*2-1},{passive:true});
S=(P,vel,t)=>{px+=(mx-px)*.05;py+=(my-py)*.05;const f=Math.max(0,Math.min(N-1,P)),i=Math.min(N-2,Math.floor(f)),u=silk.uniforms;u.a.value=cols[i];u.b.value=cols[i+1];u.k.value=sm(cl((f-i-.24)/.52));u.dir.value=i%2?1:-1;u.t.value=t;u.sh.value=P*.55+px*.05;
const room=k=>{const t=parts[k].tx.offsetTop+71,a=104,g=Math.max(120,t-a);return{t,a,h:Math.min(g*1.5,W*1.05),g}};let best=0,ba=1,bx=0;men.forEach((m,k)=>{const a=phase(P-k);if(Math.abs(P-k)<1.6)get(D[k][0]);const T=tx[D[k][0]];m.visible=Math.abs(a)<1&&!!(T&&T.ok);if(Math.abs(a)<ba){ba=Math.abs(a);best=k}
const side=k%2?1:-1,v=a<0?1-out(1+a):sm(a),R=nar?room(k):null,h=nar?vh*R.h/H:vh*.84,y=nar?vh*(.5-(R.a+R.h/2)/H):-vh/2+h/2-vh*.035;if(nar)m.material.uniforms.f0.value=Math.max(0,1-(R.t+4-R.a)/R.h);const x=(nar?0:side*vw*.245)+side*v*vw*(nar?1:.62);if(k===best)bx=x;if(!m.visible)return;
m.material.uniforms.m.value=T;m.material.uniforms.bend.value=v*1.5+Math.max(-.5,Math.min(.5,vel*.5));m.material.uniforms.fade.value=nar?1:0;m.scale.setScalar(h);m.position.set(x+px*.09,y-Math.abs(py)*.02,-v*2.2);m.rotation.set(0,-side*v*1.15+px*.07,side*v*-.12)});
const k=best,v=sm(ba),Q=nar?room(k):null,h=nar?0:vh*.84,sc1=(nar?Math.min(vw*.43,vh*Q.h/H*.56):h*.46)*(1-v*.55);orb.position.set((nar?0:(k%2?1:-1)*vw*.245)*(1-v)+(bx*v*.5),nar?vh*(.5-(Q.t-Q.g*.2)/H):-vh*.2,0);orb.scale.setScalar(Math.max(.001,sc1));orb.rotation.set((nar?-1.34:-1.2)+py*.1,.16+px*.12+v*1.4,0);
oc.set(D[k][2]==='#ffffff'?'#ff6a4a':'#ffffff');rm.color.lerp(oc,.08);balls.forEach((b,n)=>{const g=t*(.5+n*.17)+n*2.1+P*2.4;b.position.set(Math.cos(g),Math.sin(g),0);b.renderOrder=Math.sin(g)>0?1:4});
r.clear();r.render(bg,cam);r.render(sc,cam)}};
let on=false,T=0,pv=0,pp=0,vel=0;const loop=n=>{if(!on)return;requestAnimationFrame(loop);const d=Math.min(.05,(n-pv)/1000);pv=n;T+=d;const P=Math.min(N-1,-tour.getBoundingClientRect().top/ST);vel+=((d?(P-pp)/d:0)*.5-vel)*.12;pp=P;html(P);if(S)S(P,vel,T)};
const io=new IntersectionObserver(e=>{const v=e.at(-1).isIntersecting;if(v&&!on){on=true;pv=performance.now();if(S===null)build();requestAnimationFrame(loop)}else if(!v)on=false},{rootMargin:'30%'});io.observe(tour);html(-.9);
/* never rest halfway: once scrolling stops, settle on the nearest service */
let idle=0,touch=false,ly=scrollY,dir=1;addEventListener('touchstart',()=>{touch=true;clearTimeout(idle)},{passive:true});
const rest=()=>{clearTimeout(idle);if(!touch)idle=setTimeout(()=>{if(gliding())return rest();const b=tour.getBoundingClientRect(),P=-b.top/ST,k=Math.max(0,Math.min(N-1,Math.round(P+dir*.2)));if(P>0&&P<N-1&&Math.abs(P-k)>.17)tourGo(k)},190)};
for(const n of['touchend','touchcancel'])addEventListener(n,()=>{touch=false;rest()},{passive:true});addEventListener('scroll',()=>{if(scrollY!==ly)dir=scrollY>ly?1:-1;ly=scrollY;rest()},{passive:true});
}}
