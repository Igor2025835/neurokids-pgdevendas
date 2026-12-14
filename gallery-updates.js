(()=>{
 const clips=[1,2,3].map(i=>({animated:true,src:`/assets/atividade-animada-${i}.webp`,gif:`/assets/atividade-animada-${i}.gif`,poster:`/assets/atividade-animada-${i}-poster.webp`,gallerySrc:`/assets/atividade-galeria-quadrada-${i}.webp`,galleryGif:`/assets/atividade-galeria-quadrada-${i}.gif`,galleryPoster:`/assets/atividade-galeria-quadrada-${i}-poster.webp`,alt:`Atividade em papel em movimento — ${i}`}));
 const pictureFor=(clip,lazy=false)=>{
  const picture=document.createElement('picture');picture.className='activity-motion';
  const source=document.createElement('source');source.type='image/webp';
  const image=document.createElement('img');image.alt=clip.alt;image.width=clip.square?448:320;image.height=clip.square?448:568;image.decoding='async';
  if(lazy){source.dataset.srcset=clip.src;image.dataset.animation=clip.gif;image.dataset.poster=clip.poster;image.src=clip.poster;image.loading='lazy';}
  else{source.srcset=clip.src;image.src=clip.gif;}
  picture.append(source,image);return picture;
 };
 const slider=document.querySelector('#GalleryThumbnails-content');
 const list=slider?.querySelector('.thumbnail-list');
 const current=document.querySelector('.local-gallery-main-image');
 if(list&&current){
  const seen=new Set();const photos=[...list.querySelectorAll('img')].map(image=>({src:image.getAttribute('src'),alt:image.alt})).filter(photo=>photo.src&&!seen.has(photo.src)&&seen.add(photo.src));
  const media=[];photos.forEach((photo,i)=>{media.push(photo);if(clips[i])media.push(clips[i]);});
  if(photos.length<clips.length)media.push(...clips.slice(photos.length));
  const display=document.createElement('div');display.className='main-gallery-display';current.replaceWith(display);
  const mediaDisplay=document.createElement('div');mediaDisplay.className='main-gallery-media';display.append(mediaDisplay);
  ['previous','next'].forEach(direction=>{const button=document.createElement('button');button.className='main-gallery-arrow';button.type='button';button.dataset.direction=direction;button.setAttribute('aria-label',direction==='previous'?'Imagem anterior':'Imagem seguinte');button.innerHTML='<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="'+(direction==='previous'?'m14 6-6 6 6 6':'m10 6 6 6-6 6')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';display.append(button);});
  const controls=[];let selected=0;
  slider.querySelectorAll('.slider-button').forEach(button=>button.remove());
  const show=index=>{
   selected=index;const item=media[index];
   if(item.animated)mediaDisplay.replaceChildren(pictureFor({...item,src:item.gallerySrc,gif:item.galleryGif,poster:item.galleryPoster,square:true}));
   else{const image=document.createElement('img');image.className='local-gallery-main-image';image.src=item.src;image.alt=item.alt;image.width=900;image.height=900;image.decoding='async';mediaDisplay.replaceChildren(image);}
   controls.forEach((button,i)=>{button.classList.toggle('local-selected',i===index);button.setAttribute('aria-current',String(i===index));});
   const button=controls[index];if(button){const left=button.parentElement.offsetLeft-list.offsetLeft;list.scrollTo({left:Math.max(0,left-list.clientWidth/2+button.offsetWidth/2),behavior:'smooth'});}
   slider.querySelectorAll('.slider-button').forEach(button=>{button.disabled=false;});
  };
  list.replaceChildren();
  media.forEach((item,i)=>{
   const li=document.createElement('li');li.className='thumbnail-list__item slider__slide';
   const button=document.createElement('button');button.type='button';button.className='thumbnail main-gallery-thumb';button.dataset.galleryIndex=i;button.setAttribute('aria-label',`${item.animated?'Ver animação':'Ver imagem'} ${i+1}`);
   const image=document.createElement('img');image.src=item.galleryPoster||item.poster||item.src;image.alt='';image.width=74;image.height=74;image.loading='lazy';image.decoding='async';button.append(image);
   if(item.animated){const badge=document.createElement('span');badge.className='gallery-motion-badge';badge.textContent='▶';badge.setAttribute('aria-hidden','true');button.append(badge);}
   controls.push(button);li.append(button);list.append(li);
  });
  // Capture once before the legacy delegates, including clicks on button padding.
  window.addEventListener('click',event=>{
   const thumb=event.target.closest?.('.main-gallery-thumb');
   const arrow=event.target.closest?.('.main-gallery-arrow');
   if(!thumb&&!arrow)return;
   event.preventDefault();event.stopImmediatePropagation();
   show(thumb?Number(thumb.dataset.galleryIndex):(selected+(arrow.dataset.direction==='previous'?-1:1)+media.length)%media.length);
  },true);
  show(0);
 }
 const benefitFrame=document.querySelector('.faq-access-benefits');
 if(benefitFrame){
  const icons=document.createElement('div');icons.className='faq-access-benefits__icons';
  while(benefitFrame.firstChild)icons.append(benefitFrame.firstChild);
  const videos=document.createElement('div');videos.className='faq-access-benefits__videos';
  [51,65,46].forEach((number,i)=>{
   const video=document.createElement('video');video.dataset.src=`/assets/beneficio-atividade-${number}.mp4`;video.poster=`/assets/beneficio-atividade-${number}.jpg`;
   video.loop=true;video.muted=true;video.defaultMuted=true;video.autoplay=true;video.playsInline=true;video.preload='none';video.width=360;video.height=640;
   video.setAttribute('muted','');video.setAttribute('playsinline','');video.setAttribute('aria-label',`Demonstração de atividade em papel ${i+1}`);
   videos.append(video);
  });
  const heading=document.createElement('header');heading.className='faq-access-benefits__heading';heading.innerHTML='<span>Aprender longe dos ecrãs</span><h3>Pequenos momentos, grandes descobertas</h3><p>Em papel, ao ritmo de cada criança.</p>';
  benefitFrame.append(heading,videos,icons);
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   const video=entry.target;video.dataset.visible=String(entry.isIntersecting);
   if(entry.isIntersecting&&!document.hidden){if(!video.getAttribute('src'))video.src=video.dataset.src;video.play().catch(()=>{});}else video.pause();
  }),{threshold:0.15});
  videos.querySelectorAll('video').forEach(video=>observer.observe(video));
  document.addEventListener('visibilitychange',()=>videos.querySelectorAll('video').forEach(video=>{if(document.hidden)video.pause();else if(video.dataset.visible==='true')video.play().catch(()=>{});}));
 }
 const track=document.querySelector('.v2-stories-track');
 if(track){
  const photos=[...track.children];
  const comments=[
   'Agora é ela que pede para fazer as fichas todos os dias.',
   'Deixei de ser a mãe do “desliga isso”. Dizia-o dez vezes por dia, sem nada para dar em troca. Agora é ele que vai buscar a ficha e às 19h estamos mais tranquilos.',
   'Agora ela está mais calma, mais confiante e orgulhosa de si.',
   'Ficou vinte minutos sentado. Antes não aguentava dois.'
  ];
  track.classList.add('stories-with-comments');
  const profileNames=['Ana M.','Catarina F.','Sofia R.','Marta S.'];
  photos.forEach((card,i)=>{
   const copy=card.querySelector('.v2-story-copy');if(!copy||!comments[i])return;
   copy.replaceChildren();copy.classList.add('story-family-review');
   const profile=document.createElement('div');profile.className='story-family-review__profile';
   const avatar=document.createElement('img');avatar.src=`/assets/perfil-comentario-${i+1}.webp`;avatar.alt='Retrato ilustrativo';avatar.width=42;avatar.height=42;avatar.loading='lazy';
   const label=document.createElement('span');label.className='story-family-review__name';label.textContent=profileNames[i];
   const note=document.createElement('small');note.textContent='Nome e retrato ilustrativos';
   const identity=document.createElement('div');identity.append(label,note);profile.append(avatar,identity);
   const stars=document.createElement('span');stars.className='story-family-review__stars';stars.textContent='★★★★★';stars.setAttribute('aria-label','5 estrelas');
   const quote=document.createElement('blockquote');quote.textContent='«'+comments[i]+'»';copy.append(stars,quote,profile);
  });
  clips.forEach((clip,i)=>{
   const card=document.createElement('article');card.className='v2-story v2-story--motion';card.append(pictureFor(clip,true));
   const copy=document.createElement('div');copy.className='v2-story-copy';const title=document.createElement('h3');title.textContent='Aprender a brincar, em movimento';copy.append(title);card.append(copy);
   (photos[i]||track.lastElementChild).after(card);
  });
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   const picture=entry.target;const source=picture.querySelector('source');const image=picture.querySelector('img');
   if(entry.isIntersecting){source.srcset=source.dataset.srcset;image.src=image.dataset.animation;}
   else{source.removeAttribute('srcset');image.src=image.dataset.poster;}
  }),{threshold:0.05});
  const originals=[...track.children];
  const duplicates=originals.map(card=>{const clone=card.cloneNode(true);clone.setAttribute('aria-hidden','true');clone.inert=true;track.append(clone);return clone;});
  track.classList.add('stories-auto-loop');
  track.querySelectorAll('.activity-motion').forEach(picture=>observer.observe(picture));
  let frame=0,lastTime=0,visible=false,held=false,resumeAfter=0,position=0;
  const tick=time=>{
   frame=0;
   if(!visible||document.hidden){lastTime=0;return;}
   if(lastTime&&!held&&time>resumeAfter){
    const span=duplicates[0].offsetLeft-originals[0].offsetLeft;
    if(span>0){position=(position+Math.min(time-lastTime,64)*0.026)%span;track.scrollLeft=position;}
   }else position=track.scrollLeft;
   lastTime=time;frame=requestAnimationFrame(tick);
  };
  const start=()=>{if(visible&&!document.hidden&&!frame){lastTime=0;frame=requestAnimationFrame(tick);}};
  const pause=()=>{resumeAfter=performance.now()+3500;};
  track.addEventListener('pointerdown',()=>{held=true;pause();},{passive:true});
  window.addEventListener('pointerup',()=>{held=false;pause();},{passive:true});
  track.addEventListener('pointercancel',()=>{held=false;pause();},{passive:true});
  track.addEventListener('wheel',pause,{passive:true});
  const visibility=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else{cancelAnimationFrame(frame);frame=0;lastTime=0;}},{threshold:0});
  visibility.observe(track);document.addEventListener('visibilitychange',start);
 }
})();
