{
// Movement layer. Everything on the page works without it, and it stays still for visitors who ask for less motion.
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
const spring=(stiffness,damping)=>({type:M.spring,stiffness,damping});
const SNAP=spring(420,34),BOUNCE=spring(380,22),SETTLE=spring(210,26);
const go=(el,to,how)=>{if(calm){for(const k in to)el.style[k]=[].concat(to[k]).at(-1);return}return M.animate(el,to,how)};
const still=(el,to)=>{el.getAnimations().forEach(a=>a.cancel());for(const k in to)el.style[k]=to[k]};

/* Menu: one marker travels between the sections. */
const nav=document.querySelector('header nav'),dot=nav.appendChild(document.createElement('i'));dot.className='mk';let placed=false;
const marker=jump=>{const a=nav.querySelector('[aria-current]');if(!a){dot.style.opacity=0;placed=false;return}
 const flat=getComputedStyle(nav).display==='flex',to=flat?{width:a.offsetWidth+'px',height:'2px',transform:`translate(${a.offsetLeft}px,${nav.clientHeight-2}px)`}:{width:'7px',height:'7px',transform:`translate(${root.dir==='rtl'?nav.clientWidth-7:0}px,${a.offsetTop+a.offsetHeight/2-3.5}px)`};
 dot.style.opacity=1;jump||!placed?still(dot,to):go(dot,to,SNAP);placed=true;
 if(flat&&(a.offsetLeft<nav.scrollLeft||a.offsetLeft+a.offsetWidth>nav.scrollLeft+nav.clientWidth))nav.scrollTo({left:a.offsetLeft-24,behavior:jump||calm?'instant':'smooth'})};
new MutationObserver(()=>marker()).observe(nav,{subtree:true,attributeFilter:['aria-current']});

/* Language: a small glass lens slides over the labels and bends them at its rim. */
const lang=document.querySelector('.lang'),lens=lang.appendChild(document.createElement('i'));lens.className='lens';
lang.insertAdjacentHTML('beforeend','<svg width="0" height="0" aria-hidden="true" style="position:absolute"><filter id="lens" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage result="m" x="0" y="0" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="m" scale="22" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');
const bend=(w,h,rim)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),d=g.createImageData(w,h),r=11;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const px=x+.5-w/2,py=y+.5-h/2,qx=Math.abs(px)-w/2+r,qy=Math.abs(py)-h/2+r,ox=Math.max(qx,0),oy=Math.max(qy,0),len=Math.hypot(ox,oy),depth=r-len-Math.min(Math.max(qx,qy),0);
  const f=Math.max(0,1-depth/rim)**2,nx=len?ox/len:qx>qy?1:0,ny=len?oy/len:qx>qy?0:1,i=(y*w+x)*4;
  d.data[i]=128-127*f*nx*Math.sign(px);d.data[i+1]=128-127*f*ny*Math.sign(py);d.data[i+2]=128;d.data[i+3]=255}
 g.putImageData(d,0,0);const m=lang.querySelector('feImage');m.setAttribute('href',c.toDataURL());m.setAttribute('width',w);m.setAttribute('height',h)};
const glide=jump=>{const b=lang.querySelector('[aria-pressed=true]');if(!b)return;const w=b.offsetWidth,h=b.offsetHeight,x=b.offsetLeft;if(!w)return;const q=document.createRange();q.selectNodeContents(b);const gap=(w-q.getBoundingClientRect().width)/2;bend(w,h,Math.max(3,Math.min(9,gap)));lang.querySelector('feDisplacementMap').setAttribute('scale',Math.max(4,Math.min(22,2*gap-3)));
 const to={width:w+'px',height:h+'px',transform:`translate(${x}px,${b.offsetTop}px) scale(1)`};if(jump)return still(lens,to);
 lens.style.width=to.width;lens.style.height=to.height;const from=new DOMMatrix(getComputedStyle(lens).transform).e;
 go(lens,{transform:[`translate(${from}px,${b.offsetTop}px) scale(1)`,`translate(${from+(x-from)*.55}px,${b.offsetTop}px) scale(1.16,1.06)`,to.transform]},{duration:.5,ease:[.3,1.25,.5,1]})};
