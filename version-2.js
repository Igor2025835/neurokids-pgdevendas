(()=>{
'use strict';
const gallery=document.querySelector('.hero-media'),stage=document.querySelector('#gallery-stage'),dots=document.querySelector('.gallery-dots');
const items=[{src:'hero-v2-leve.webp',alt:'Mais de 100 atividades de concentração'},...Array.from({length:3},(_,i)=>[{src:`atividade-galeria-quadrada-${i+1}.webp`,poster:`atividade-galeria-quadrada-${i+1}-poster.webp`,alt:`Atividades em movimento — ${i+1}`},{src:['incluido-v2-leve.webp','familias-v2-leve.webp','emocional-v2-leve.webp'][i],alt:['Exemplos das atividades incluídas','Atividades em família','Concentração e inteligência emocional'][i]}]).flat()];
let selected=0,touchStart=null;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const buttons=items.map((item,i)=>{const b=document.createElement('button');b.className='main-gallery-thumb';b.type='button';b.setAttribute('aria-label',`Mostrar ${item.poster?'vídeo':'imagem'} ${i+1}`);b.addEventListener('click',()=>show(i));dots.append(b);return b;});
function show(index){selected=(index+items.length)%items.length;const item=items[selected],image=new Image();image.src='/assets/'+(reduced.matches&&item.poster?item.poster:item.src);image.alt=item.alt;image.width=image.height=900;image.decoding='async';if(!selected)image.fetchPriority='high';stage.replaceChildren(image);buttons.forEach((b,i)=>b.setAttribute('aria-current',String(i===selected)));}
gallery.querySelector('.previous').addEventListener('click',()=>show(selected-1));gallery.querySelector('.next').addEventListener('click',()=>show(selected+1));
gallery.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();show(selected+1);}if(event.key==='ArrowLeft'){event.preventDefault();show(selected-1);}});
stage.addEventListener('touchstart',event=>{touchStart=event.changedTouches[0].clientX;},{passive:true});stage.addEventListener('touchend',event=>{if(touchStart===null)return;const dx=event.changedTouches[0].clientX-touchStart;if(Math.abs(dx)>45)show(selected+(dx<0?1:-1));touchStart=null;},{passive:true});show(0);
document.querySelectorAll('[data-checkout]').forEach(link=>window.setOfferPlan(link,link.dataset.plan));
const videos=[...document.querySelectorAll('video[data-src]')],visibility=new Map();
function updateVideo(video,visible){visibility.set(video,visible);if(visible&&!video.getAttribute('src'))video.src=video.dataset.src;if(!visible||document.hidden||reduced.matches){video.pause();return;}if(!video.getAttribute('src'))video.src=video.dataset.src;video.play().catch(()=>{});}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>updateVideo(e.target,e.isIntersecting)),{threshold:.2});videos.forEach(video=>observer.observe(video));
document.addEventListener('visibilitychange',()=>videos.forEach(video=>updateVideo(video,visibility.get(video))));
const sticky=document.querySelector('.sticky-access'),hero=document.querySelector('.hero'),offer=document.querySelector('#oferta');let queued=false;
function updateSticky(){queued=false;const rect=offer.getBoundingClientRect();sticky.hidden=hero.getBoundingClientRect().bottom>0||(rect.top<innerHeight&&rect.bottom>0);}
window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateSticky);}},{passive:true});window.addEventListener('resize',updateSticky);updateSticky();document.querySelector('#year').textContent=new Date().getFullYear();
})();

