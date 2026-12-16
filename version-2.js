(()=>{
'use strict';
const localDate=document.querySelector('#offer-local-date'),dayClock=document.querySelector('#day-countdown');
function updateDayClock(){const now=new Date(),end=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);const seconds=Math.max(0,Math.floor((end-now)/1000));if(localDate){localDate.textContent=new Intl.DateTimeFormat('pt-PT',{day:'2-digit',month:'2-digit',year:'numeric'}).format(now);localDate.dateTime=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');}if(dayClock)dayClock.textContent=[Math.floor(seconds/3600),Math.floor(seconds%3600/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');}
updateDayClock();setInterval(updateDayClock,1000);

document.querySelectorAll('[data-checkout]').forEach(link=>window.setOfferPlan(link,link.dataset.plan));
const videos=[...document.querySelectorAll('video[data-src]')],visibility=new Map();
function updateVideo(video,visible){visibility.set(video,visible);video.muted=true;video.controls=false;if(visible&&!video.getAttribute('src'))video.src=video.dataset.src;if(!visible||document.hidden){video.pause();return;}video.play().catch(()=>{});}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>updateVideo(e.target,e.isIntersecting)),{threshold:.15});videos.forEach(video=>observer.observe(video));
document.addEventListener('visibilitychange',()=>videos.forEach(video=>updateVideo(video,visibility.get(video))));
const carousel=document.querySelector('.sample-carousel--loop');
if(carousel){new IntersectionObserver(entries=>carousel.classList.toggle('is-visible',entries[0].isIntersecting),{threshold:0}).observe(carousel);}
const stories=document.querySelector('.stories-track');
if(stories){const group=document.createElement('div');group.className='stories-group';group.append(...stories.children);const duplicate=group.cloneNode(true);duplicate.setAttribute('aria-hidden','true');duplicate.querySelectorAll('img').forEach(image=>image.alt='');const belt=document.createElement('div');belt.className='stories-belt';belt.append(group,duplicate);stories.replaceChildren(belt);stories.classList.add('stories-loop');new IntersectionObserver(entries=>stories.classList.toggle('is-visible',entries[0].isIntersecting),{threshold:0}).observe(stories);}
const frame=document.querySelector('[data-preview-src]');let previewVisible=false;
function sendPreview(){if(frame?.getAttribute('src'))frame.contentWindow?.postMessage({type:'mentes-preview-state',visible:previewVisible&&!document.hidden,paused:false},location.origin);}
if(frame){new IntersectionObserver(entries=>{previewVisible=entries[0].isIntersecting;if(previewVisible&&!frame.getAttribute('src'))frame.src=frame.dataset.previewSrc;sendPreview();},{threshold:.1}).observe(frame);frame.addEventListener('load',sendPreview);window.addEventListener('message',event=>{if(event.origin===location.origin&&event.source===frame.contentWindow&&event.data?.type==='mentes-preview-ready')sendPreview();});document.addEventListener('visibilitychange',sendPreview);}
const sticky=document.querySelector('.sticky-access'),hero=document.querySelector('.hero'),offer=document.querySelector('#oferta');let queued=false;
function updateSticky(){queued=false;const rect=offer.getBoundingClientRect();sticky.hidden=hero.getBoundingClientRect().bottom>0||(rect.top<innerHeight&&rect.bottom>0);}
window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateSticky);}},{passive:true});window.addEventListener('resize',updateSticky);updateSticky();document.querySelector('#year').textContent=new Date().getFullYear();
})();