new MutationObserver(()=>{glide();marker(true)}).observe(root,{attributeFilter:['lang']});
const fit=()=>{marker(true);glide(true)};fit();addEventListener('resize',fit);document.fonts?.ready.then(fit);

/* How far down the page the reader is. */
const bar=document.body.appendChild(document.createElement('i'));bar.className='prog';
const prog=()=>{const m=root.scrollHeight-innerHeight;bar.style.transform=`scaleX(${m>0?Math.min(1,scrollY/m):0})`};addEventListener('scroll',prog,{passive:true});addEventListener('resize',prog);prog();

/* Copy the address, then confirm it. */
const copy=$('copy');let back;
copy.addEventListener('click',async()=>{const text='amirhossein.beigi@bahcesehir.edu.tr';let ok=false;
 try{await navigator.clipboard.writeText(text);ok=true}catch{const a=document.createElement('textarea');a.value=text;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove();copy.focus({preventScroll:true})}
 if(!ok){getSelection().selectAllChildren(document.querySelector('.mail a'));return}
 copy.classList.add('done');go(copy.querySelector('.tick'),{transform:['scale(.3)','scale(1)']},BOUNCE);clearTimeout(back);back=setTimeout(()=>copy.classList.remove('done'),2000)});

/* Certificates: rows that stay close the gaps left by the ones filtered out. */
window.regroup=change=>{const box=$('clist');if(calm)return change();const seen=r=>r.bottom>edge.top-60&&r.top<edge.bottom+60,edge=box.getBoundingClientRect();
 const old=new Map([...box.children].filter(l=>!l.hidden).map(l=>[l,l.getBoundingClientRect()]));change();
 for(const l of box.children){if(l.hidden)continue;const r=l.getBoundingClientRect(),o=old.get(l);if(!seen(r))continue;
  if(!o)M.animate(l,{opacity:[0,1]},{duration:.25});else if(Math.abs(o.top-r.top)>1)M.animate(l,{transform:[`translateY(${Math.max(-160,Math.min(160,o.top-r.top))}px)`,'translateY(0)']},SETTLE)}};

