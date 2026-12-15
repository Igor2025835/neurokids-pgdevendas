(()=>{
document.body.classList.add("main-updated");
document.querySelectorAll('.horizontal-ticker__item').forEach(item=>{item.textContent='Aprender a brincar, sem ecrãs · Mais de 100 atividades · Acesso imediato a partir de 7,90 €';});
document.querySelector('.sticky-access__price')?.remove();
const main=document.querySelector('main');
const product=document.querySelector('.product');
const info=document.querySelector('[id^="ProductInfo-"]');
const heroReview=info?.querySelector('.nk-rev');
if(heroReview){
 const quote=heroReview.querySelector('.nk-txt')?.textContent||'';
 heroReview.classList.add('hero-parent-proof');heroReview.setAttribute('aria-label','Depoimento e recomendação de famílias');
 heroReview.innerHTML='<div class="hero-parent-proof__avatars"><img src="/assets/retrato-ilustrativo-1.png" alt="Retrato ilustrativo de Mariana" width="58" height="58"><img src="/assets/retrato-ilustrativo-2.png" alt="Retrato ilustrativo" width="58" height="58"><img src="/assets/retrato-ilustrativo-3.png" alt="Retrato ilustrativo" width="58" height="58"></div><p class="hero-parent-proof__headline"><strong>Mariana C.</strong> e mais de <strong>10 000 pais</strong> recomendam Mentes Despertas</p><span class="hero-parent-proof__stars" aria-label="5 estrelas">★★★★★</span><p class="hero-parent-proof__quote"></p><small class="hero-parent-proof__note">Retratos ilustrativos</small>';
 heroReview.querySelector('.hero-parent-proof__headline').innerHTML='Mais de <strong>10 000 pais</strong> recomendam Mentes Despertas';
 const testimonial=document.createElement('div');testimonial.className='hero-parent-proof__testimonial';
 testimonial.innerHTML='<img src="/assets/retrato-ilustrativo-1.png" alt="Retrato ilustrativo de Mariana" width="42" height="42"><div><div class="hero-parent-proof__author"><strong>Mariana C.</strong><span aria-label="5 estrelas">★★★★★</span></div><p>«Começou a terminar as atividades sozinho. Está mais calmo, mais confiante e orgulhoso de si próprio.»</p></div>';
 heroReview.querySelector('.hero-parent-proof__stars')?.remove();heroReview.querySelector('.hero-parent-proof__quote')?.remove();
 heroReview.querySelector('.hero-parent-proof__note').before(testimonial);
 heroReview.querySelector('.hero-parent-proof__note')?.remove();
}
const offerFrame=info?.querySelector('.offer-frame');
if(offerFrame){
 const planHeading=offerFrame.querySelector('.nk-head');
 if(planHeading)planHeading.textContent='Escolhe o teu conjunto · Acesso por e-mail';
 offerFrame.querySelectorAll('.offer-button').forEach(button=>button.remove());
 offerFrame.querySelectorAll('.nk-card').forEach((card,i)=>{
  // Buttons remain outside label elements so each plan has a valid interactive control.
  if(card.tagName==='LABEL'){const panel=document.createElement('div');[...card.attributes].forEach(a=>panel.setAttribute(a.name,a.value));while(card.firstChild)panel.append(card.firstChild);card.replaceWith(panel);card=panel;}
  const checkout=document.createElement('a');checkout.className='main-plan-button';checkout.dataset.plan=i?'completo':'base';checkout.setAttribute('data-checkout','');checkout.href=window.getOfferDestination?.(checkout.dataset.plan)||'#oferta';checkout.innerHTML='Obter acesso imediato<span>Plano '+(i?'completo':'base')+'</span>';checkout.setAttribute('aria-label','Obter acesso imediato — Plano '+(i?'completo':'base'));
  const choose=()=>{const radio=card.querySelector('.nk-choice');if(radio&&!radio.checked){radio.checked=true;radio.dispatchEvent(new Event('change',{bubbles:true}));}offerFrame.querySelectorAll('.nk-card').forEach(other=>{const selected=other===card;other.classList.toggle('on',selected);other.setAttribute('aria-checked',String(selected));});};
  checkout.addEventListener('click',choose);card.addEventListener('click',choose);card.addEventListener('keydown',event=>{if(event.target===card&&(event.key===' '||event.key==='Enter')){event.preventDefault();choose();}});card.append(checkout);
 });
}
info?.querySelectorAll('.product-info__image-block').forEach(block=>{if(block.querySelector('img[src*="ofertas-v2.png"]'))block.remove();});
const section=(className,html)=>{const el=document.createElement('section');el.className='v2-section '+className;el.innerHTML=html;return el;};
const icon=(symbol)=>'<span class="v2-icon" aria-hidden="true">'+symbol+'</span>';
const feature=(symbol,title,copy)=>'<article class="v2-feature">'+icon(symbol)+'<div><h3>'+title+'</h3><p>'+copy+'</p></div></article>';
const heroTitle=info?.querySelector('.product__title h1');
if(heroTitle)heroTitle.textContent='+100 atividades para o teu filho treinar a atenção e a concentração, longe dos ecrãs, enquanto brinca';
const recommendation=info?.querySelector('.nkp > span:nth-child(2)');
if(recommendation)recommendation.textContent='Aprender a brincar dos 4 aos 9 anos';
const heroPoints=info?.querySelectorAll('.nkb-list li > span:nth-child(2)');
if(heroPoints?.[0])heroPoints[0].innerHTML='<strong>+100 atividades por idade</strong> para reforçar a atenção e a memória.';
if(heroPoints?.[1])heroPoints[1].innerHTML='<strong>Parece brincadeira, mas não é.</strong> Atenção e memória treinam-se.';
if(heroPoints?.[3])heroPoints[3].innerHTML='<strong>Aprender a brincar,</strong> com atividades e brincadeiras que despertam o interesse.';
const bonus=section('v2-bonus','<h2>+14 ofertas incluídas</h2><img src="/assets/ofertas-v2.png" alt="As 14 ofertas de atividades incluídas no conjunto" loading="lazy">');
const productSection=product.closest('.content-section');productSection.after(bonus);
const reviews=document.querySelector('.reviews-section-auto');
const stories=section('v2-stories','<h2>Histórias reais de pais</h2><p class="v2-lead">Desliza para ver como é em casa.</p><div class="v2-stories-track"></div>');
const storyExamples=[
 'Separar e combinar as cores',
 'Explorar caminhos e labirintos',
 'Descobrir os animais e as suas sombras',
 'Seguir os traços com marcadores',
 'Completar padrões em família',
 'Encontrar os pares no jogo da memória',
 'Recortar formas e criar uma casinha',
 'Construir com papel e cores',
 'Continuar sequências de cores'
];
stories.querySelector('.v2-lead').textContent='Desliza para ver as atividades em casa.';
stories.querySelector('h2').textContent='Aprender a brincar, em casa';
storyExamples.forEach((caption,i)=>{
 const item=document.createElement('article');item.className='v2-story';
 const image=document.createElement('img');image.src='/assets/familia-historia-'+(i+1)+'-400.webp';
 image.srcset='/assets/familia-historia-'+(i+1)+'-400.webp 400w, /assets/familia-historia-'+(i+1)+'-800.webp 800w';
 image.sizes='(max-width: 749px) 74vw, 340px';image.width=800;image.height=1422;image.loading='lazy';image.decoding='async';image.alt='Atividades em papel em casa — fotografia '+(i+1);
 const content=document.createElement('div');content.className='v2-story-copy';
 const text=document.createElement('h3');text.textContent=caption;
 content.append(text);item.append(image,content);stories.querySelector('.v2-stories-track').append(item);
});
bonus.before(stories);
const why=document.querySelector('.learning-panel--why');
if(why){why.replaceChildren(section('v2-why','<h2>O que torna estas atividades diferentes?</h2><p class="v2-lead">As nossas atividades são baseadas nos princípios Montessori.</p>'+feature('◷','Dez minutos para aprender a brincar','Escolhe uma ficha curta e acompanha o teu filho, ao ritmo dele.')+feature('◎','Um desafio de cada vez','Cada proposta ajuda o teu filho a praticar a atenção, passo a passo.')+feature('♧','Sem ecrãs e fácil de começar.','Escolhe uma atividade, imprime-a e comecem a brincar.')+'<img src="/assets/familias-v2.png" alt="Famílias a fazer atividades em conjunto" loading="lazy">'));stories.after(why);}
document.querySelector(".local-reviews-title")?.remove(); reviews?.remove();
const included=document.querySelector(".learning-panel--included");
const activityBonus=included?.querySelector('.learning-bonus');
const activityList=included?.querySelector('.learning-feature-list');
if(activityBonus)activityBonus.textContent='✨ 14 recursos adicionais incluídos';
const originalActivities=[['📘','Atividades de concentração e atenção'],['📗','Atividades para desenvolver a memória'],['📙','Formas e padrões'],['📕','Sequências lógicas'],['📒','Grafismos e motricidade fina'],['📓','Cores e correspondências'],['⬛','Coordenação entre as mãos e os olhos'],['🌀','Atividades 100% sem ecrãs']];
if(activityList)activityList.innerHTML=originalActivities.map(([icon,text])=>'<li><span class="learning-feature-icon" aria-hidden="true">'+icon+'</span><span class="learning-feature-copy">'+text+'</span></li>').join('');
if(activityBonus){
 const gallery=document.createElement('div');gallery.className='activity-carousel';gallery.setAttribute('role','region');gallery.setAttribute('aria-label','Exemplos das atividades incluídas');
 const track=document.createElement('div');track.className='activity-carousel__track';
 const items=[[1,'Aprender a brincar com números e cores'],[2,'Raciocínio, lógica e atenção'],[3,'Atividades para várias competências'],[4,'Variedade de atividades e estímulos'],[5,'Aprendizagem ativa na prática'],[7,'Observar, interpretar e reproduzir'],[8,'Bingo dos animais']];
 const group=document.createElement('div');group.className='activity-carousel__group';
 items.forEach(([id,alt])=>{const image=document.createElement('img');image.src='/assets/atividades-pt-'+id+'.png';image.alt=alt;image.loading='lazy';image.width=1080;image.height=1080;group.append(image);});
 const loop=group.cloneNode(true);loop.setAttribute('aria-hidden','true');loop.querySelectorAll('img').forEach(img=>img.alt='');
 track.append(group,loop);gallery.append(track);activityBonus.before(gallery);
}
if(included)stories.after(included);
const whyImage=why?.querySelector('.v2-why > img');
const whySubtitle=why?.querySelector('.v2-why > .v2-lead');
if(whyImage&&whySubtitle)whySubtitle.after(whyImage);
if(why)bonus.after(why);
bonus.remove();
const timeline=section('v2-timeline','<h2>O que esperar das atividades de concentração</h2><p class="v2-lead">Uma rotina simples, um pequeno passo de cada vez.</p><div class="v2-steps">'+[
['Primeiro dia','ϟ','Começar é fácil.','Acede às atividades, escolhe a que melhor se adapta ao teu filho e sentem-se juntos. Sem preparação, sem ecrãs.',['Acesso imediato às tuas atividades','Sem preparação, sem ecrãs','Atividades para crianças dos 4 aos 9 anos']],
['Semana 1','⇄','Cria uma rotina','Uma breve sessão diária de cerca de 10 minutos torna o momento da atividade familiar e tranquilo.',['Reserva cerca de 10 minutos numa altura tranquila do dia.','Começa pelas atividades mais fáceis.','Mantém um tom leve e descontraído.']],
['4 semanas','☆','Acompanha os progressos','Revejam o que o teu filho já fez e escolham novos desafios.',['Observa quanto tempo se mantém interessado numa tarefa.','Volta a tentar em vez de desistir.','Sente orgulho no que fez.']]
].map(([label,symbol,title,copy,items])=>'<article class="v2-step"><h3>'+label+'</h3><div class="v2-step-card"><h4>'+icon(symbol)+title+'</h4><p>'+copy+'</p><ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul></div></article>').join('')+'</div><p class="v2-note">Rotina recomendada. Os resultados variam de criança para criança.</p>');
const comparisonHeading=document.querySelector('.local-comparison-title');
if(comparisonHeading)comparisonHeading.before(timeline);
else if(included)included.after(timeline);
comparisonHeading?.remove();
document.querySelector('.local-comparison-table')?.remove();

// A distinct blue section surrounds the restored white content card.
if(why){const band=document.createElement('section');band.className='main-why-band';why.before(band);const heading=document.createElement('header');heading.className='main-why-heading';const title=why.querySelector('.v2-why > h2');const subtitle=why.querySelector('.v2-why > .v2-lead');if(title)heading.append(title);if(subtitle)heading.append(subtitle);band.append(heading,why);}
const guarantee=document.querySelector('.local-guarantee-panel');
const faq=document.querySelector('.faq-section')?.closest('.content-section');
const faqList=faq?.querySelector('.faq-list');
if(faqList){const essentialQuestions=[
 ['O que recebo?', '<p>Recebes <strong>mais de 100 atividades em PDF</strong> de atenção, memória, formas, padrões, sequências, grafismos, cores e coordenação motora, com instruções passo a passo. O conjunto completo acrescenta atividades sobre emoções e autocontrolo.</p><p>Inclui ainda <strong>14 recursos adicionais, acesso vitalício e a possibilidade de voltar a imprimir</strong>. Descarregas os ficheiros, imprimes as fichas e começas a brincar com o teu filho. Não recebes nenhum produto pelo correio.</p>'],
 ['Para que idades são as fichas?','As fichas destinam-se sobretudo a crianças dos 4 aos 9 anos, com diferentes níveis de dificuldade: dos primeiros traços e labirintos simples aos desafios com as duas mãos. Escolhe as propostas de acordo com o que o teu filho já consegue fazer e adapta o apoio de que precisa.'],
 ['É um livro ou um PDF?','É um conjunto de ficheiros PDF para descarregares e imprimires. Recebes o acesso por e-mail após a confirmação do pagamento. Não é enviado nenhum livro ou material físico pelo correio.'],
 ['O meu filho vai gostar?','Tens mais de 100 atividades e brincadeiras à escolha, com traços, labirintos, cores, padrões e jogos de memória. Deixa o teu filho escolher uma ficha e começa por um desafio simples. Assim, podem descobrir juntos as atividades de que mais gosta.'],
 ['Quanto tempo devo reservar por dia?','Começa por cerca de 10 minutos por dia. Uma ficha curta, que o teu filho consegue terminar, ajuda a criar uma rotina simples. Adapta o tempo ao interesse dele e faz pausas quando for preciso.'],
 ['E se não gostar?','Tens 14 dias para experimentar. Se não ficares satisfeito, pede o reembolso por e-mail dentro desse prazo.']
];faqList.innerHTML=essentialQuestions.map(([question,answer])=>'<details class="faq-item"><summary><span>'+question+'</span><span class="faq-toggle" aria-hidden="true"></span></summary><div class="faq-answer">'+(answer.startsWith('<p>')?answer:'<p>'+answer+'</p>')+'</div></details>').join('');}
if(guarantee){const benefits=offerFrame?.querySelector('.benefits-row');if(benefits){benefits.before(guarantee);guarantee.classList.add('plan-guarantee');}else productSection.after(guarantee);if(faq)productSection.after(faq);}

timeline.querySelector('h2').textContent='Uma rotina simples para começar';
timeline.querySelector('.v2-lead').textContent='10 minutos por dia, ao ritmo do teu filho.';
const routine=[
 ['Primeiro dia','Escolhe uma atividade','Descarrega os materiais, imprime uma ficha simples e façam-na juntos. Só precisas de papel e lápis.'],
 ['Durante a primeira semana','Reserva 10 minutos por dia','Escolhe uma hora tranquila. Começa pelas atividades mais fáceis e faz pausas quando for preciso.'],
 ['Ao fim de 4 semanas','Vê os progressos','Revejam as atividades em conjunto. Valoriza o esforço, acompanha os progressos e escolhe novos desafios.']
];
timeline.querySelectorAll('.v2-step').forEach((step,i)=>{const [label,title,copy]=routine[i];step.querySelector('h3').textContent=label;step.querySelector('.v2-step-card').innerHTML='<h4>'+icon(String(i+1))+title+'</h4><p>'+copy+'</p>';});

const offer=document.querySelector('.local-offer-panel');
if(offer){
 const offerHeading=offer.querySelector('.image-with-text__heading');
 if(offerHeading)offerHeading.textContent='Um conjunto para aprender a brincar';
 const offerCopy=offer.querySelectorAll('.image-with-text__text h4');
 if(offerCopy[0])offerCopy[0].textContent='Recebe o conjunto de atividades e 14 recursos adicionais, prontos para descarregar e imprimir.';
 if(offerCopy.length)offerCopy[offerCopy.length-1].textContent='Cria um pequeno momento de aprendizagem com o teu filho, todos os dias.';
 offer.querySelector('.image-with-text__media-item')?.remove();
 bonus.classList.add('main-offer-bonus');
 offer.prepend(bonus);
}
const benefitLists=[...document.querySelectorAll('main ul.icon-bar-slider')];
const compact=section('main-compact-benefits','<h2>Porquê escolher estas atividades?</h2><p class="v2-lead">Tudo o que precisas para criar um momento de aprendizagem em família.</p><div class="main-compact-grid">'+[
 ['◎','Atenção e memória','Jogos curtos para explorar a concentração e a aprendizagem.'],
 ['◷','Fácil de integrar no dia','Cerca de 10 minutos por dia, sem preparar uma aula.'],
 ['♧','Sem ecrãs','Imprime as fichas e descubram juntos novas brincadeiras.'],
 ['↓','Acesso imediato e vitalício','Guarda os ficheiros e volta a imprimir sempre que quiseres.'],
 ['♡','Para toda a família','Atividades dos 4 aos 9 anos, ao ritmo de cada criança.'],
 ['✓','14 dias de garantia','Experimenta o conjunto com tranquilidade.']
].map(([symbol,title,copy])=>feature(symbol,title,copy)).join('')+'</div>');
const benefitTitle=document.querySelector('.local-benefit-title');
if(benefitTitle){benefitTitle.before(compact);benefitTitle.remove();}else main.append(compact);
benefitLists.forEach(list=>list.closest('.content-section')?.remove());
if(included)included.after(stories);
if(heroReview&&offerFrame){const guaranteeInPlans=offerFrame.querySelector('.plan-guarantee');if(guaranteeInPlans)guaranteeInPlans.before(heroReview);else offerFrame.append(heroReview);}
const accessBenefits=offerFrame?.querySelector('.benefits-row');
if(accessBenefits&&faqList){faqList.after(accessBenefits);accessBenefits.classList.add('faq-access-benefits');}
guarantee?.querySelectorAll('h2,p').forEach(element=>{element.textContent=element.textContent.replaceAll('15 dias','14 dias');});
const montessoriCopy=document.querySelector('.main-why-heading .v2-lead');
if(montessoriCopy)montessoriCopy.innerHTML='Com base nos princípios Montessori, as atividades ajudam o teu filho a treinar a atenção, a concentração e a coordenação motora enquanto brinca.<span class="main-why-extra">Mais brincadeira em papel. Menos tempo em frente aos ecrãs.</span>';
const imagineTitle=document.querySelector('.imagine-heading h2');
if(imagineTitle)imagineTitle.innerHTML='🧠 Imagina o teu filho a explorar tudo isto em <span>apenas 10 minutos por dia…</span>';
const imaginePoints=[
 'Atividades curtas, com princípio, meio e fim, para praticar a autonomia ao ritmo dele.',
 'Treina a concentração, passo a passo, de forma lúdica e enquanto brinca.',
 'Desenvolve a coordenação motora fina.',
 'Explora as emoções e pratica a paciência, uma atividade de cada vez.',
 'Brinca e descobre, com atividades 100% sem ecrãs.'
];
document.querySelectorAll('.imagine-grid .imagine-card').forEach((card,i)=>{const text=card.querySelector('h4');if(imaginePoints[i]&&text)text.textContent=imaginePoints[i];else if(!imaginePoints[i])card.remove();});
const imagineClosing=document.querySelector('.imagine-closing h4');
if(imagineClosing)imagineClosing.textContent='Dez minutos à mesa valem mais do que uma tarde de tablet.';
const imagineImage=document.querySelector('.imagine-demo');
if(imagineClosing&&imagineImage)imagineImage.before(imagineClosing.closest('.imagine-closing'));
const compactEyebrow=document.createElement('p');compactEyebrow.className='main-compact-eyebrow';compactEyebrow.textContent='Simples para ti. Divertido para ele.';compact.prepend(compactEyebrow);
compact.querySelector('.v2-lead').textContent='Pequenos desafios, momentos em família e tudo pronto para começar.';
const familyBenefit=compact.querySelectorAll('.v2-feature p')[4];if(familyBenefit)familyBenefit.textContent='Dos 4 aos 9 anos, com desafios ao ritmo de cada criança.';
if(guarantee)guarantee.id='garantia';
const footer=document.createElement('footer');footer.className='main-site-footer';
footer.innerHTML='<div class="main-site-footer__inner"><div class="main-site-footer__brand"><img src="/assets/logo-mentes-despertas.png" alt="Mentes Despertas" width="120" height="80" loading="lazy"><div><strong>Mentes Despertas</strong><p>Mais brincadeira. Mais descobertas.<br>Momentos longe dos ecrãs.</p></div></div><nav aria-label="Navegação do rodapé"><a href="#oferta">Ver conjuntos</a><a href="#perguntas-frequentes">Perguntas frequentes</a><a href="#garantia">Garantia de 14 dias</a><a href="#MainContent">Voltar ao início ↑</a></nav><div class="main-site-footer__bottom"><span>© '+new Date().getFullYear()+' Mentes Despertas</span><span>Atividades digitais em PDF para imprimir.</span></div></div>';
main.after(footer);
})();
