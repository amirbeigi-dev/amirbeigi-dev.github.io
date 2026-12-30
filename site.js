{
const $=i=>document.getElementById(i);
// Language: every English text on the page is looked up in i18n.js and swapped in place.
const LANGS=['en','fa','tr'],DICT=new Map(I18N.trim().split(/\n\s*\n/).map(b=>{const l=b.split('\n');return [l[0],l]}));
let lang='en';try{lang=localStorage.getItem('lang')||'en'}catch{}
if(!LANGS.includes(lang))lang='en';
const digits=s=>s.replace(/(?<![A-Za-z0-9’-])\d[\d.,]*%?(?![A-Za-z0-9])/g,m=>m.replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]).replace(/\.(?=.)/g,'٫').replace(/,(?=.)/g,'٬').replace('%','٪'));
const local=s=>lang==='fa'?digits(s):lang==='tr'?s.replace(/^([\d.]+)%$/,'%$1').replace(/^(%?\d+)\.(\d+)$/,'$1,$2'):s;
const t=(en,v={})=>{let s=(DICT.get(en)||[])[LANGS.indexOf(lang)];s=s?(lang==='fa'?digits(s):s):local(en);for(const k in v)s=s.replace(`{${k}}`,local(String(v[k])));return s};
const original=new WeakMap();
const translate=root=>{const w=document.createTreeWalker(root,4);
 while(w.nextNode()){const n=w.currentNode;if(!n.nodeValue.trim()||n.parentElement.closest('[data-raw],.lang,script')||n.parentElement.closest('.say')&&!n.parentElement.closest('em'))continue;
  if(!original.has(n))original.set(n,n.nodeValue);const o=original.get(n),k=o.trim();n.nodeValue=o.replace(k,()=>t(k))}
 root.querySelectorAll('[aria-label],[placeholder],[alt]').forEach(e=>{if(e.closest('.lang'))return;for(const a of ['aria-label','placeholder','alt'])if(e.hasAttribute(a)){const m=original.get(e)||{};original.set(e,m);m[a]??=e.getAttribute(a);e.setAttribute(a,m[a].startsWith('Case study: ')?t('Case study')+': '+m[a].slice(12):m[a].startsWith('Verify ')?t('Verify')+': '+m[a].slice(7):t(m[a]))}})};
const btn=(t,h,p)=>`<a class="b${p?' p':''}" href="${h}">${t}</a>`;
document.querySelectorAll('[data-links]').forEach(e=>e.innerHTML=[['GitHub','https://github.com/amirbeigi-dev'],['LinkedIn','https://www.linkedin.com/in/amirhossein-beigi-2a09a12a3'],['Credly','https://www.credly.com/users/amirhossein-beigi.74456286']].map(l=>`<a href="${l[1]}">${l[0]}</a>`).join(''));

$('cards').innerHTML=PROJECTS.map(p=>`<article class="feat"><div class="vis">${ART[p.id]}</div><div class="ft"><div><h3><a href="#case-${p.id}">${p.name}</a></h3><p class="soft">${p.kind}</p><div class="btns"><a class="b p" href="#case-${p.id}" aria-label="Case study: ${p.name}">Case study</a>${p.links.map(l=>btn(...l)).join('')}</div></div><div><p>${p.text}</p><div class="nums">${p.nums.map(n=>`<div><b>${n[0]}</b><span>${n[1]}</span></div>`).join('')}</div>${p.id==='nat-htr'?'<small style="margin-top:16px">The drawing runs 50 times slower than the measured times.</small>':''}</div></div></article>`).join('');
$('badges').innerHTML=BADGES.map(b=>`<a href="https://www.credly.com/badges/${b[1]}"><img src="badges/${b[2]}" width="260" height="260" alt="${b[0]}"></a>`).join('');
$('more').innerHTML=MORE.map(m=>`<li class="m-${m[3]}">${ART[m[3]]}<div><h4 id="m-${m[3]}">${m[0]}</h4><p>${m[1]}</p><div class="meta"><span>${m[2]}</span>${m[4]?`<a href="https://github.com/amirbeigi-dev/${m[4]}" aria-describedby="m-${m[3]}">Code on GitHub</a>`:''}</div></div></li>`).join('');
$('hon').innerHTML=HONOURS.map(h=>`<li>${h[0]}<small>${h[1]}</small></li>`).join('');