if(!calm){
 /* Headline: words rise one after another. Words stay whole so Persian letters keep their joins. */
 if(!$('home').hidden&&scrollY<200){const h=document.querySelector('.hero h1'),n=h.firstChild,full=n.nodeValue;
  const parts=full.split(' ').map(w=>{const s=document.createElement('span');s.className='w';s.textContent=w;return s});h.replaceChildren(...parts.flatMap((s,i)=>i?[' ',s]:[s]));
  const all=parts.map((s,i)=>M.animate(s,{opacity:[0,1],transform:['translateY(.55em)','translateY(0)'],filter:['blur(6px)','blur(0px)']},{duration:.7,delay:.05+i*.055,ease:[.22,1,.36,1]}));
  const done=()=>{if(n.isConnected)return;h.replaceChildren(n);window.retranslate(h)};Promise.all(all.map(a=>a.finished??a)).then(done,done);
  new MutationObserver((_,o)=>{o.disconnect();done()}).observe(root,{attributeFilter:['lang']});
  document.querySelectorAll('.hero p,.hero .btns,.facts').forEach((e,i)=>M.animate(e,{opacity:[0,1],transform:['translateY(12px)','translateY(0)']},{duration:.7,delay:.4+i*.09,ease:[.22,1,.36,1]}))}

 /* Figures roll up the first time they are seen, then become plain text again. */
 const num=/[0-9۰-۹]+(?:[.,٫][0-9۰-۹]+)?/g,plain=s=>+s.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٫,]/,'.');
 const roll=b=>{const n=b.firstChild;if(b.childNodes.length!==1||n.nodeType!==3||!n.nodeValue.match(num))return;const s=n.nodeValue,out=[],nf=[];let at=0;
  for(const m of s.matchAll(num)){out.push(s.slice(at,m.index));at=m.index+m[0].length;const e=document.createElement('number-flow'),k=(m[0].split(/[.,٫]/)[1]||'').length;
   e.locales=/[۰-۹]/.test(m[0])?'fa-IR':m[0].includes(',')?'tr':'en';e.format={minimumFractionDigits:k,maximumFractionDigits:k};out.push(e);nf.push([e,plain(m[0])])}
  out.push(s.slice(at));b.setAttribute('aria-label',s);b.replaceChildren(...out);nf.forEach(([e])=>e.update(0));
  requestAnimationFrame(()=>requestAnimationFrame(()=>nf.forEach(([e,v])=>e.update(v))));
  setTimeout(()=>{b.removeAttribute('aria-label');b.replaceChildren(n);window.retranslate(b)},1300)};
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);roll(e.target)}}),{threshold:1});document.querySelectorAll('.nums b').forEach(b=>io.observe(b));


 /* Blocks rise into place the first time they are reached. */
 const rio=new IntersectionObserver(es=>{let k=0;for(const e of es)if(e.isIntersecting){rio.unobserve(e.target);const el=e.target,small=false,a=M.animate(el,{opacity:[0,1],transform:[small?'scale(.6)':el.matches('.feat')?'translateY(46px) scale(.97)':'translateY(26px)',small?'scale(1)':'translateY(0) scale(1)']},{...(small?spring(260,17):spring(120,20)),delay:Math.min(k++,11)*(small?.045:.07)});
   (a.finished??a).then(()=>{el.style.opacity='';el.style.transform=''})}},{rootMargin:'0px 0px -7% 0px'});
 window.reveal=box=>{for(const el of box.querySelectorAll('.sec h2,.sec>h3,.st>*:not(h2),.hons h3,#hon li,.feat,.more>h3,.more li,.days li,.badge,.badges,.cert,.blk')){if(el.getBoundingClientRect().top<innerHeight*.93&&box.id!=='case')continue;el.style.opacity=0;rio.observe(el)}
  box.querySelectorAll('.row i').forEach(b=>bio.observe(b))};
 const bio=new IntersectionObserver(es=>es.forEach((e,k)=>{if(e.isIntersecting){bio.unobserve(e.target);e.target.style.transformOrigin=root.dir==='rtl'?'right':'left';M.animate(e.target,{transform:['scaleX(0)','scaleX(1)']},{duration:.9,delay:.15+k*.08,ease:[.22,1,.36,1]})}}));
 window.reveal($('home'));if(!$('case').hidden)window.reveal($('case'));

 /* Drawings keep moving while they are on screen: the small ones loop, the large ones start again. */
 const lio=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('on',e.isIntersecting)}),{threshold:.35});
 const since=new WeakMap(),replay=v=>{if(!v.classList.contains('vis')||performance.now()-(since.get(v)||0)<700)return;since.set(v,performance.now());v.classList.remove('go');void v.getBoundingClientRect();v.classList.add('go')};
 document.querySelectorAll('.more li>svg,.vis').forEach(v=>lio.observe(v));document.querySelectorAll('.vis').forEach(v=>since.set(v,performance.now()+1500));
 document.querySelectorAll('.feat').forEach(c=>c.addEventListener('pointerenter',()=>replay(c.querySelector('.vis'))));
 document.querySelectorAll('.more li').forEach(l=>l.addEventListener('pointerenter',()=>{const v=l.querySelector('svg');v.classList.remove('on');void v.getBoundingClientRect();v.classList.add('on')}));

 if(matchMedia('(hover:hover)').matches){
 /* Project cards: a light follows the pointer, the drawing leans towards it and plays again. */
 document.querySelectorAll('.feat').forEach(c=>{const v=c.querySelector('.vis'),svg=v.querySelector('svg');
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--x',x*100+'%');c.style.setProperty('--y',y*100+'%');svg.style.transform=`perspective(700px) rotateY(${(x-.5)*13}deg) rotateX(${(.5-y)*11}deg) scale(1.05)`});
  c.addEventListener('pointerleave',()=>svg.style.transform='')});
 /* Main buttons lean a little towards the pointer. */
 document.querySelectorAll('.hero .b,#copy').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.16}px ${(e.clientY-r.top-r.height/2)*.24}px`});b.addEventListener('pointerleave',()=>b.style.translate='')});
/* The Claude badge tilts like a card held to the light. */
 const cb=document.querySelector('.badge'),ci=cb.querySelector('img');cb.addEventListener('pointermove',e=>{const r=ci.getBoundingClientRect(),x=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/220)),y=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height/2)/90));ci.style.transform=`perspective(500px) rotateY(${x*24}deg) rotateX(${-y*20}deg) scale(1.07)`;cb.style.setProperty('--x',(e.clientX-cb.getBoundingClientRect().left)+'px');cb.style.setProperty('--y',(e.clientY-cb.getBoundingClientRect().top)+'px')});cb.addEventListener('pointerleave',()=>ci.style.transform='')}

/* IBM badges ride on a turning ring. It drifts by itself and lingers on each badge, speeds up as the page scrolls,
    keeps its momentum after a drag, and stops under the pointer. The front badge opens its Credly page. */
 {const ring3=$('badges'),as=[...ring3.children],N=as.length;ring3.classList.add('ring3');$('turn').hidden=false;let pos=0,vel=0,goal=null,open=0,openV=0,raf=0,was=0,over=false,seen=false,drag=null,moved=false,rest=0,named=-1,sy=scrollY;
 const front=()=>((Math.round(pos)%N)+N)%N,held=()=>root.classList.contains('held');
 const lay=now=>{const w=ring3.clientWidth,R=Math.min(w*.42,370)*open;as.forEach((a,i)=>{const th=(i-pos)/N*Math.PI*2,sn=Math.sin(th),z=Math.cos(th),k=(z+1)/2,s=(.34+.7*k**1.6)*(.5+.5*open),bob=held()?0:Math.sin(now/900+i*1.7)*3.5*(1-k*.5);
   a.style.transform=`translate(-50%,-50%) perspective(900px) translate(${sn*R}px,${z*36-8+bob}px) scale(${s}) rotateY(${sn*-38-Math.max(-22,Math.min(22,vel*5))*k}deg)`;a.style.zIndex=Math.round(k*100);a.style.opacity=(.16+.84*k**1.25)*Math.min(1,open*1.4);a.style.setProperty('--blur',Math.round((1-k)*22)/10+'px')});
  const f=front();if(f!==named){named=f;const n=$('bname');n.textContent=BADGES[f][0];M.animate(n,{opacity:[0,1],transform:['translateY(8px)','translateY(0)']},{duration:.35,ease:[.22,1,.36,1]});as.forEach((a,i)=>a.classList.toggle('front',i===f))}};
 const tick=now=>{const dt=Math.min(.032,(now-was)/1000);was=now;openV+=((1-open)*60-openV*11)*dt;open+=openV*dt;
  if(!drag){if(goal!==null){vel+=((goal-pos)*60-vel*12.5)*dt;if(Math.abs(goal-pos)<.002&&Math.abs(vel)<.02){pos=goal;vel=0;if(!over&&now>rest&&!held())goal=null}}
   else if(over||held()||now<rest){vel*=Math.exp(-dt*2.6);if(Math.abs(vel)<1.1)goal=Math.round(pos+vel*.25)}
   else{const cruise=.5*(1-.8*Math.cos(pos*Math.PI*2));vel+=(cruise-vel)*Math.min(1,dt*(Math.abs(vel)>1?1.6:7))}
   pos+=vel*dt}
  lay(now);raf=seen||drag?requestAnimationFrame(tick):0};
 const spin=()=>{if(!raf){was=performance.now();raf=requestAnimationFrame(tick)}},by=n=>{goal=Math.round(goal??pos)+n;rest=performance.now()+4500;spin()};
 const near=i=>{let k=i-front();if(k>N/2)k-=N;if(k<-N/2)k+=N;return k};
 lay(0);new IntersectionObserver(es=>{seen=es.at(-1).isIntersecting;if(seen)spin()},{threshold:.15}).observe(ring3);
 addEventListener('scroll',()=>{const d=scrollY-sy;sy=scrollY;if(seen&&!drag&&!held()&&Math.abs(d)<400){goal=null;vel=Math.max(-7,Math.min(7,vel+d*.011))}},{passive:true});
 $('bprev').addEventListener('click',()=>by(-1));$('bnext').addEventListener('click',()=>by(1));
 ring3.addEventListener('pointerenter',e=>over=e.pointerType==='mouse');ring3.addEventListener('pointerleave',()=>{over=false;if(performance.now()>rest)goal=null});
 ring3.addEventListener('focusin',e=>{const i=as.indexOf(e.target.closest('a'));if(i>=0&&e.target.matches(':focus-visible'))by(near(i))});
 ring3.addEventListener('dragstart',e=>e.preventDefault());
 ring3.addEventListener('pointerdown',e=>{if(e.button)return;moved=false;drag={x:e.clientX,p:pos,id:e.pointerId,t:e.timeStamp,v:0,lx:e.clientX};spin()});
 addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,unit=ring3.clientWidth*.21;if(!moved&&Math.abs(dx)<6)return;moved=true;drag.v=.6*drag.v+.4*(drag.lx-e.clientX)/Math.max(1,e.timeStamp-drag.t)*1000/unit;drag.lx=e.clientX;drag.t=e.timeStamp;pos=drag.p-dx/unit;vel=drag.v});
 const drop=e=>{if(!drag||e.pointerId!==drag.id)return;if(moved){vel=e.timeStamp-drag.t>90?0:Math.max(-14,Math.min(14,drag.v));goal=null;rest=performance.now()+3500}drag=null};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
 ring3.addEventListener('click',e=>{const i=as.indexOf(e.target.closest('a'));if(moved){e.preventDefault();moved=false;return}if(i>=0&&i!==front()){e.preventDefault();by(near(i))}})}

 /* Coursera list: rows deal themselves out, shrink as they pass the edges, and one highlight follows the pointer. */
 {const ul=$('clist'),wrap=ul.parentElement,hl=wrap.querySelector('.hl');let at=null,first=true;
 const edge=()=>{const b=ul.getBoundingClientRect();for(const l of ul.children){if(l.hidden)continue;const r=l.getBoundingClientRect();if(r.bottom<b.top-40||r.top>b.bottom+40)continue;const m=(r.top+r.bottom)/2,near=Math.min(ul.scrollTop>2?(m-b.top)/70:1,ul.scrollTop+ul.clientHeight<ul.scrollHeight-2?(b.bottom-m)/70:1),k=Math.max(0,Math.min(1,near));l.style.scale=k<1?.86+.14*k*(2-k):''}
  ul.style.setProperty('--t',Math.min(46,ul.scrollTop)+'px');ul.style.setProperty('--b',Math.min(46,Math.max(0,ul.scrollHeight-ul.clientHeight-ul.scrollTop))+'px')};
 const off=()=>{at=null;hl.style.opacity=0};ul.addEventListener('scroll',()=>{off();edge()},{passive:true});const re=window.regroup;window.regroup=c=>{off();re(c);edge()};edge();new ResizeObserver(edge).observe(ul);
 ul.addEventListener('pointermove',e=>{const l=e.target.closest('li');if(!l||l===at||e.pointerType!=='mouse')return;const b=wrap.getBoundingClientRect(),r=l.getBoundingClientRect(),to={transform:`translateY(${r.top-b.top}px)`,height:r.height+'px'};if(at)go(hl,to,spring(480,38));else still(hl,to);hl.style.opacity=1;at=l});ul.addEventListener('pointerleave',off);
 const rows=[...ul.children].slice(0,12);rows.forEach(l=>l.style.opacity=0);
 new IntersectionObserver((es,o)=>{if(!es.at(-1).isIntersecting||!first)return;first=false;o.disconnect();rows.forEach((l,i)=>{const s=root.dir==='rtl'?-1:1,a=M.animate(l,{opacity:[0,1],transform:[`translate(${60*s}px,18px) rotate(${1.6*s}deg)`,'translate(0px,0px) rotate(0deg)']},{...spring(150,19),delay:i*.075});(a.finished??a).then(()=>{l.style.opacity='';l.style.transform=''})})},{threshold:.12}).observe(ul)}

 /* Behind the top of the page: a loss surface drawn as contour lines, with points rolling downhill the way a model trains.
    The pointer presses a hollow into the surface and a click sends a ring across it. */
 const sky=$('sky'),cv=$('field'),pv=$('points'),g=pv.getContext('2d'),gl=cv.getContext('webgl',{premultipliedAlpha:true,antialias:false}),hold=$('hold');
 const wave=(x,y,t)=>Math.sin(x*.0068+t*.31)+Math.cos(y*.0094-t*.26)+.6*Math.sin((x+y)*.0053+1.3+t*.19)+.45*Math.cos((x-1.4*y)*.0075+t*.23);
 let W=0,H=0,q=1,t=4,px=0,py=0,tx=0,ty=0,press=0,want=0,rx=0,ry=0,ring=9,box=[0,0,0,0],side=[-9,-9],ink=[0,0,0],isDark=false,stop=false,run=0,last=0,dots=[];
 const f=(x,y)=>wave(x,y,t)-2.3*press*Math.exp(-((x-px)**2+(y-py)**2)/26000);
 // 1 in the open, lower behind the headline so the text stays easy to read.
 const clear=(x,y)=>{const dx=Math.max(box[0]-x,0,x-box[2]),dy=Math.max(box[1]-y,0,y-box[3]),k=Math.min(1,Math.hypot(dx,dy)/110,Math.max(side[0]-x,0,x-side[1])/60);return .22+.78*k*k*(3-2*k)};
 let U;if(gl){const sh=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s},pr=gl.createProgram();gl.getExtension('OES_standard_derivatives');
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`#extension GL_OES_standard_derivatives:enable
precision highp float;uniform vec2 size,ptr,rp;uniform float q,t,press,ring,night;uniform vec4 box;uniform vec2 side;uniform vec3 ink;
void main(){vec2 p=vec2(gl_FragCoord.x/q,size.y-gl_FragCoord.y/q);
float v=sin(p.x*.0068+t*.31)+cos(p.y*.0094-t*.26)+.6*sin((p.x+p.y)*.0053+1.3+t*.19)+.45*cos((p.x-1.4*p.y)*.0075+t*.23);
vec2 d=p-ptr;v-=2.3*press*exp(-dot(d,d)/26000.);
float r=length(p-rp),w=r-ring*430.;v+=.55*exp(-w*w/2600.)*exp(-ring*1.7);
float s=v/.3,e=fwidth(s),l=1.-smoothstep(0.,1.35*e,abs(fract(s-.5)-.5));float m=1.-smoothstep(0.,2.*e,abs(fract(s*.25-.5)-.5)*4.);
float low=smoothstep(1.2,-3.2,v);
vec2 o=max(max(box.xy-p,p-box.zw),0.);float c=mix(.26,1.,smoothstep(0.,110.,length(o))*smoothstep(0.,60.,max(side.x-p.x,p.x-side.y)));
float fade=smoothstep(size.y,size.y*.55,p.y);
float a=(l*mix(mix(.26,.13,night),mix(.72,.5,night),low)+m*mix(.24,.16,night)+low*low*mix(.2,.17,night))*c*fade*mix(1.,.62,smoothstep(0.,60.,min(p.x-box.x,box.z-p.x))*smoothstep(box.w,box.w+80.,p.y));
gl_FragColor=vec4(ink*a,a);}`));
  gl.bindAttribLocation(pr,0,'a');gl.linkProgram(pr);if(gl.getProgramParameter(pr,gl.LINK_STATUS)){gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);U=n=>gl.getUniformLocation(pr,n);const names={};for(const n of ['size','ptr','rp','q','t','press','ring','night','box','ink','side'])names[n]=U(n);U=names}}
 const paint=()=>{if(!W)return;if(U){gl.uniform2f(U.size,W,H);gl.uniform2f(U.ptr,px,py);gl.uniform2f(U.rp,rx,ry);gl.uniform1f(U.q,cv.width/W);gl.uniform1f(U.t,t);gl.uniform1f(U.press,press);gl.uniform1f(U.ring,ring);gl.uniform1f(U.night,+isDark);gl.uniform4f(U.box,...box);gl.uniform2f(U.side,...side);gl.uniform3f(U.ink,...ink);gl.drawArrays(gl.TRIANGLES,0,3)}
  g.clearRect(0,0,W,H);g.lineCap='round';const c=ink.map(v=>Math.round(v*255)).join();
  for(const d of dots){const n=d.trail.length,life=Math.min(1,Math.max(0,d.age*2),Math.max(0,d.end-d.age)*1.4);for(let i=1;i<n;i++){const [x,y]=d.trail[i];g.strokeStyle=`rgba(${c},${(i/n)**2*.85*life*clear(x,y)*Math.min(1,(H-y)/160)})`;g.lineWidth=.6+1.8*i/n;g.beginPath();g.moveTo(...d.trail[i-1]);g.lineTo(x,y);g.stroke()}
   const k=life*clear(d.x,d.y)*Math.max(0,Math.min(1,(H-d.y)/160));g.fillStyle=`rgba(${c},${.16*k})`;g.beginPath();g.arc(d.x,d.y,11,0,7);g.fill();g.fillStyle=`rgba(${c},${k})`;g.beginPath();g.arc(d.x,d.y,3.4,0,7);g.fill()}};
 const born=(x,y)=>({x,y,trail:[],age:0,end:4+Math.random()*4});
 const seed=()=>{const c=[];for(let i=0;i<8;i++)c.push([Math.random()*W,Math.random()*H*.75]);c.sort((a,b)=>f(...b)-f(...a));return born(...c[0])};
 const step=now=>{run=0;if(stop||!sky.offsetParent||scrollY>H)return;run=requestAnimationFrame(step);const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt*.8;ring+=dt;press+=(want-press)*Math.min(1,dt*3.2);px+=(tx-px)*Math.min(1,dt*5);py+=(ty-py)*Math.min(1,dt*5);
  dots.forEach((d,i)=>{d.age+=dt;if(d.age<0)return;if(d.age>d.end){dots[i]=seed();return}const e=2,dx=(f(d.x+e,d.y)-f(d.x-e,d.y))/4,dy=(f(d.x,d.y+e)-f(d.x,d.y-e))/4,m=Math.hypot(dx,dy)||1e-6,v=Math.min(150,m*13000)*dt/m;d.x-=dx*v;d.y-=dy*v;d.trail.push([d.x,d.y]);if(d.trail.length>70)d.trail.shift()});paint()};
 const wake=()=>{if(!run&&!stop){last=performance.now();run=requestAnimationFrame(step)}};
 const size=()=>{const r=sky.getBoundingClientRect();if(!r.width)return;const fresh=!W;W=r.width;H=r.height;q=Math.min(2,devicePixelRatio||1);cv.width=W*Math.min(q,1.5);cv.height=H*Math.min(q,1.5);pv.width=W*q;pv.height=H*q;g.setTransform(q,0,0,q,0,0);gl?.viewport(0,0,cv.width,cv.height);
  const h=document.querySelector('.hero h1').getBoundingClientRect(),p=document.querySelector('.hero p').getBoundingClientRect();box=[Math.min(h.left,p.left),h.top+scrollY,Math.max(h.right,p.right),p.bottom+scrollY];const hd=document.querySelector('header').getBoundingClientRect();side=innerWidth>1020?[hd.left,hd.right]:[-99,-98];
  isDark=getComputedStyle(root).colorScheme==='dark';ink=isDark?[.475,.78,.65]:[.09,.38,.29];if(fresh)dots=Array.from({length:W<700?4:9},()=>{const d=seed();d.age=-Math.random()*2.5;return d});paint();wake()};
 size();new ResizeObserver(size).observe(sky);new MutationObserver(()=>setTimeout(size,30)).observe(root,{attributeFilter:['data-theme','dir','lang']});document.fonts?.ready.then(size);addEventListener('scroll',wake,{passive:true});addEventListener('hashchange',()=>setTimeout(wake,60));
 addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;tx=e.pageX;ty=e.pageY;if(press<.05){px=tx;py=ty}want=ty<H?1:0},{passive:true});document.addEventListener('pointerleave',()=>want=0);
 addEventListener('pointerdown',e=>{if(e.pageY<H&&!$('home').hidden){rx=e.pageX;ry=e.pageY;ring=0;wake()}},{passive:true});
 hold.hidden=false;hold.addEventListener('click',()=>{stop=!stop;hold.setAttribute('aria-pressed',stop);root.classList.toggle('held',stop);wake()});
}
}
