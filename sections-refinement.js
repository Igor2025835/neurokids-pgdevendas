(()=>{
 const normalise=text=>text.replace(/\s+/g,' ').trim();
 document.querySelectorAll('main h2').forEach(title=>{if(title.textContent.trim())title.classList.add('section-title');});
 document.querySelectorAll('.comparison-table__logo,.comparison-table__others').forEach(cell=>{const text=normalise(cell.textContent);if(!/^(Com|Sem) uma rotina de atividades$/.test(text))return;const first=document.createElement('span');first.textContent=text.startsWith('Com')?'Com uma rotina':'Sem uma rotina';const second=document.createElement('span');second.textContent='de atividades';cell.replaceChildren(first,document.createTextNode(' '),second);});
 const imagine=document.querySelector('main .rich-text__text')?.closest('.content-section');
 if(imagine){
  imagine.querySelectorAll('.rich-text__text h4').forEach(point=>{point.innerHTML=point.innerHTML.replace(/^\s*-\s*/,'');});
  const previous=normalise(imagine.innerText);const heading=[...imagine.querySelectorAll('h2')].find(node=>node.textContent.trim());const points=[...imagine.querySelectorAll('h4')].filter(node=>node.textContent.trim());
  const icons=['<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>','<path d="M12 5v15M3 4c4-1 6 0 9 2 3-2 5-3 9-2v14c-4-1-6 0-9 2-3-2-5-3-9-2Z"/>','<path d="M20 5c-2-2-5-1-8 2-3-3-6-4-8-2-4 4 1 10 8 15 7-5 12-11 8-15Z"/>','<path d="M9 18h6m-5 3h4M8 14c-5-5-2-12 4-12s9 7 4 12c-1 1-1 2-1 3H9c0-1 0-2-1-3Z"/>','<path d="M5 20C0 8 10 3 21 3c0 12-4 18-12 15M5 20 17 8"/>','<path d="M9 3h6v5c5-3 6 5 0 3v5h-5c3 5-5 6-3 0H3V9h5C5 4 13 3 9 3Z"/>'];
  if(heading&&points.length){const inner=document.createElement('div');inner.className='imagine-inner';const header=document.createElement('header');header.className='imagine-heading';header.append(heading);const grid=document.createElement('div');grid.className='imagine-grid';points.slice(0,-1).forEach((point,i)=>{const card=document.createElement('article');card.className='imagine-card';const icon=document.createElement('span');icon.className='imagine-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+icons[i%icons.length]+'</svg>';card.append(icon,point);grid.append(card);});const closing=document.createElement('div');closing.className='imagine-closing';closing.append(points.at(-1));inner.append(header,grid,closing);imagine.replaceChildren(inner);imagine.classList.add('imagine-section');imagine.dataset.copyPreserved=String(previous===normalise(imagine.innerText));}
 }

 const closingStatement=document.querySelector('.imagine-closing');
 const activityGif=document.querySelector('.product__media img[src*="/assets/rotina-v2.png"], .product__media img[src*="DEFF.gif"]');
 if(closingStatement&&activityGif){const figure=document.createElement('figure');figure.className='imagine-demo';const image=activityGif.cloneNode();image.removeAttribute('id');image.removeAttribute('srcset');image.removeAttribute('sizes');image.alt='Demonstração das atividades de coordenação e atenção';image.loading='eager';figure.append(image);closingStatement.before(figure);}

 function refreshLearningSection(suffix,kind){
  const imageSections=[...document.querySelectorAll('main .image-with-text')].map(node=>node.closest('.content-section')).filter(Boolean);
  const section=imageSections[kind==='why'?0:1];if(!section)return;
  const previous=normalise(section.innerText);
  const heading=section.querySelector('h2');const grid=section.querySelector('.image-with-text__grid');const copy=section.querySelector('.image-with-text__text');
  if(!heading||!grid||!copy)return;
  section.classList.add('learning-panel','learning-panel--'+kind);
  const header=document.createElement('header');header.className='learning-panel__header';header.append(heading);section.prepend(header);
  grid.classList.add('learning-panel__layout');
  [...copy.querySelectorAll('h4')].forEach(block=>{
   const lines=block.innerText.split(/\n+/).map(text=>text.trim()).filter(Boolean);
   if(lines.length>2){
    const list=document.createElement('ul');list.className='learning-feature-list';
    lines.forEach(line=>{const item=document.createElement('li');const split=line.indexOf(' ');const icon=document.createElement('span');icon.className='learning-feature-icon';icon.textContent=line.slice(0,split);const text=document.createElement('span');text.className='learning-feature-copy';text.textContent=line.slice(split+1);item.append(icon,document.createTextNode(' '),text);list.append(item);});block.replaceWith(list);
   }else if(kind==='why'){block.classList.add('learning-note');}
   else if(block.textContent.includes('✨')){block.classList.add('learning-bonus');}
   else{block.classList.add('learning-intro');}
  });
  if(kind==='included'){
   const delivery=[...copy.querySelectorAll('h4')].filter(block=>/^(Programa digital|Atividades explicadas|Não é enviado)/.test(block.textContent.trim()));
   const deliveryIcons=['<path d="M12 3v12m-4-4 4 4 4-4M5 16v5h14v-5"/>','<path d="m4 7 2 2 4-4m2 2h8M4 15l2 2 4-4m2 2h8M12 21h8"/>','<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6m-6 4h3"/>'];
   const badges=document.createElement('div');badges.className='learning-delivery';delivery.forEach((block,index)=>{const icon=document.createElement('span');icon.className='learning-delivery__icon';icon.setAttribute('aria-hidden','true');icon.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+deliveryIcons[index]+'</svg>';const text=document.createElement('span');text.textContent=block.textContent;block.replaceChildren(icon,text);badges.append(block);});copy.append(badges);
  }
  section.dataset.copyPreserved=String(previous===normalise(section.innerText));
 }
 refreshLearningSection('__image_with_text_ULJrqQ','why');
 refreshLearningSection('__image_with_text_rj4pfQ','included');

 const imageSections=[...document.querySelectorAll('main .image-with-text')].map(node=>node.closest('.content-section')).filter(Boolean);
 imageSections.at(-1)?.classList.add('local-offer-panel');
 document.querySelector('main ul.icon-bar-slider')?.closest('.content-section')?.classList.add('local-benefit-slider');
 const sectionByHeading=phrase=>[...document.querySelectorAll('main h2')].find(node=>normalise(node.textContent).toLowerCase().includes(phrase.toLowerCase()))?.closest('.content-section');
 sectionByHeading('Antes e depois')?.classList.add('local-comparison-title');
 document.querySelector('main .comparison-table')?.closest('.content-section')?.classList.add('local-comparison-table');
 sectionByHeading('O que dizem outros pais')?.classList.add('local-reviews-title');
 sectionByHeading('PORQUÊ ESCOLHER')?.classList.add('local-benefit-title');
 const guaranteeHeading=[...document.querySelectorAll('main h2')].find(node=>normalise(node.textContent).includes('Garantia de total tranquilidade'));
 guaranteeHeading?.closest('.content-section')?.classList.add('local-guarantee-panel');

 const originalList=document.querySelector('main .multicolumn-list');
 const reviewSection=originalList?.closest('.content-section');
 if(reviewSection&&originalList){
  const slider=originalList.closest('slider-component');
  const marquee=document.createElement('div');marquee.className='reviews-marquee';marquee.setAttribute('aria-label','Avaliações de famílias');marquee.setAttribute('aria-live','off');
  const track=document.createElement('div');track.className='reviews-track';
  const group=document.createElement('ul');group.className='reviews-group';group.setAttribute('role','list');
  [...originalList.children].forEach(card=>{card.className='reviews-card';card.removeAttribute('id');group.append(card);});
  const duplicate=group.cloneNode(true);duplicate.setAttribute('aria-hidden','true');duplicate.querySelectorAll('[id]').forEach(node=>node.removeAttribute('id'));duplicate.querySelectorAll('a,button,input,[tabindex]').forEach(node=>node.setAttribute('tabindex','-1'));
  track.append(group,duplicate);marquee.append(track);slider.replaceWith(marquee);
  reviewSection.classList.add('reviews-section-auto');reviewSection.querySelectorAll('.slider-buttons,.slider-button').forEach(control=>control.remove());
 }

 [...document.querySelectorAll('main > .content-section')].forEach(section=>{
  const hasContent=!!section.querySelector('img,video,svg,table,button,a,input,details,ul,ol,form,.image-with-text,.multicolumn-list,.icon-bar-slider');
  if(!normalise(section.innerText||'')&&!hasContent)section.remove();
 });
})();