// Rows are built once and hidden or shown, so they can slide into place.
$('clist').innerHTML=CERTS.map(c=>`<li><span data-raw dir="ltr">${c[4]?`<strong>${c[0]}</strong>`:c[0]}<small>${c[1]}${c[2]?', '+c[2]:''}</small></span><a href="https://www.coursera.org/account/accomplishments/${c[4]?'specialization':'verify'}/${c[3]}" aria-label="Verify ${c[0]}">Verify</a></li>`).join('');
const certs=()=>{const q=$('q').value.trim().toLowerCase().split(/\s+/),show=CERTS.map(c=>q.every(w=>(c[0]+' '+c[1]+' '+c[2]).toLowerCase().includes(w))),n=show.filter(Boolean).length;
 $('count').textContent=n===CERTS.length?t('36 certificates: 3 programmes and 33 courses'):n?t('{n} of 36 certificates',{n}):t('No certificate matches. Try a shorter word.');
 const set=()=>[...$('clist').children].forEach((l,i)=>l.hidden=!show[i]);window.regroup?regroup(set):set()};
$('count').dataset.raw='';$('q').addEventListener('input',certs);

const setup={
 'voice-action'(){const show=n=>{$('cmd').innerHTML=say(COMMANDS[n][2],'clamp(28px,4vw,46px)')+`<p style="margin-top:12px">Intent: ${COMMANDS[n][1]}</p>`;translate($('cmd'));[...$('pick').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===n))};
  $('pick').innerHTML=COMMANDS.map(c=>`<button type="button" class="b" lang="en" data-raw>${c[0]}</button>`).join('');[...$('pick').children].forEach((b,i)=>b.addEventListener('click',()=>show(i)));show(0)},
 'dera-joint'(){if(!$('q4'))return;const nf='<b><number-flow></number-flow></b>';$('q4').innerHTML=quad(nf,nf,nf,nf);translate($('q4'));const cells=[...$('q4').querySelectorAll('number-flow')];cells.forEach(c=>{c.locales={en:'en',fa:'fa-IR',tr:'tr'}[lang];c.format={style:'percent',minimumFractionDigits:1,maximumFractionDigits:1};c.transformTiming={duration:450,easing:'cubic-bezier(.22,1,.36,1)'}});
  const run=()=>{const d=$('pd').value/100,r=$('pr').value/100,k=$('rho').value/100;
   // Frechet bounds on the chance that both answers are right.
   const lo=Math.max(0,d+r-1),hi=Math.min(d,r),both=lo+(hi-lo)*k,harm=d-both,help=r-both,none=1-d-r+both;
   const direct=help,search=2*harm+.03;
   ['o1','o2','o3','pick2'].forEach(i=>$(i).dataset.raw='');$('o1').textContent=t($('pd').value+'%');$('o2').textContent=t($('pr').value+'%');$('o3').textContent=t(k.toFixed(2));
   [both,harm,help,none].forEach((v,i)=>cells[i].update(Math.max(0,v)));
   $('pick2').innerHTML=`<strong>${t(search<direct-1e-9?'Search first':'Answer directly')}</strong><br>${t('Expected loss: {a} without search, {b} with it',{a:direct.toFixed(2),b:search.toFixed(2)})}`};
  ['pd','pr','rho'].forEach(i=>$(i).addEventListener('input',run));run()}};

