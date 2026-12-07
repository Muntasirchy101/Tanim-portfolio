{
/* Hero: Three.js paints the portrait. A liquid trail opens onto another side of the same man, one look after another. */
/* EDIT HERE: looks. file, role shown, service to open, ground, word colour, words behind */
const LK=[['look-creative','social media manager',1,'#ff4f2b','#10194a','Content|Captions|Community|Calendar|Growth|Posts'],['look-artist','graphic designer',2,'#6fd3b0','#10194a','Branding|Banners|Cards|Identity|Infographics|Graphics'],['look-director','video editor',3,'#ffc23c','#10194a','Reels|Shorts|Subtitles|Sound|Color|Story|YouTube'],['look-future','ads strategist',0,'#ff4f2b','#10194a','Facebook Ads|Leads|Audience|Campaigns|Instagram Ads'],['look-explorer','SEO specialist',4,'#6fd3b0','#10194a','Keywords|Local SEO|Google|Search|On-page|Rankings'],['look-panjabi','reporting partner',5,'#ffc23c','#10194a','Sales|Cash flow|Payroll|Dashboards|Reports|Inventory']];
const $=i=>document.getElementById(i),pic=$('pic'),img=$('ph'),cv=$('gl'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let cur=0,show=null;
const name=k=>{cur=k;$('role').textContent=LK[k][1];[...$('dots').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===k))};
$('dots').innerHTML=LK.map(l=>`<button aria-label="Show ${l[1]}"></button>`).join('');name(0);
[...$('dots').children].forEach((b,k)=>b.onclick=()=>show?show(k,true):name(k));
$('role').onclick=()=>document.querySelector(`#goals [data-g="${LK[cur][2]}"]`).click();
const load=async u=>{const i=new Image();i.src=u;await i.decode();return i};
const start=async()=>{if(!window.THREE)return;let r;try{r=new THREE.WebGLRenderer({canvas:cv,antialias:false})}catch(e){return}
/* detached copies: an image in the page reports its displayed size, which breaks the texture upload */
let src;try{src=await load(img.src);await Promise.race([document.fonts.load('800 100px "Rethink Sans"'),new Promise(f=>setTimeout(f,2500))])}catch(e){if(!src){r.dispose();return}}
const dpr=Math.min(devicePixelRatio||1,2);r.setPixelRatio(dpr);
const tex=i=>{const t=new THREE.Texture(i);t.needsUpdate=true;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=4;return t};
const photo=tex(src),looks=[],mk=()=>{const c=document.createElement('canvas'),t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;return{c,t}};
const A=mk();let B1=mk(),B2=mk();
const opt={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};let m0=new THREE.WebGLRenderTarget(256,256,opt),m1=new THREE.WebGLRenderTarget(256,256,opt);
const cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
/* red channel: where the current look shows. green: the previous look, draining away */
const trail=new THREE.ShaderMaterial({vertexShader:vs,depthTest:false,uniforms:{t:{value:null},a:{value:new THREE.Vector2(.5,.5)},b:{value:new THREE.Vector2(.5,.5)},asp:{value:1},rad:{value:.2},tm:{value:0},fade:{value:1},sw:{value:0},ink:{value:0}},fragmentShader:`varying vec2 v;uniform sampler2D t;uniform vec2 a,b;uniform float asp,rad,tm,fade,sw,ink;
void main(){vec2 o=vec2(sin(v.y*17.+tm),cos(v.x*15.*asp+tm*.8))*.0016;vec2 m=texture2D(t,v+o).rg;if(sw>.5)m=vec2(0.,max(m.r,m.g));
m=max(vec2(0.),m*(1.-vec2(.010,.02)*fade)-vec2(.004,.006)*fade);
vec2 s=vec2(asp,1.),p=v*s,q=a*s,w=b*s-q;float k=clamp(dot(p-q,w)/max(dot(w,w),1e-6),0.,1.);m.r=max(m.r,ink*smoothstep(rad,0.,distance(p,q+w*k)));gl_FragColor=vec4(m,0.,1.);}`});
const main=new THREE.ShaderMaterial({vertexShader:vs,depthTest:false,uniforms:{P:{value:photo},L1:{value:photo},L2:{value:photo},M:{value:null},A:{value:A.t},B1:{value:B1.t},B2:{value:B2.t},box:{value:new THREE.Vector4()}},fragmentShader:`varying vec2 v;uniform sampler2D P,L1,L2,M,A,B1,B2;uniform vec4 box;
vec3 on(sampler2D g,sampler2D f,vec2 p,float i){vec4 c=texture2D(f,p)*i;return mix(texture2D(g,v).rgb,c.rgb,c.a);}
void main(){vec2 p=(v-box.xy)/box.zw;float i=step(0.,p.x)*step(p.x,1.)*step(0.,p.y)*step(p.y,1.);vec2 m=smoothstep(.34,.36,texture2D(M,v).rg);
gl_FragColor=vec4(mix(mix(on(A,P,p,i),on(B2,L2,p,i),m.g),on(B1,L1,p,i),m.r),1.);}`});
const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),main),sc=new THREE.Scene();quad.frustumCulled=false;sc.add(quad);
let W=1,H=1,prev=0;
const fit=o=>{if(o.c.width!==Math.round(W*dpr)||o.c.height!==Math.round(H*dpr)){o.t.dispose();o.c.width=Math.round(W*dpr);o.c.height=Math.round(H*dpr)}const x=o.c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);return x};
const words=(o,k)=>{const b=fit(o),l=LK[k],ws=l[5].split('|'),s=Math.max(30,Math.min(64,W/22));b.fillStyle=l[3];b.fillRect(0,0,W,H);b.font=`800 ${s}px "Rethink Sans",sans-serif`;b.fillStyle=l[4];for(let y=s,i=0;y<H+s;y+=s*1.08,i++){let x=-(i*137%260),n=i*2;while(x<W){const w=ws[n++%ws.length];b.fillText(w,x,y);x+=b.measureText(w).width+s*.5}}
/* keep the background words clear of the real text */
b.fillStyle=l[3];b.fillRect(0,0,W,78);const q=pic.getBoundingClientRect();for(const e of document.querySelectorAll('.who,.act')){const z=e.getBoundingClientRect();b.fillRect(z.left-q.left-24,z.top-q.top-20,z.width+48,z.height+80)}o.t.needsUpdate=true};
const size=()=>{W=pic.clientWidth;H=pic.clientHeight;if(!W||!H)return;r.setSize(W,H,false);
main.uniforms.box.value.set((img.offsetLeft-img.offsetWidth/2)/W,1-(img.offsetTop+img.offsetHeight)/H,img.offsetWidth/W,img.offsetHeight/H);
const a=fit(A);a.fillStyle='#fff';a.fillRect(0,0,W,H);a.fillStyle='#bcd3ff';a.font='800 100px "Rethink Sans",sans-serif';const tw=a.measureText('Tanim').width/100,fs=Math.min(W*.95/tw,H*.86);a.font=`800 ${fs}px "Rethink Sans",sans-serif`;a.textAlign='center';a.fillText('Tanim',W/2,72+fs*.74);A.t.needsUpdate=true;words(B1,cur);words(B2,prev);
trail.uniforms.asp.value=W/H;const mw=Math.max(2,Math.round(W/4)),mh=Math.max(2,Math.round(H/4));m0.setSize(mw,mh);m1.setSize(mw,mh)};
const ro=new ResizeObserver(size);size();ro.observe(pic);
let tx=.6,ty=.5,x=tx,y=ty,last=-9e3,since=0,on=true,T=0,pv=performance.now(),swap=0,full=0,ready=false,rad=.24,inside=false;
show=(k,big)=>{if(!looks[k])return name(k);if(k!==cur||!ready){const u=main.uniforms;prev=cur;[B1,B2]=[B2,B1];words(B1,k);u.L2.value=ready?u.L1.value:photo;u.L1.value=looks[k];u.B1.value=B1.t;u.B2.value=B2.t;if(ready)swap=1;ready=true;name(k)}since=performance.now();if(big)full=since+3200};
const next=()=>{for(let i=1;i<=LK.length;i++){const k=(cur+i)%LK.length;if(looks[k])return show(k)}};
const hero=$('top');
const move=e=>{if(e.target.closest('.act,.nav'))return;const q=pic.getBoundingClientRect(),n=performance.now();if(!inside&&ready&&n-since>900)next();inside=true;tx=(e.clientX-q.left)/q.width;ty=1-(e.clientY-q.top)/q.height;last=n;full=0};
hero.addEventListener('pointermove',move,{passive:true});hero.addEventListener('pointerdown',move,{passive:true});hero.addEventListener('pointerleave',()=>{inside=false});
const io=new IntersectionObserver(e=>{on=e.at(-1).isIntersecting});io.observe(pic);
const tick=n=>{requestAnimationFrame(tick);const d=Math.min(.05,(n-pv)/1000);pv=n;if(!on||document.hidden)return;T+=d;
const idle=n-last>2200,big=n<full;if(ready&&!still&&!big&&n-since>4200)next();
if(big){tx=.5;ty=.5}else if(idle&&!still){tx=.5+.17*Math.cos(T*.8);ty=.5+.3*Math.sin(T*1.2)}
const u=trail.uniforms,e=1-Math.exp(-d*9),base=W<700?.3:.34;rad+=((big?Math.max(1.5,W/H*1.1):base)-rad)*(1-Math.exp(-d*(big?3:6)));
u.a.value.set(x,y);x+=(tx-x)*e;y+=(ty-y)*e;u.b.value.set(x,y);u.rad.value=rad;u.tm.value=still?0:T;u.fade.value=d*60;u.sw.value=swap;swap=0;u.ink.value=ready&&(!still||big||!idle)?1:0;u.t.value=m0.texture;
quad.material=trail;r.setRenderTarget(m1);r.render(sc,cam);r.setRenderTarget(null);[m0,m1]=[m1,m0];main.uniforms.M.value=m0.texture;quad.material=main;r.render(sc,cam);pic.classList.add('live')};requestAnimationFrame(tick);
for(let k=0;k<LK.length;k++){try{looks[k]=tex(await load('images/'+LK[k][0]+'.webp'));r.initTexture(looks[k]);if(!ready)show(k)}catch(e){}}};start();
}
