(()=>{
document.querySelector('footer')?.remove();
document.querySelector('#kaching-cart-confetti')?.remove();
document.title='+100 atividades | Atenção, concentração e aprendizagem';
const galleryRoot=document.querySelector('#GalleryViewer-content');
if(galleryRoot){
 const mediaList=galleryRoot.querySelector('.product__media-list');
 const mainImage=document.createElement('img');
 mainImage.className='local-gallery-main-image';
 mainImage.src='/assets/hero-v2.png';
 mainImage.alt='Concentração — mais de 100 atividades para aprender a brincar';
 mainImage.loading='eager';
 galleryRoot.prepend(mainImage);
 if(mediaList)mediaList.style.display='none';
 document.addEventListener('click',event=>{const thumb=event.target.closest?.('.thumbnail-list img');if(thumb)mainImage.src=thumb.currentSrc||thumb.src;});
}
const hero=document.querySelector('[id^="ProductInfo-"]');
document.querySelectorAll('footer .newsletter-form').forEach(form=>{const block=form.closest('.footer-block');if(block){block.remove();return;}const intro=form.previousElementSibling;if(intro&&/newsletter/i.test(intro.textContent))intro.remove();form.remove();});
document.querySelectorAll('footer .footer-block--newsletter').forEach(block=>block.remove());
document.querySelector('#cart-icon-bubble')?.remove();
document.querySelectorAll('a,button').forEach(button=>{if(!/adicionar ao carrinho/i.test(button.textContent))return;button.classList.add('offer-button');button.textContent='OBTER ACESSO IMEDIATO';button.dataset.plan='completo';if(button.tagName==='A')button.href=window.offerDestination||'#oferta';if(!window.offerDestination)button.setAttribute('aria-disabled','true');});
document.querySelector('.nk')?.setAttribute('id','oferta');
document.querySelector('.nk')?.setAttribute('role','radiogroup');
document.querySelector('.nk')?.setAttribute('aria-label','Escolhe o teu conjunto de atividades');
document.querySelectorAll('.nk-card').forEach((card,i)=>{const input=document.createElement('input');input.type='radio';input.name='activity-package';input.value=String(i);input.className='nk-choice';input.checked=card.classList.contains('on');input.setAttribute('aria-label',i?'Concentração + Inteligência emocional — 11,90 €':'Concentração — 7,90 €');card.querySelector('.nk-dot')?.replaceWith(input);const label=document.createElement('label');label.className=card.className;while(card.firstChild)label.append(card.firstChild);card.replaceWith(label);});
document.querySelector('#nkSubBox')?.remove();
const review=hero?.querySelector('.nk-rev');
const accessButton=hero?.querySelector('a.offer-button');
if(review&&accessButton){hero.querySelector('.nk')?.insertAdjacentElement('beforebegin',review);review.setAttribute('aria-label','Avaliação da Inês');}
const title=hero?.querySelector('h1');if(title)title.textContent='+100 atividades para desenvolver a atenção, concentração e aprendizagem';
const points=[
'<strong>+100 atividades</strong> para reforçar a atenção e a memória.',
'<strong>Mais autonomia</strong> para terminar tarefas e seguir instruções.',
'<strong>10 minutos por dia.</strong> Sem preparação nem ecrãs.',
'<strong>Aprender a brincar,</strong> com jogos que despertam o interesse.',
'<strong>Menos ecrãs, mais calma</strong> numa rotina fácil de manter.'
];hero?.querySelectorAll('.nkb-list li').forEach((li,i)=>{if(points[i])li.innerHTML='<span class="ck" aria-hidden="true">✓</span><span>'+points[i]+'</span>'});
document.querySelectorAll('.nk-card').forEach((card,i)=>{const price=card.querySelector('.nk-now');if(price)price.textContent=i?'11,90 €':'7,90 €';const name=card.querySelector('.nk-name');if(name)name.textContent=i?'Concentração + Inteligência emocional':'Concentração';const pill=card.querySelector('.nk-pill');if(pill)pill.textContent='70% de desconto';let before=card.querySelector('.nk-was');if(!before&&price){before=document.createElement('span');before.className='nk-was';price.before(before);}if(before){before.textContent=i?'47,90 €':'35,90 €';before.setAttribute('aria-label','Antes: '+before.textContent);}const details=card.querySelector('.nk-mini');if(details)details.innerHTML='<li>Atividades + emoções, confiança e autocontrolo</li>'});
const specialOffer=document.querySelector('.stock-badge-wrapper');
if(specialOffer){const text=specialOffer.querySelector('.stock-badge__text');if(text)text.textContent='OFERTA ESPECIAL · 70% DE DESCONTO';document.querySelector('.nk-card')?.insertAdjacentElement('beforebegin',specialOffer);}
const replacements=[
['Porque é que o Atividades educativas funciona tão depressa?','Porque é que estas atividades funcionam tão bem?'],
['Antes e depois do Atividades educativas','Antes e depois de criar uma rotina de atividades'],
['Com Atividades educativas™','Com uma rotina de atividades'],['Sem Atividades educativas™','Sem uma rotina de atividades'],
['Tudo o que o seu filho recebe com o Atividades educativas','Tudo o que o teu filho vai receber'],
['Receba o Atividades educativas + 14 ofertas GRATUITAS antes de o preço voltar a subir.','Receba o conjunto de atividades + 14 ofertas GRATUITAS antes de o preço voltar a subir.'],
['PORQUÊ ESCOLHER ESTAS ATIVIDADES™','PORQUÊ ESCOLHER ESTAS ATIVIDADES'],
['Experimente o Atividades educativas™ durante 15 dias.','Experimente o conjunto de atividades durante 15 dias.'],
['','']
];
for(const [a,b]of replacements){document.querySelectorAll('h2,h3,h4,h5,th').forEach(e=>{if(e.textContent.trim().replace(/\s+/g,' ')===a)e.textContent=b})}
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){if(['STYLE','SCRIPT','NOSCRIPT'].includes(n.parentElement.tagName))continue;n.textContent=n.textContent.replace(/ao Atividades educativas/g,'às atividades').replace(/o Atividades educativas™?/g,'o conjunto de atividades').replace(/Clube Atividades educativas/g,'Clube de atividades').replace(/Atividades educativas™?/g,'Atividades educativas').replace(/ESTAS ATIVIDADES™?/g,'ATIVIDADES EDUCATIVAS')}
document.querySelectorAll('[alt],[aria-label]').forEach(e=>['alt','aria-label'].forEach(a=>{if(e.hasAttribute(a))e.setAttribute(a,e.getAttribute(a).replace(/Atividades educativas/gi,'Atividades educativas'))}));
const brandLink=document.querySelector('.header__heading-link');if(brandLink){brandLink.setAttribute('aria-label','Mentes Despertas');brandLink.removeAttribute('href');brandLink.removeAttribute('tabindex');brandLink.innerHTML='<img class="brand-logo" src="/assets/logo-mentes-despertas.png" alt="Mentes Despertas" width="1536" height="1024">';const header=brandLink.closest('.header');if(header){const menu=document.createElement('span');menu.className='header-visual-menu';menu.setAttribute('aria-hidden','true');menu.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M5 6h14M5 12h14M5 18h14"/></svg>';const cart=document.createElement('span');cart.className='header-visual-cart';cart.setAttribute('aria-hidden','true');cart.innerHTML='<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h4l3 14h12l3-10H8M11 12h12M12 15h10"/><circle cx="12" cy="23" r="1.4"/><circle cx="21" cy="23" r="1.4"/></svg>';header.prepend(menu);header.append(cart);}}
// The finished artwork contains its own typography; no HTML text overlays.
const art=[
['11_f894650e','hero-v2.png','Concentração — mais de 100 atividades para aprender a brincar'],
['170301.164','familias-v2.png','Famílias a utilizar as atividades em casa e ao ar livre'],
['11_3428f7f0','rotina-v2.png','Concentração, memória e atenção em 10 minutos por dia'],
['wyo2qjXL','comparacao-v2.png','Comparação de rotinas com e sem atividades'],
['rWswi8zq','ideal-v2.png','Atividades para crianças que se distraem facilmente'],
['Comments_13_86224','ofertas-v2.png','14 ofertas gratuitas incluídas'],
['DpwiUn49','ofertas-v2.png','14 ofertas gratuitas incluídas'],
['ZOvKHFi9','incluido-v2.png','Mais de 100 atividades de atenção, memória e coordenação'],
['IHonopcx','exterior-v2.png','Aprender a brincar, em qualquer lugar'],
['Comments_24','emocional-v2.png','Concentração e inteligência emocional']
];
document.querySelectorAll('img').forEach(img=>{const match=art.find(([key])=>(img.getAttribute('src')||'').includes(key));if(!match)return;img.removeAttribute('srcset');img.removeAttribute('sizes');img.src='/assets/'+match[1];img.alt=match[2];});
const updateAccessButtons=()=>{const full=document.querySelector('.nk-choice:checked')?.value==='1';document.querySelectorAll('.offer-button').forEach(button=>{button.innerHTML='OBTER ACESSO IMEDIATO<span class="offer-button__plan">PLANO '+(full?'COMPLETO':'BASE')+'</span>';button.dataset.plan=full?'completo':'base';button.setAttribute('aria-label','Obter acesso imediato — Plano '+(full?'completo':'base'));if(button.tagName==='A'){button.setAttribute('data-checkout','');window.setOfferPlan?.(button,button.dataset.plan);}});};
document.addEventListener('change',event=>{if(event.target.matches?.('.nk-choice'))updateAccessButtons();});
updateAccessButtons();
const offers=hero?.querySelector('.nk');
const paymentIcons=hero?.querySelector('.payment-badges-block');
if(offers&&paymentIcons){const frame=document.createElement('section');frame.className='offer-frame';frame.setAttribute('aria-label','Escolha do conjunto e acesso');offers.before(frame);frame.append(offers,paymentIcons);const accessIcons=hero.querySelector('.benefits-row');if(accessIcons)frame.append(accessIcons);}
const faqRoot=document.querySelector('.collapsible-content');
const faqSection=faqRoot?.closest('.content-section')||faqRoot;
const productSection=hero?.closest('.content-section');
const guaranteeSection=[...document.querySelectorAll('main > .content-section')].find(section=>/garantia|guarantee/i.test(section.querySelector('h2')?.textContent||''));
const offersImageSection=[...document.querySelectorAll('main .image-with-text')].find(section=>/ofertas-v2\.png/i.test(section.querySelector('img')?.getAttribute('src')||''))?.closest('.content-section');
if(faqRoot){
 const questions=[
 ['O que está incluído na compra?','Recebe um conjunto digital em PDF, com mais de 100 atividades para imprimir e 14 recursos adicionais. O conjunto completo inclui também atividades de inteligência emocional, num total de mais de 200 atividades. Não é enviado nenhum produto físico.'],
 ['Como recebo os materiais e começo a utilizá-los?','Após a compra, recebe por e-mail o acesso aos ficheiros. Basta descarregar os PDFs, imprimir as atividades que quer utilizar e preparar lápis ou lápis de cor. Pode começar com uma atividade de cada vez.'],
 ['Qual dos dois conjuntos devo escolher?','O conjunto Concentração, por 7,90 €, trabalha a atenção, a memória e a aprendizagem. O conjunto Concentração + Inteligência emocional, por 11,90 €, acrescenta atividades sobre emoções, confiança e autocontrolo. Escolha de acordo com as competências que quer explorar com o seu filho.'],
 ['Para que idades são indicadas as atividades?','As atividades destinam-se a crianças dos 3 aos 14 anos e apresentam diferentes níveis de dificuldade. Comece pelas propostas mais simples e avance ao ritmo do seu filho, adaptando o apoio à sua idade e às suas capacidades.'],
 ['Quanto tempo preciso por dia?','Pode começar com cerca de 10 minutos por dia. Não precisa de experiência de ensino nem de preparar uma aula: escolha uma atividade e acompanhe a criança. O objetivo é criar um momento agradável e uma rotina fácil de manter.'],
 ['É preciso usar ecrãs ou estar ligado à Internet?','Só precisa de Internet para receber e descarregar os ficheiros. Depois de imprimir, as atividades são feitas em papel, sem telemóvel, tablet ou computador.'],
 ['Posso voltar a imprimir e utilizar com os meus filhos?','Sim. Pode guardar os ficheiros, voltar a imprimir as atividades e utilizá-las com os seus filhos, respeitando o ritmo de cada um. A utilização dos materiais é vitalícia.'],
 ['E se o meu filho se distrair facilmente ou tiver PHDA?','As propostas são curtas e podem ser divididas em pequenos passos. Experimente começar pelas atividades que mais despertam o interesse do seu filho e faça pausas quando necessário. São recursos educativos: não constituem um tratamento médico nem garantem resultados iguais para todas as crianças.'],
 ['Como funciona a garantia de 15 dias?','Pode experimentar o conjunto durante 15 dias. Se não ficar satisfeito neste período, pode solicitar o reembolso.']
 ];
  faqRoot.className='faq-section';faqRoot.id='perguntas-frequentes';faqRoot.setAttribute('aria-labelledby','faq-title');
  faqRoot.innerHTML='<div class="faq-inner"><header class="faq-heading"><h2 id="faq-title">Respondemos às tuas perguntas</h2></header><div class="faq-list">'+questions.map(([q,a])=>'<details class="faq-item"><summary><span>'+q+'</span><span class="faq-toggle" aria-hidden="true"></span></summary><div class="faq-answer"><p>'+a+'</p></div></details>').join('')+'</div></div>';
}
if(guaranteeSection&&productSection){
 guaranteeSection.classList.add('local-guarantee-panel');
 const blocks=guaranteeSection.querySelector('.rich-text__blocks');
 if(blocks)blocks.innerHTML='<div class="guarantee-card"><span class="guarantee-card__icon" aria-hidden="true"><svg viewBox="0 0 32 36" fill="none"><path d="M16 2 29 7v10c0 8-5.5 13.5-13 17C8.5 30.5 3 25 3 17V7l13-5Z" fill="#fff" stroke="currentColor" stroke-width="1.8"/><path d="M16 10 23 13v4.5c0 4.1-2.8 7-7 9-4.2-2-7-4.9-7-9V13l7-3Z" fill="#d9ebfb"/><path d="m13.3 17.5 1.8 1.8 3.8-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><div class="guarantee-card__copy"><h2>Garantia de satisfação de 14 dias</h2><p>Experimenta o conjunto de atividades durante 14 dias. Se não ficares satisfeito, podes pedir o reembolso dentro desse prazo.</p></div></div>';
 (offersImageSection||productSection).before(guaranteeSection);
 if(faqSection&&faqSection!==guaranteeSection)guaranteeSection.after(faqSection);
}
})();