const route=()=>{const h=location.hash.slice(1),n=PROJECTS.findIndex(p=>'case-'+p.id===h);
 if(n<0){const was=$('home').hidden;$('home').hidden=false;$('case').hidden=true;document.title=t('Amirhossein Beigi');if(was&&h)$(h)?.scrollIntoView({behavior:'instant'});return}
 const p=PROJECTS[n],next=PROJECTS[(n+1)%PROJECTS.length];
 $('case').innerHTML=`<div class="top"><a class="back" href="#projects">← All projects</a><h1 tabindex="-1">${p.name}</h1><p>${p.lead}</p><p class="soft">${p.meta}</p>${p.links2?`<div class="btns">${p.links2.map(l=>btn(...l)).join('')}</div>`:''}</div><div>${p.blocks.map(b=>`<section class="blk"><h2>${b[0]}</h2><div>${b[1]}</div></section>`).join('')}<div class="btns">${btn('Next: '+next.name,'#case-'+next.id,1)}${btn('All projects','#projects')}</div></div>`;
 $('home').hidden=true;$('case').hidden=false;document.title=p.name+' | '+t('Amirhossein Beigi');translate($('case'));setup[p.id]?.();scrollTo({top:0,behavior:'instant'});$('case').querySelector('h1').focus({preventScroll:true});window.reveal?.($('case'))};
const setLang=l=>{lang=l;try{localStorage.setItem('lang',l)}catch{}
 document.documentElement.lang=l;document.documentElement.dir=l==='fa'?'rtl':'ltr';
 document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
 translate(document.body);certs()};
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{const y=scrollY;setLang(b.dataset.l);route();scrollTo({top:y,behavior:'instant'})}));
// Dark unless the visitor picks light, here or in the viewer they open the page with.
const quiet=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement,dark=()=>getComputedStyle(root).colorScheme==='dark';
const label=()=>$('mode').setAttribute('aria-checked',dark());
$('mode').addEventListener('click',()=>{const m=dark()?'light':'dark';const set=()=>{root.dataset.theme=m;label()};try{localStorage.setItem('theme',m)}catch{}
 // The new theme opens as a circle from the switch. Percentages, because pixel positions drift on scaled Windows displays.
 if(quiet||!document.startViewTransition)return set();const r=$('mode').getBoundingClientRect(),x=(r.left+r.width/2)/innerWidth*100,y=(r.top+r.height/2)/innerHeight*100;
 root.classList.add('swap');const v=document.startViewTransition(set);v.ready.then(()=>root.animate({clipPath:[`circle(0% at ${x}% ${y}%)`,`circle(150% at ${x}% ${y}%)`]},{duration:650,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::view-transition-new(root)'}),()=>{});v.finished.finally(()=>root.classList.remove('swap'))});
new MutationObserver(label).observe(root,{attributes:true,attributeFilter:['data-theme','lang']});
window.retranslate=translate;setLang(lang);route();label();
// The menu marks the section being read.
const secs=[...document.querySelectorAll('nav a')].map(a=>[a,$(a.hash.slice(1))]);
const mark=()=>{let on=null;if($('home').hidden)on=secs.find(([,e])=>e.id==='projects')[0];else{for(const [a,e] of secs)if(e.getBoundingClientRect().top<innerHeight*.4)on=a;if(scrollY>200&&innerHeight+scrollY>=root.scrollHeight-4)on=secs.at(-1)[0]}secs.forEach(([a])=>a===on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
addEventListener('scroll',mark,{passive:true});mark();
// Opening a project: its name travels from the card to the top of the case study, and back.
const title=id=>document.querySelector(`.feat a[href="#case-${id}"]`);let open=location.hash.startsWith('#case-')?location.hash.slice(6):'';
addEventListener('hashchange',()=>{const to=location.hash.startsWith('#case-')?location.hash.slice(6):'',was=open;open=to;
 if(!to&&!was||quiet||!document.startViewTransition){route();mark();return}
 const a=was?$('case').querySelector('h1'):title(to);if(a)a.style.viewTransitionName='project';
 const v=document.startViewTransition(()=>{if(a)a.style.viewTransitionName='';route();mark();const b=to?$('case').querySelector('h1'):title(was);if(b&&!(to&&was)){b.style.viewTransitionName='project';v2=b}});let v2;
 v.ready.catch(()=>{});v.finished.finally(()=>{if(v2)v2.style.viewTransitionName=''})});
// Drawings play once, when first seen.
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver'in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('go');io.unobserve(e.target)}}),{threshold:.2});
 document.querySelectorAll('.vis').forEach(v=>{v.classList.add('anim');io.observe(v);})}
}
