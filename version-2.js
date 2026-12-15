(()=>{
'use strict';
document.querySelectorAll('[data-checkout]').forEach(link=>window.setOfferPlan(link,link.dataset.plan));
const videos=[...document.querySelectorAll('video[data-src]')],visibility=new Map();
function updateVideo(video,visible){visibility.set(video,visible);video.muted=true;video.controls=false;if(visible&&!video.getAttribute('src'))video.src=video.dataset.src;if(!visible||document.hidden){video.pause();return;}video.play().catch(()=>{});}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>updateVideo(e.target,e.isIntersecting)),{threshold:.15});videos.forEach(video=>observer.observe(video));
document.addEventListener('visibilitychange',()=>videos.forEach(video=>updateVideo(video,visibility.get(video))));
const sticky=document.querySelector('.sticky-access'),hero=document.querySelector('.hero'),offer=document.querySelector('#oferta');let queued=false;
function updateSticky(){queued=false;const rect=offer.getBoundingClientRect();sticky.hidden=hero.getBoundingClientRect().bottom>0||(rect.top<innerHeight&&rect.bottom>0);}
window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateSticky);}},{passive:true});window.addEventListener('resize',updateSticky);updateSticky();document.querySelector('#year').textContent=new Date().getFullYear();
})();
