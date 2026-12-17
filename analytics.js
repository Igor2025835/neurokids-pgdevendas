(() => {
 'use strict';
 if(navigator.doNotTrack==='1'||navigator.globalPrivacyControl)return;
 const variant=/^\/2\/?$|version-2\.html$/.test(location.pathname)?'2':'principal',key='mentes-analytics-v1:'+variant;
 const storage={get(){try{return JSON.parse(sessionStorage.getItem(key));}catch{return null;}},set(value){try{sessionStorage.setItem(key,JSON.stringify(value));}catch{}}};
 const source=()=>{const s=(new URLSearchParams(location.search).get('utm_source')||'').toLowerCase();if(/^(fb|facebook|meta)$/.test(s))return'facebook';if(/^(ig|instagram)$/.test(s))return'instagram';if(/^(google|adwords)$/.test(s))return'google';if(/^(tt|tiktok)$/.test(s))return'tiktok';try{const h=new URL(document.referrer).hostname;if(h===location.hostname)return'direto';for(const id of ['facebook','instagram','google','tiktok'])if(h.includes(id+'.'))return id;return'outro';}catch{return s?'outro':'direto';}};
 let saved=storage.get(),token=saved?.expiresAt>Date.now()?saved.token:null,expiresAt=saved?.expiresAt||0;
 let state=token?saved.record:{seq:0,variant,device:/iPad|Tablet/i.test(navigator.userAgent)?'tablet':/Mobi|Android/i.test(navigator.userAgent)?'mobile':'desktop',source:source(),pageViews:0,sections:[],lastSection:null,ctas:{},ctaViews:[],closed:false,engagedMs:0,depth:0};
 if(state.pageViews>=100)return;state.pageViews++;state.closed=false;
 let dirty=true,timer,disabled=false,last=performance.now(),busy=false;
 const add=(list,value)=>{if(!list.includes(value))list.push(value);};
 const save=()=>storage.set({token,expiresAt,record:state});
 const sample=()=>{const now=performance.now();if(!document.hidden)state.engagedMs=Math.min(86400000,state.engagedMs+Math.round(Math.min(now-last,30000)));last=now;};
 const schedule=()=>{dirty=true;save();clearTimeout(timer);timer=setTimeout(()=>flush(),1500);};
 async function flush(beacon=false){
  clearTimeout(timer);if(disabled||!token||!dirty||busy&&!beacon)return;sample();dirty=false;state.seq=Math.min(10000,state.seq+1);save();
  const body=JSON.stringify({token,record:state});
  if(beacon&&navigator.sendBeacon?.('/api/metrics',new Blob([body],{type:'application/json'})))return;
  busy=true;try{const r=await fetch('/api/metrics',{method:'POST',headers:{'Content-Type':'application/json'},body,credentials:'same-origin',keepalive:true});const data=await r.json();if(data.disabled){disabled=true;try{sessionStorage.removeItem(key);}catch{}}else if(!r.ok)dirty=true;}catch{dirty=true;}finally{busy=false;}
 }
 const sections=[['media-gallery,.hero-media','galeria'],['.product__title','introducao'],['.offer-frame','planos'],['#garantia','garantia'],['.faq-list','faq'],['.faq-access-benefits','demonstracoes'],['.learning-panel--included','conteudo'],['.v2-stories','historias'],['.main-why-band,.learning-panel--why','diferenciais'],['.imagine-section','beneficios'],['.v2-timeline','rotina'],['.local-offer-panel','extras'],['.main-compact-benefits','resumo'],['.main-site-footer','rodape']].map(([selector,id])=>({element:document.querySelector(selector),id})).filter(x=>x.element);
 const observe=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){const section=sections.find(x=>x.element===entry.target);add(state.sections,section.id);schedule();}},{threshold:0,rootMargin:'-10% 0px -20% 0px'});sections.forEach(x=>observe.observe(x.element));
 function position(){const middle=innerHeight*.45,visible=sections.map(x=>({...x,rect:x.element.getBoundingClientRect()})).filter(x=>x.rect.bottom>0&&x.rect.top<innerHeight);if(visible.length){visible.sort((a,b)=>Math.abs(a.rect.top-middle)-Math.abs(b.rect.top-middle));state.lastSection=visible[0].id;}state.depth=Math.max(state.depth,Math.min(100,Math.round((scrollY+innerHeight)/Math.max(1,document.documentElement.scrollHeight)*100)));}
 let scrollFrame=false;window.addEventListener('scroll',()=>{if(scrollFrame)return;scrollFrame=true;requestAnimationFrame(()=>{scrollFrame=false;position();schedule();});},{passive:true});position();
 function ctaId(el){if(el.matches('.main-gallery-arrow,.main-gallery-thumb'))return'galeria';if(el.matches('.faq-item summary'))return'faq';if(el.matches('.sticky-access__button'))return'fixo';if(el.matches('.main-plan-button'))return el.closest('.plan-card')?.querySelector('.plan-choice')?.value==='1'?'completo':'base';if(el.matches('.offer-button'))return document.querySelector('.plan-choice:checked')?.value==='1'?'completo':'base';return null;}
 const buttonSelector='.main-plan-button,.offer-button,.sticky-access__button,.main-gallery-arrow,.main-gallery-thumb,.faq-item summary';
 const ctas=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){const id=ctaId(entry.target);if(id){add(state.ctaViews,id);schedule();}}},{threshold:.3});document.querySelectorAll(buttonSelector).forEach(el=>ctas.observe(el));
 window.addEventListener('click',event=>{const el=event.target.closest?.(buttonSelector);if(!el)return;const id=ctaId(el);if(!id)return;state.ctas[id]=Math.min(100,(state.ctas[id]||0)+1);add(state.ctaViews,id);
  const link=el.closest('a');let checkout=false;try{const url=new URL(link?.href||'',location.href);checkout=!link?.getAttribute('href')?.startsWith('#')&&/^https?:$/.test(url.protocol)&&/(^|\.)(hotmart\.com|kiwify\.com(?:\.br)?|kirvano\.com|perfectpay\.com\.br|ticto\.(com\.br|app)|cakto\.com\.br|greenn\.com\.br|eduzz\.com|monetizze\.com\.br|braip\.com|hub\.la|tmb\.com\.br|tmbeducacao\.com\.br)$/.test(url.hostname);}catch{}
  if(checkout){state.ctas.checkout=Math.min(100,(state.ctas.checkout||0)+1);window.fbq?.('track','InitiateCheckout',{content_name:'Mentes Despertas',content_category:id});}dirty=true;flush(true);
 },true);
 document.addEventListener('visibilitychange',()=>{sample();if(document.hidden){dirty=true;flush(true);}else{last=performance.now();schedule();}});
 window.addEventListener('pagehide',()=>{sample();state.closed=true;dirty=true;flush(true);});window.addEventListener('pageshow',event=>{if(event.persisted){state.closed=false;last=performance.now();schedule();}});
 setInterval(()=>{if(!document.hidden){sample();position();schedule();}},15000);
 async function start(){try{const r=await fetch('/api/metrics?action=session',{method:'POST',credentials:'same-origin'});const data=await r.json();if(!r.ok||data.disabled){disabled=true;return;}if(!token){token=data.token;expiresAt=data.expiresAt;}save();flush();}catch{disabled=true;}}
 start();
})();

