const main=document.querySelector('main'), home=main.innerHTML
let pos=0,answers={},timer,child='',stage=0
const pages=[{}]
const questions=[
  {
    "title": "Sobre quem vais responder?",
    "items": [
      "Menino",
      "Menina"
    ]
  },
  {
    "title": "Quantos anos ele tem?",
    "items": [
      "3 a 4 anos",
      "5 a 6 anos",
      "7 a 8 anos",
      "9 anos ou mais"
    ]
  },
  {
    "title": "Qual destas situações acontece com mais frequência na sua casa?",
    "items": [
      "Ele perde o foco muito depressa nas tarefas",
      "Passa demasiado tempo em ecrãs (telemóvel, tablet, TV)",
      "Fica irritado ou impulsivo com facilidade",
      "Resiste quando tento limitar o tempo de ecrã",
      "Várias destas situações"
    ]
  },
  {
    "title": "Em média, quanto tempo por dia o seu filho passa em ecrãs?",
    "items": [
      "Menos de 1 hora",
      "Entre 1 e 2 horas",
      "Entre 2 e 3 horas",
      "Mais de 3 horas"
    ]
  },
  {
    "title": "Com que frequência se preocupa com o impacto do tempo de ecrã no desenvolvimento do seu filho?",
    "items": [
      "Quase todos os dias",
      "Algumas vezes por semana",
      "Raramente",
      "Quase nunca"
    ]
  },
  {
    "title": "Quando tenta reduzir o tempo de ecrã, o que costuma acontecer?",
    "items": [
      "Ele faz birra ou fica muito irritado",
      "Aceita, mas depois pede novamente em pouco tempo",
      "Consegue controlar relativamente bem",
      "Quase não consigo limitar"
    ]
  },
  {
    "title": "De 1 a 5, até que ponto sente que o tempo de ecrã prejudica a concentração e o potencial dele?",
    "items": [
      "1 (quase nada)",
      "2",
      "3",
      "4",
      "5 (está a prejudicar bastante)"
    ]
  },
  {
    "title": "O seu filho demonstra alguma destas características com frequência?",
    "items": [
      "Faz perguntas profundas ou inesperadas para a idade",
      "Aprende coisas novas com muita facilidade quando está interessado",
      "Tem boa memória para detalhes, histórias e caminhos",
      "Percebe padrões ou resolve problemas de forma diferente das outras crianças",
      "Fica aborrecido com atividades simples ou repetitivas",
      "Nenhuma destas"
    ]
  },
  {
    "title": "Quando está interessado em alguma coisa, como ele costuma reagir?",
    "items": [
      "Quer saber tudo sobre o assunto e faz muitas perguntas",
      "Consegue ficar focado por bastante tempo naquilo que gosta",
      "Tenta ensinar ou explicar aos outros o que aprendeu",
      "Inventa formas diferentes de fazer a mesma coisa"
    ]
  },
  {
    "title": "Na escola ou em atividades orientadas, o que mais se aproxima da realidade dele?",
    "items": [
      "Às vezes parece desinteressado ou “no mundo da lua”, mesmo sendo inteligente",
      "Aprende rápido, mas depois perde o interesse se não for desafiado",
      "Tem dificuldade em seguir regras ou atividades muito estruturadas",
      "Prefere entender o “porquê” das coisas em vez de só memorizar"
    ]
  },
  {
    "title": "Ele costuma ficar mais irritado ou impaciente quando as atividades são muito fáceis ou repetitivas?",
    "items": [
      "Sim, frequentemente",
      "Às vezes",
      "Raramente",
      "Não"
    ]
  },
  {
    "title": "Nos últimos meses, notou alguma destas situações?",
    "items": [
      "Dificuldade maior em concentrar-se nas tarefas de casa",
      "Mais irritabilidade ou birras",
      "Resistência forte ao desligar os ecrãs",
      "Desinteresse por brincadeiras sem ecrãs",
      "Nenhuma destas"
    ]
  },
  {
    "title": "Até que ponto receia que o tempo de ecrã esteja a esconder ou a limitar o verdadeiro potencial do seu filho?",
    "items": [
      "Tenho muito medo disso",
      "Tenho algum receio",
      "Tenho pouco receio",
      "Não penso nisso"
    ]
  },
  {
    "title": "Se pudesse ver uma mudança nos próximos 30 dias, qual seria a mais importante para si?",
    "items": [
      "Reduzir as brigas por causa do ecrã",
      "Ver o meu filho manter o foco durante mais tempo",
      "Ajudar a desenvolver melhor o potencial que ele tem",
      "Todas as anteriores"
    ]
  },
  {
    "title": "Quanto tempo por dia consegue reservar para fazer atividades com ele?",
    "items": [
      "5 minutos",
      "7 a 10 minutos",
      "15 minutos",
      "Mais de 15 minutos"
    ]
  },
  {
    "title": "Que importância têm para si as atividades que estimulam o desenvolvimento dele longe dos ecrãs?",
    "items": [
      "Extremamente importante",
      "Muito importante",
      "Moderadamente importante",
      "Pouco importante"
    ]
  },
  {
    "title": "Sente que tem as ferramentas certas para estimular o potencial dele de forma prática e sem ecrãs?",
    "items": [
      "Sim, sinto que tenho",
      "Tenho algumas coisas, mas não é suficiente",
      "Não, sinto que me falta um plano claro",
      "Ainda não pensei nisso"
    ]
  },
  {
    "title": "Qual é o seu maior objetivo neste momento?",
    "items": [
      "Proteger o desenvolvimento dele do impacto dos ecrãs",
      "Desbloquear e estimular o potencial cognitivo dele",
      "Reduzir as brigas e melhorar o foco",
      "Todas as anteriores"
    ]
  },
  {
    "title": "Está disponível para fazer pequenas atividades diárias de 5 a 15 minutos para estimular o potencial dele e reduzir o impacto dos ecrãs?",
    "items": [
      "Sim, com certeza",
      "Sim, se for simples e prático",
      "Talvez",
      "Ainda não tenho a certeza"
    ]
  }
]
const stops={7:0,11:1,13:2}
const layouts={4:'tiles',5:'tiles',7:'scale',11:'tiles',12:'chips',13:'tiles',15:'tiles',16:'tiles',19:'tiles'}
const symbols={4:['🌱','⏱️','🕒','📱'],5:['📅','🗓️','🍃','☀️'],11:['🌩️','🌦️','🌤️','☀️'],13:['😟','😕','🙂','🌿'],15:['🌱','🌿','🌳','⭐'],16:['💜','🎯','🌿','☁️'],19:['🙌','✨','💭','🌱']}
const pageFor={}
questions.forEach((q,i)=>{
 const n=i+1
 pageFor[n]=pages.length
 if(n===1)return
 const group=n===2?'Perfil':n<=7?'Ecrãs e rotina':n<=11?'Potencial':n<=13?'Na família':'O seu plano'
 pages.push({...q,n,group,multi:n===8||n===12,layout:layouts[n],icons:symbols[n]})
 if(n in stops)pages.push({kind:'pause',pic:stops[n]})
})
pages.push({kind:'loading'},{kind:'report'},{kind:'email',title:'Para que e-mail devemos enviar o plano do seu filho?'},{kind:'name',title:'Como se chama o seu filho?'},{kind:'wall'})
const answer=n=>answers[pageFor[n]]
const pick=n=>questions[n-1].items.indexOf(answer(n))
const has=(n,i)=>(answer(n)||[]).includes(i)
const paths={
 screen:'M2 4h20v13H2z M8 21h8M12 17v4',
 focus:'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
 star:'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 heart:'M12 21 3 12C-2 4 8 1 12 7c4-6 14-3 9 5z',
 time:'M12 2a10 10 0 1 0 .01 0M12 6v6l4 2',
 check:'M4 12l5 5L20 6',
 idea:'M9 18c0-4-5-4-4-10a7 7 0 0 1 14 0c1 6-4 6-4 10zM10 22h4'
}
function icon(key){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.9"><path d="'+paths[key]+'"/></svg>'}
function strength(){
 return [
 ['Curiosidade','O gosto por fazer perguntas é um bom ponto de partida para investigar o mundo.','Detetives em casa','Escolham um objeto. Cada um faz uma pergunta sobre ele e tenta descobrir a resposta sem recorrer ao telemóvel.'],
 ['Concentração','Quando o tema desperta interesse, há espaço para manter a atenção e explorar detalhes.','O que desapareceu?','Mostre três objetos. Peça à criança que feche os olhos, esconda um objeto e troquem de papéis.'],
 ['Comunicação','Explicar uma descoberta a outra pessoa é uma oportunidade para organizar ideias.','Hoje ensinas tu','Peça à criança que lhe ensine um jogo. Jogue uma ronda seguindo apenas as instruções dela.'],
 ['Criatividade','Encontrar maneiras diferentes de fazer a mesma coisa abre espaço para experimentar.','Uma folha, três ideias','Escolham uma folha de papel e inventem três coisas que ela pode ser. Experimentem uma delas em conjunto.']
 ][Math.max(0,pick(9))]
}
function signals(){
 const screen=pick(4)>=2, worry=pick(5)<2||pick(7)>=3
 const upset=pick(6)===0||pick(3)===2||has(12,1)
 const hard=pick(6)===3||pick(3)===3||has(12,2)
 const focus=pick(3)===0||has(12,0)||pick(10)===0
 const bored=has(8,4)||pick(11)<2||pick(10)===1
 const offline=has(12,3),fear=pick(13)
 const kind=(screen||hard)&&(upset||hard)&&focus?'D':screen&&worry&&(upset||hard)?'A':fear===0&&offline?'B':bored&&(focus||upset)?'C':offline||fear===0?'B':screen||hard?'screen':'gentle'
 return {screen,worry,upset,hard,focus,bored,offline,fear,kind}
}
function fact(key,label,value){return '<div class="fact">'+icon(key)+'<div><small>'+label+'</small><b>'+value+'</b></div></div>'}
function reflection(n){
 const f=signals(),level=pick(7)+1
 const school=['A atenção pode variar de tarefa para tarefa. Experimente ligar uma atividade da escola a um interesse dele.','Aprender depressa é um ótimo sinal. Quando a tarefa já é familiar, uma regra nova pode renovar o interesse.','Se as regras parecem difíceis de seguir, apresente uma de cada vez e deixe que ele faça uma demonstração.','Querer perceber o porquê é uma força. Convide a criança a mostrar como chegou à resposta.'][pick(10)]
 const signs=['Perguntas inesperadas','Aprendizagem rápida','Boa memória','Reconhecimento de padrões','Tédio com a repetição','Interesses a explorar']
 const hint=has(12,2)?'Combinem juntos a hora de desligar e escolham o jogo seguinte.':has(12,1)?'Nos momentos de irritação, façam uma pausa antes de propor o jogo.':has(12,0)?'Comecem com uma tarefa de cada vez e um fim bem definido.':has(12,3)?'Levem uma história favorita do ecrã para uma brincadeira em família.':'Escolham uma brincadeira que já faça parte da rotina.'
 const headings=[f.hard||pick(6)===0?'O momento de desligar merece atenção':f.worry?'A sua preocupação merece atenção':'O equilíbrio começa na rotina',strength()[0]+' para explorar',['Um receio não define o futuro dele','Uma pequena mudança para experimentar','Vale a pena observar o que já funciona','Uma oportunidade para descobrir juntos'][f.fear]]
 const copy=[['Se desligar acaba em birra, experimente avisar antes do fim e deixar duas brincadeiras à escolha.','Se ele volta a pedir o ecrã, combine quando poderá voltar a usá-lo e proponha um jogo curto entretanto.','Aceitar o fim do tempo de ecrã é um bom ponto de partida. Aproveitem essa transição para brincar juntos.','Quando é difícil estabelecer limites, comecem com um único momento sem ecrãs que consigam repetir.'][pick(6)],school+(f.screen||f.hard?' Reserve um intervalo sem telemóvel para observar como reage ao desafio.':''),['É compreensível recear que os ecrãs escondam capacidades. O tempo de utilização, por si só, não revela até onde ele pode chegar.','Não precisa de mudar a rotina toda. Experimente uma atividade sem ecrãs e observe o que prende a atenção dele.','Mesmo com pouco receio, pode ser útil reparar em que atividades ele toma a iniciativa.','Se os ecrãs não são uma preocupação, use a brincadeira para descobrir o que ele gosta de aprender.'][f.fear]]
 const visual=n===0?fact('time','Ecrã por dia',answer(4))+fact('focus','Impacto sentido · '+level+'/5','<div class="segments">'+'<u></u>'.repeat(level)+'<u class="dim"></u>'.repeat(5-level)+'</div>'):n===1?fact('idea','O que se destaca',(answer(8)||[]).map(i=>signs[i]).join(' · '))+fact('book','Na escola',['Atenção variável','Aprende depressa','Prefere flexibilidade','Procura o porquê'][pick(10)]):fact('heart','O que sente',['Muito receio','Algum receio','Pouco receio','Sem preocupação'][f.fear])+fact('star','Uma ideia para hoje',hint)
 return '<div class="moment m'+n+'"><div class="photo" role="img" aria-label="'+['Mãe e criança com um tablet','Criança a resolver um puzzle','Jogo de memória em família'][n]+'"><div></div></div><div class="stamp">'+icon(['screen','idea','heart'][n])+'</div><h3>'+headings[n]+'</h3><div class="facts">'+visual+'</div><div class="comment">'+copy[n]+'</div></div>'+action(['Descobrir os pontos fortes','Perceber os desafios','Preparar o plano'][n])
}

function report(){
 const f=signals()

 const topics=[f.screen&&'o tempo de ecrã',f.hard&&'a resistência ao desligar',f.focus&&'a falta de concentração',f.upset&&'a irritabilidade',f.offline&&'o desinteresse por outras brincadeiras'].filter(Boolean).slice(0,2)
 const issue=topics.length?('Mas '+topics.join(' e ')+(topics.length===1?' pode':' podem')+' limitar o potencial dele.'):'Uma pausa nos ecrãs pode abrir espaço para novas descobertas.'
 const bands=preview?[['80–89','Médio inferior'],['90–98','Médio'],['99–120','Altas habilidades'],['121–129','Muito elevado']]:[['80–89','Médio inferior'],['90–109','Médio'],['110–119','Médio superior'],['120–129','Muito elevado']]
 return celebration()+'<div class="headline"><h3>O seu filho tem <strong>um grande potencial</strong></h3></div>'+
 '<div class="iq"><div class="iqDemo"><small>'+(preview?'Possível potencial de QI':'QI · Intervalo de comparação')+'</small><b>99–120</b><div class="iqCaption">Este resultado ainda não é oficial. Para avaliar o QI, é necessária uma avaliação direta da criança. O plano inclui um teste prático para fazer em família e atividades para estimular o desenvolvimento da criança.</div>'+(preview?'<div class="iqPositive">Mas as respostas foram promissoras.</div>':'')+'</div><div class="scaleTitle">'+(preview?'Tabela de comparação':'Escala de referência')+'</div><div class="iqbars">'+bands.map(([v,t],i)=>'<div class="band"><b>'+v+'</b><strong>'+t+'</strong><div class="rail" aria-hidden="true"><div style="width:'+([32,54,79,100][i])+'%"></div></div></div>').join('')+'</div>'+
 '<div class="alertRoutine">'+issue+' <b>Ainda há tempo para estimular o potencial dele.</b></div></div>'+
 '<div class="swap"><div><div class="photo" role="img" aria-label="Mãe preocupada observa a criança ao telemóvel"><div></div></div><small>Rotina atual</small><b>'+answer(4)+' de ecrã por dia</b></div><div class="m2"><div class="photo" role="img" aria-label="Jogo em família"><div></div></div><small>Experimente hoje</small><b>Atividades que estimulam e desenvolvem a cognição</b></div></div>'+
 suggestion()+'<div class="sim"><h4>Quantos minutos de ecrã quer trocar por jogos por dia?</h4><div class="choices">'+[5,7,10,15,20].map(m=>'<button data-min="'+m+'">'+m+' min</button>').join('')+'</div><div class="weekbar"><div></div></div><output aria-live="polite"></output></div>'+
 '<footer class="scaleFoot">Este resultado não é oficial e não substitui uma avaliação nem o acompanhamento de um profissional especializado.</footer>'+
 action('Quero ver o plano personalizado<small>para desbloquear o potencial '+(answers[0]?'da minha filha':'do meu filho')+' sem ecrãs</small>')
}
function minutes(m){
 main.querySelectorAll('[data-min]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.min)===m))
 const share=m/120*100
 find('.weekbar div').style.width=share+'%'
 const total=m*7,duration=(total>=60?Math.floor(total/60)+' h ':'')+(total%60)+' min'
 find('.sim output').innerHTML='<div class="weekly"><div><b>'+duration+'</b>de jogo por semana</div><div><b>'+share.toLocaleString('pt-PT',{maximumFractionDigits:1})+'%</b>do tempo de ecrã</div></div>Simulação com 2 h de ecrã por dia, trocando '+m+' min por brincadeiras todos os dias.'
}
function loading(){
 stage=0
 return '<div class="stamp">'+icon('star')+'</div><h3>A preparar o perfil do seu filho</h3>'+['A analisar as respostas…','A cruzar padrões de comportamento e interesses…','A identificar possíveis obstáculos na rotina…','A gerar o perfil personalizado…'].map(t=>'<div class="row">'+t+'<b>0%</b></div><div class="track"><em></em></div>').join('')+'<div class="try">'+fact('check','O SEU PLANO','Jogos sem ecrãs · '+answer(15))+'Uma atividade para experimentar em família, adaptada ao tempo disponível.</div>'
}
const find=s=>main.querySelector(s)
const action=(text='Continuar',hint='')=>`<aside><button class="next">`+text+'</button>'+hint+'</aside>'
const back='<button class="back" aria-label="Voltar">‹</button>'
function personalize(s){
 s=s.replaceAll('{idade}',answers[1]).replaceAll('{problema}',['foco','tempo de ecrã','irritabilidade','transições','rotina'][pick(3)])
 if(answers[0])for(const [a,b] of Object.entries({'O seu filho':'A sua filha','do seu filho':'da sua filha','o seu filho':'a sua filha','do meu filho':'da minha filha','o meu filho':'a minha filha','Seu filho':'Sua filha','seu filho':'sua filha','Ele':'Ela','ele':'ela','dele':'dela','irritado':'irritada','impulsivo':'impulsiva','interessado':'interessada','aborrecido':'aborrecida','focado':'focada','desinteressado':'desinteressada','desafiado':'desafiada'}))s=s.replace(new RegExp('\\b'+a+'\\b','g'),b)
 return s.replaceAll('@tempo',answer(15)||'').replaceAll('@skill',strength()[0].toLowerCase()).replaceAll('@turno',['Equilíbrio digital','Aprendizagem','Foco','Rotina em família'][pick(18)]||'').replaceAll('@nome',()=>child)
}
function nav(p){
 const num=pages.slice(0,pos+1).filter(x=>x.items).length+1
 return '<nav>'+back+'<div aria-label="Pergunta '+num+' de 19" role="img" class="track"><em style="width:'+num/19*100+'%"></em></div></nav>'
}

function progress(){
 const row=main.querySelectorAll('.track')[stage],start=Date.now()
 clearInterval(timer)
 timer=setInterval(()=>{
 const v=Math.min(100,Math.floor((Date.now()-start)/9))
 row.firstChild.style.width=v+'%'
 row.previousElementSibling.lastChild.textContent=v+'%'
 if(v<100)return
 clearInterval(timer)
 if(stage===3)return show(pos+1)
 askExtra(stage)
 },40)
}
function reviews(count){
 const data=[['Aline M. · Recife','Achei que ia ser mais uma coisa parada na gaveta. Na segunda semana meu filho já estava se ajustando bem mais rápido quando algo mudava. São só 7 minutos.','12 de março'],['Carla R.','A professora até comentou que ela está terminando as tarefas mais rápido. Eu chorei. Nada tinha funcionado antes disso.',''],['Patrícia S. · Belo Horizonte','No começo achei caro pra um app. Hoje eu pagaria de novo sem pensar. A professora até comentou que ela está mais calma.','28 de fevereiro'],['Juliana R. · São Paulo','Eu só tinha 5 minutos por dia e mesmo assim funcionou. Fazia virar brincadeira antes de dormir. Nada tinha funcionado antes disso.','6 de fevereiro']]
 return data.filter((_,i)=>count===3?i!==1:i<count).map(([name,quote,date],i)=>'<article class="review"><div class="portrait" style="background-position:'+(i%2?'96%':'44%')+' 93%"></div><b>'+name+'</b><div style="color:#f3ad22">★★★★★</div>“'+quote+'”<br><small>'+(count===3?date:'')+'</small></article>').join('')
}
function wall(){
 const [skill,,game,rules]=strength()
 const goal=[
 'Comecem com uma tarefa de cada vez e aumentem o desafio quando houver vontade de continuar.',
 'Na hora de desligar o ecrã, já tem uma brincadeira pronta para propor.',
 'Nos momentos de frustração, use uma pausa e retomem o jogo ao ritmo da criança.',
 'Combine o fim do tempo de ecrã e ofereça duas brincadeiras à escolha.',
 'Criem uma rotina simples para desligar o ecrã e voltar a brincar em conjunto.'
 ][pick(3)]
 const hint=['Faça uma ronda a dois, com gestos.','Troquem de papéis na segunda ronda.','Acrescentem uma regra inventada pela criança.','Peça à criança que invente uma versão mais difícil.'][pick(2)]
 const kit=[
 ['focus','Teste prático em família','Três desafios para observar como a criança se concentra, recorda e resolve problemas. Sem notas ou medição de QI.'],
 ['book','28 cartões de jogos','Um por dia, com materiais de casa, instruções e uma versão mais fácil e outra mais desafiante.'],
 ['heart','Guia para desligar o ecrã','Seis frases para avisar, lidar com a resistência e convidar a brincar.'],
 ['time','Calendário de 4 semanas','Assinale os jogos preferidos e registe o que a criança já consegue fazer sozinha.']
 ]
 return `<div class="kitTop">
 <div class="kitLabel">${icon('star')} Plano de @nome · ${answer(2)}</div>
 <h1>4 semanas de jogos<br><strong>longe dos ecrãs</strong></h1>
 <div class="kitLead">${goal}</div>
 <div class="kitScene" aria-hidden="true">
 <div class="kitSheet">O meu calendário<div>${Array.from({length:28},(_,i)=>'<div>'+(i<5?'✓':i+1)+'</div>').join('')}</div></div>
 <div class="kitBook"><div>✦ &nbsp; NEURO KIDS</div>Brincar<br>em família<div class="kitPhoto"></div></div>
 <div class="kitCard">${icon('idea')}<div>JOGO 01</div>${game}</div></div>
 <div class="kitMeta">${icon('time')} @tempo por sessão <div></div> PDF para imprimir</div>
 </div>
 <div class="kitContents"><h3>O que vem no plano completo</h3>
 ${kit.map(([symbol,title,copy])=>`<div class="kitItem">${icon(symbol)}<div><b>${title}</b>${copy}</div></div>`).join('')}</div>
 <div class="kitPlay"><div class="kitLabel">Experimente hoje · ${skill}</div>
 <h3>${game}</h3>${rules}
 <div class="kitInvite">${extras[0].phrases[extra[0]]}, faça o convite<br>“Quando desligarmos, queres experimentar ${extras[1].phrases[extra[1]]} comigo?”</div>
 <details><summary>Como adaptar à idade de @nome?</summary>${hint} ${extras[2].phrases[extra[2]]}</details></div>
 <h3>Um passo por semana</h3>
 <div class="kitPath">${[['Desligar e começar','Escolham uma hora e experimentem jogos curtos.'],['Manter a atenção','Procurem pistas e descubram o que mudou.'],['Pensar em soluções','Construam, testem e inventem novas regras.'],['Dar autonomia','A criança escolhe o jogo e ensina a família.']].map(([title,copy],i)=>`<div><div>0${i+1}</div><div><b>${title}</b>${copy}</div></div>`).join('')}</div>
 <div id="plans"><h3>Escolha o plano de @nome</h3>Pagamento único · Sem mensalidade</div>
 <div class="kitPrice full"><div class="kitLabel">4 semanas</div><h3>Plano completo</h3>
 Teste prático, 28 jogos, guia com 6 frases e calendário para acompanhar o progresso.
 <div class="kitAmount">R$ 27</div><button class="buy">Quero as 4 semanas de jogos</button></div>
 <div class="kitPrice"><div class="kitLabel">1 semana</div><h3>Plano inicial</h3>
 Teste prático e os 7 jogos da primeira semana.
 <div class="kitAmount">R$ 10</div><button class="buy">Começar com 7 jogos</button></div>
 <div class="kitGuarantee">${icon('heart')} Garantia de 7 dias nos dois planos</div>
 <details><summary>Como recebo o material?</summary>O plano chega por e-mail em PDF. Pode imprimir os cartões ou ler as instruções antes de brincar.</details>
 <details><summary>E se hoje não quiser brincar?</summary>Proponha uma única ronda. Se preferir parar, guarde o cartão e volte a tentar noutro dia.</details>
 <button class="reset">Refazer o questionário</button>
 <dialog><h4>Prévia local</h4>Checkout desativado. Nenhum pagamento foi realizado.<button class="close">Fechar</button></dialog>`
}
function show(index){
 clearInterval(timer);pos=index;record(index>loadAt?index+3:index)
 const p=pages[pos],k=p.kind
 main.className=pos?'quiz '+(k||''):''
 window.scrollTo(0,0)
 if(!pos){main.innerHTML=home;return}
 let html=p.group?nav(p):k==='wall'?'':back
 if(p.title)html+='<h3>'+p.title+'</h3>'
 if(k==='pause')html+=reflection(p.pic)
 else if(p.items){

 if(p.multi)html+='<div class="tip">Selecione todas as opções que se aplicam.</div>'
 html+='<div class="options '+(p.layout||'list')+'">'+p.items.map((v,i)=>{
 const icon=p.icons?.[i]?'<div aria-hidden="true" class="symbol">'+p.icons[i]+'</div>':''
 const prior=!p.multi&&answers[pos]===v?' prior':''
 return '<button data-i="'+i+'" class="opt'+prior+'">'+icon+(p.layout==='scale'?i+1:v)+(p.multi?'<sup aria-hidden="true">✓</sup>':'')+'</button>'
 }).join('')+'</div>'
 if(p.layout==='scale')html+='<div class="row ends">Quase nada <div>Prejudica bastante</div></div>'
 if(p.multi)html+=action()

 }else if(k==='email'||k==='name'){
 const mail=k==='email'
 html+='<center>'+(mail?'Vamos enviar o plano para este e-mail.':'Vamos colocar o nome dele no plano.')+'<input required maxlength="'+(mail?200:45)+'" autocomplete="off" type="'+(mail?'email':'text')+'" aria-label="'+(mail?'E-mail':'Nome')+'">'+(mail?'<b>🔒 Não enviamos spam.</b><div class="testnote">Prévia local · envio desativado</div>':'')+'</center>'+action(mail?'Continuar':'Ver o plano')
 }else html+=({loading,report,wall})[k]()
 main.innerHTML=personalize(html)
 if(k==='report'){minutes([5,7,15,20][pick(15)]);launchConfetti()}
 if(p.multi)sync()
 if(find('input')){
 const field=find('input')
 field.oninput=()=>find('.next').disabled=!field.validity.valid||!field.value.trim()
 field.onkeydown=e=>{if(e.key==='Enter')find('.next').click()}
 field.oninput()
 }
 if(k==='loading')startAnalysis()
}
function sync(){
 const choices=answers[pos]||[]
 main.querySelectorAll('.opt').forEach((el,i)=>el.setAttribute('aria-pressed',choices.includes(i)))
 find('.next').disabled=!choices.length
 find('.next').textContent=choices.length?'Continuar ('+choices.length+')':'Continuar'
}
main.onclick=e=>{
 const btn=e.target.closest('button')
 if(!btn||btn.disabled)return
 if(btn.hasAttribute('data-extra'))return chooseExtra(+btn.dataset.extra)
 if(btn.dataset.min)return minutes(Number(btn.dataset.min))
 if(!pos){answers={0:+(btn===find('section button:last-child'))};return show(1)}
 if(btn.matches('.back'))return show(pages[pos].kind==='report'?pos-2:pos-1)
 if(btn.matches('.reset')){answers={};child='';session=null;extra=[];return show(0)}
 if(btn.matches('.jump'))return find('#plans').scrollIntoView({behavior:'smooth'})
 if(btn.matches('.buy'))return find('dialog').showModal()
 if(btn.matches('.close'))return find('dialog').close()
 const p=pages[pos]
 if(btn.hasAttribute('data-i')){
 const i=+btn.dataset.i
 if(p.multi){
 let selected=new Set(answers[pos]||[])
 const none=p.items.indexOf('Nenhuma destas')
 if(selected.has(i))selected.delete(i)
 else{if(i===none)selected.clear();selected.delete(none);selected.add(i)}
 answers[pos]=[...selected];return sync()
 }
 answers[pos]=p.items[i]
 }else if(!btn.matches('.next'))return
 if(p.kind==='name'){const el=document.createElement('div');el.textContent=find('input').value.trim();child=el.innerHTML}
 show(pos+1)
}
const extras=[
 {q:'Quando é mais fácil captar a atenção dele?',items:['De manhã','Depois da escola','Antes de dormir','Ao fim de semana'],phrases:['De manhã','Depois da escola','Antes de dormir','Ao fim de semana'],symbol:'time'},
 {q:'O que o leva a querer tentar outra vez?',items:['Resolver um mistério','Construir com as mãos','Inventar uma história','Jogar em equipa'],phrases:['um mistério','uma construção','uma história','um jogo em equipa'],symbol:'idea'},
 {q:'Quando algo parece difícil, o que mais o ajuda?',items:['Ver um exemplo','Receber uma pista','Experimentar sozinho','Fazer uma pausa'],phrases:['Mostre primeiro como se faz.','Dê uma pista de cada vez.','Deixe que ele tente primeiro.','Façam uma pausa entre rondas.'],symbol:'heart'}
]
const loadAt=pages.findIndex(p=>p.kind==='loading')
const routes=pages.map((p,i)=>{
 const n=p.n||1
 if(!p.kind)return {slug:'p'+n,label:questions[n-1].title,type:'Pergunta '+n,page:i}
 if(p.kind==='pause')return {slug:'validacao'+(p.pic+1),type:'Validação',label:['Rotina com ecrãs','Pontos fortes e escola','Preocupação da família'][p.pic],page:i}
 return {slug:p.kind==='wall'?'paywall':p.kind==='report'?'resultado':p.kind==='loading'?'analise':p.kind==='name'?'nome':p.kind==='offer'?'oferta':'email',type:'Etapa',page:i,label:{loading:'A calcular o perfil',report:'Resultado personalizado',email:'E-mail',name:'Nome da criança',wall:'Plano personalizado e paywall'}[p.kind]}
})
routes.splice(loadAt+1,0,...extras.map((x,i)=>({slug:'popup'+(i+1),label:x.q,type:'Análise '+(i+1),page:loadAt,popup:i})))
const panel=location.pathname.startsWith('/painel')
const target=new URLSearchParams(location.search).get('ver')
const preview=target!==null
let extra=[],directPopup,session=null
function record(step){
 if(panel||preview)return
 const now=Date.now()
 if(!session){
  try{session=JSON.parse(sessionStorage.getItem('sinaply-visit'))}catch{}
  if(!session||now-session.last>1800000||session.done)session={id:crypto.randomUUID()}
 }
 session.last=now
 session.done=step===routes.length-1
 try{sessionStorage.setItem('sinaply-visit',JSON.stringify(session))}catch{}
 // O questionário mantém o progresso apenas nesta sessão.
}
function startAnalysis(){
 if(directPopup===undefined)return progress()
 stage=directPopup
 directPopup=undefined
 main.querySelectorAll('.track').forEach((row,i)=>{
  if(i<=stage){row.firstChild.style.width='100%';row.previousElementSibling.lastChild.textContent='100%'}
 })
 askExtra(stage)
}
function askExtra(i){
 record(loadAt+1+i)
 const d=document.createElement('dialog'),x=extras[i]
 d.className='customize'
 const q=answers[0]?x.q.replace('o leva','a leva').replace('o ajuda','a ajuda').replace('dele','dela'):x.q
 d.innerHTML='<div class="token">'+icon(x.symbol)+'</div><h3 id="extraTitle">'+q+'</h3>'+x.items.map((item,j)=>'<button data-extra="'+j+'">'+(answers[0]?item.replace('sozinho','sozinha'):item)+'</button>').join('')
 d.setAttribute('aria-labelledby','extraTitle')
 d.oncancel=e=>{e.preventDefault();show(loadAt-1)}
 main.append(d);d.showModal()
}
function chooseExtra(j){
 const d=find('dialog')
 extra[stage]=j
 d.close();d.remove()
 stage++;progress()
}
function suggestion(){
 if(extra.length!==3)return ''
 return '<div class="suggest">'+icon('idea')+'<div><b>'+extras[0].phrases[extra[0]]+', experimentem '+extras[1].phrases[extra[1]]+'.</b> '+extras[2].phrases[extra[2]]+'</div></div>'
}

function celebration(){
 return '<div class="reveal" aria-hidden="true"><div class="medal">'+icon('star')+'</div></div><canvas class="party" aria-hidden="true"></canvas>'
}
function launchConfetti(){
 const canvas=find('.party')
 if(!canvas||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 const w=innerWidth,h=innerHeight,dpr=Math.min(devicePixelRatio||1,2)
 canvas.width=w*dpr;canvas.height=h*dpr
 const colors=['#ffb51e','#ff487e','#03bcaa','#9256ff','#ff8032','#248bff','#ffdd47']
 const random=Math.random
 const pieces=Array.from({length:174},(_,i)=>{
  const side=i%2?1:-1
  return {side,delay:.12+random()*.12+(side<0?.13:0),
   dx:Math.min(w,830)*(.08+random()*.86),rise:h*(.32+random()*.47),
   spin:random()*12-6,phase:random()*6.28,size:5+random()*5,
   color:colors[i%colors.length],round:i%6===0}
 })
 let start
 function frame(now){
  if(!canvas.isConnected)return
  start??=now
  const elapsed=(now-start)/1000
  ctx.setTransform(dpr,0,0,dpr,0,0)
  ctx.clearRect(0,0,w,h)
  for(const p of pieces){
   const t=elapsed-p.delay
   if(t<0||t>3.1)continue
   const arc=1-Math.exp(-2.7*t)
   const x=w/2+p.side*(p.dx*arc-Math.min(w/2,400))+Math.sin(5*t+p.phase)*16*arc
   const y=h*.69-p.rise*arc+h*.15*t*t+9*Math.sin(6*t+p.phase)*arc
   if(y>h+20)continue
   ctx.save()
   ctx.translate(x,y)
   ctx.rotate(p.phase+p.spin*t)
   ctx.scale(1,Math.max(.16,Math.abs(Math.cos(p.phase+t*9))))
   ctx.globalAlpha=Math.min(1,(3.1-t)*2)
   ctx.fillStyle=p.color
   if(p.round){ctx.beginPath();ctx.arc(0,0,p.size*.52,0,Math.PI*2);ctx.fill()}
   else ctx.fillRect(-p.size*.36,-p.size*.78,p.size*.72,p.size*1.56)
   ctx.restore()
  }
  if(elapsed<3.6)requestAnimationFrame(frame)
  else canvas.remove()
 }
 requestAnimationFrame(frame)
}
function beginPreview(){
 const route=routes.find(r=>r.slug===(target==='oferta'?'paywall':target))||routes[0]
 answers={0:0}
 for(let n=2;n<=19;n++){
 const index=pageFor[n],p=pages[index]
 if(index<route.page)answers[index]=p.multi?[0,1]:p.items[({2:2,3:1,4:2,7:3,9:3,10:1,15:1})[n]||0]
 }
 if(route.page>loadAt||route.popup!==undefined)extra=[1,0,1]
 directPopup=route.popup
 if(route.page>=loadAt+4)child='Lucas'
 show(route.page)
}
function percentage(a,b){return b?(100*a/b).toLocaleString('pt-PT',{maximumFractionDigits:1})+'%':'—'}
async function dashboard(){
 document.title='Neuro Kids · Análise do funil'
 main.className='dashboard'
 main.innerHTML='<div class="toolbar"><b>✦ Neuro Kids</b><a href="/joguinhos/?ver=p1" target="_blank">Testar sem contar ↗</a></div><h1>Análise do funil</h1><div id="stats"></div><div class="tools"><input type="search" aria-label="Procurar etapa" placeholder="Procurar pergunta ou etapa"><select aria-label="Ordenar"><option>Ordem do funil</option><option>Mais saídas</option><option>Maior taxa de saída</option></select><button id="refresh">Atualizar</button></div><div id="listing"></div><div class="explain">Cada sessão conta uma vez por etapa. Uma saída é atribuída à etapa mais avançada após 30 minutos sem atividade. A taxa usa apenas sessões que avançaram ou saíram. A chegada à paywall conclui o funil. Os atalhos abrem exemplos sem gerar visitas.</div>'
 let rows=[],loaded=false
 const render=()=>{
 const query=find('input').value.toLowerCase(),order=find('select').selectedIndex
 const data=routes.map((r,i)=>{
 const at=rows.find(x=>x.step===i),seen=rows.reduce((n,x)=>n+(x.step>=i?x.total:0),0)
 const end=i===routes.length-1,lost=end?0:at?.idle||0,next=end?seen:seen-(at?.total||0),closed=next+lost
 return {...r,i,seen,end,lost,next,closed,rate:lost/(closed||1),active:seen-closed}
 })
 const last=data.at(-1),lost=data.reduce((n,x)=>n+x.lost,0),active=data[0].seen-lost-last.seen
 const top=data.filter(d=>d.lost&&d.type.startsWith('Pergunta')).sort((a,b)=>b.lost-a.lost)[0]
 find('#stats').innerHTML='<div class="totals">'+[['Sessões',data[0].seen],['Em curso',active],['Saídas',lost],['Na paywall',last.seen]].map(([l,n])=>'<div>'+l+'<b>'+(loaded?n:'—')+'</b></div>').join('')+'</div><div class="highlight">'+(!loaded?'Sem ligação às métricas locais.':top?'<b>Mais saídas · '+top.type+'</b> '+top.label+' — '+top.lost+' ('+percentage(top.lost,top.closed)+')':data[0].seen?'Ainda não há abandonos confirmados em perguntas.':'Ainda sem visitas registadas. Os atalhos já estão disponíveis.')+'</div>'
 const list=data.filter(d=>(d.type+' '+d.label+' '+d.slug).toLowerCase().includes(query))
 if(order)list.sort((a,b)=>order===1?b.lost-a.lost:b.rate-a.rate)
 find('#listing').innerHTML='<table><thead><tr><th>Etapa · abrir prévia</th><th>Visitas</th><th>Em curso</th><th>Avanços</th><th>Saídas</th><th>Taxa de saída</th><th>Link</th></tr></thead><tbody>'+list.map(d=>'<tr><td><a target="_blank" rel="noopener" href="/joguinhos/?ver='+d.slug+'"><small>'+d.type+' ↗</small>'+d.label+'</a></td><td>'+d.seen+'</td><td>'+d.active+'</td><td>'+(d.end?'—':d.next)+'</td><td>'+(d.end?'—':d.lost)+'</td><td>'+(d.end?'Fim':percentage(d.lost,d.closed))+'<div class="loss"><div style="width:'+d.rate*100+'%"></div></div></td><td><button data-copy="'+d.slug+'">Copiar</button></td></tr>').join('')+'</tbody></table>'
 }
 async function update(){
 try{const r=await fetch('/metricas');if(!r.ok)throw Error();rows=await r.json();loaded=true}catch{loaded=false}
 render()
 }
 find('select').onchange=find('input').oninput=render
 find('#refresh').onclick=update
 main.onclick=async e=>{
 const button=e.target.closest('[data-copy]')
 if(!button)return
 const link=location.origin+'/joguinhos/?ver='+button.dataset.copy
 try{await navigator.clipboard.writeText(link);button.textContent='Copiado ✓'}catch{prompt('Copiar ligação',link)}
 }
 await update()
 setInterval(()=>{if(!document.hidden)update()},30000)
}
if(panel)dashboard()
else if(preview)beginPreview()
else record(0)

