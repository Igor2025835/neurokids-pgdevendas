(()=>{
 const title=document.querySelector('.product__title');
 if(title){const rating=document.createElement('div');rating.className='hero-ratings';rating.setAttribute('aria-label','Classificação de 4,9 em 5, com 14.387 avaliações');rating.innerHTML='<span class="rating-stars" aria-hidden="true"><span>★★★★★</span><span class="rating-stars__fill">★★★★★</span></span><strong>4,9<span>/5</span></strong><span class="rating-count">14.387 avaliações</span>';title.after(rating);}
 const heading=document.querySelector('.nk-head');
 if(heading){const arc=document.createElement('div');arc.className='offer-stars-arc';arc.setAttribute('aria-hidden','true');arc.innerHTML='<span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>';heading.before(arc);}
 const syncGalleryArrows=()=>document.querySelectorAll('.thumbnail-slider').forEach(slider=>{const list=slider.querySelector('.thumbnail-list');if(!list)return;const previous=slider.querySelector('button[name="previous"]');const next=slider.querySelector('button[name="next"]');if(previous)previous.disabled=list.scrollLeft<=1;if(next)next.disabled=list.scrollLeft>=list.scrollWidth-list.clientWidth-1;});
 document.addEventListener('scroll',event=>{if(event.target.matches?.('.thumbnail-list'))syncGalleryArrows();},{capture:true,passive:true});window.addEventListener('resize',syncGalleryArrows);window.addEventListener('load',syncGalleryArrows,{once:true});syncGalleryArrows();
 const benefits=document.querySelector('.benefits-row');
 if(!benefits)return;
 const sticky=document.createElement('aside');sticky.className='sticky-access';sticky.setAttribute('aria-label','Acesso aos conjuntos de atividades');sticky.innerHTML='<div class="sticky-access__ribbon">Pagamento único · Acesso vitalício</div><div class="sticky-access__inner"><div class="sticky-access__price"><span>A partir de</span><strong>7,90 €</strong></div><img class="sticky-access__thumb" src="/assets/emocional-v2.png" alt="Conjunto de concentração e inteligência emocional" width="74" height="68"><a class="sticky-access__button" href="#oferta">VER CONJUNTOS</a></div>';sticky.querySelector('a').href=window.offerDestination||'#oferta';sticky.hidden=true;document.body.append(sticky);
 sticky.querySelector('a').href='#oferta';
 const update=()=>{const visible=benefits.getBoundingClientRect().bottom<=0;sticky.hidden=!visible;document.body.classList.toggle('has-sticky-access',visible);if(visible)document.documentElement.style.setProperty('--sticky-access-height',sticky.offsetHeight+'px');};
 const observer=new IntersectionObserver(update,{threshold:0});observer.observe(benefits);
 let queued=false;const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;update();});};
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);window.addEventListener('load',update,{once:true});update();
})();
