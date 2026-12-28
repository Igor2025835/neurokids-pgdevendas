# Mentes Despertas

Página de apresentação com HTML, CSS, JavaScript e recursos locais.

## Pré-visualização

Requer Node.js. Execute `npm start` e abra `http://localhost:4173/`. A variante está em `/2`.

O painel de acompanhamento está em `/admin`, com visitas, cliques, IC e saídas por secção. No localhost, guarda os dados em `.analytics/`, fora do Git. Consulta [PAINEL.md](PAINEL.md) para configurar a autenticação e o armazenamento da versão pública.

O pixel Meta e o script de rastreamento da área estão instalados. O destino dos botões pode ser configurado em `config.js`. O painel mede IC como clique de saída para o checkout; não confirma pagamentos nem receita.

## Versão alternativa /2

A rota `/2` usa `version-2.html`, `version-2.css` e `version-2.js`, independentes da página principal. Apresentação mobile first com blocos verde claro, creme e lavanda, galeria intercalada e planos lado a lado a partir de 700 px. Mantém os checkouts, parâmetros de campanha, Pixel e métricas da versão `2` no painel.

As imagens estáticas desta versão usam derivados `*-leve.webp`. Os vídeos carregam apenas ao entrar no ecrã e param quando saem; a preferência por movimento reduzido mantém os cartazes estáticos. Para voltar a gerar o HTML e as imagens, usa `tools/create-version-two.py` com Pillow.

A versão alternativa passou a ser também a página principal (`/`). Ambas usam a mesma composição e materiais, com uma imagem única de hero antes dos checks no mobile. Os três vídeos dos benefícios estão na segunda secção, em três colunas, sem controlos, mutados e com reprodução apenas quando visíveis. O painel distingue as visitas a `/` e `/2` pela rota.

### Carrossel e prévia da biblioteca

Na secção de conteúdo, o carrossel duplica apenas os sete exemplos visuais para criar um loop contínuo, sem barra de deslize. Abaixo, uma moldura de iPhone carrega `app-preview.html` apenas quando entra no ecrã. A demonstração usa o HTML e o estilo da biblioteca existente, com miniaturas de 220 px, sem PDFs nem dados de acesso. Alterna automaticamente entre início, concentração, emoções, ofertas e cadernos; o botão de pausa controla a prévia e o carrossel. `tools/create-app-preview.py` recria os recursos públicos a partir da biblioteca local. Só esta página de demonstração pode ser incorporada no mesmo domínio; os restantes cabeçalhos de proteção mantêm-se.

### Revisão linguística e comparação dos planos

Copy revista segundo `traduzir certo (1).txt`: português de Portugal, tratamento por tu, «Descarrega em PDF ou acede pelo telemóvel» e referência horária «às 19 h». As atividades são apresentadas como apoio à prática, sem prometer resultados garantidos. `tools/audit-portuguese.py` verifica os brasileirismos mais comuns nos textos HTML, complementando a revisão editorial.

Os planos apresentam os mesmos recursos. Os extras de emoções e autocontrolo, exclusivos do Completo, surgem com X e texto atenuado no Comum; os recursos realmente partilhados conservam o check nos dois. Apenas o Completo apresenta imagens dos materiais.

### Sequência editorial do conteúdo

A apresentação distribui a explicação do material entre a lista, o carrossel e a prévia do telemóvel. Os relatos vêm imediatamente depois, seguidos da secção escura com cinco motivos numerados. A antiga secção «Imagina o teu filho» foi substituída; a imagem `rotina-v2-leve.webp` e a frase dos dez minutos à mesa passaram para a nova secção. A marca, a faixa etária e a quantidade mantêm os dados do Mentes Despertas.

### Simplificação editorial

A hero tem quatro checks antes da imagem no mobile. Os três benefícios e a lista de atividades usam frases curtas. Os relatos circulam continuamente com um grupo duplicado oculto das tecnologias de apoio. A prévia da biblioteca foi movida para a secção «Porque é que estas atividades funcionam?», com imagem e fecho unidos no cabeçalho centrado. Os 14 recursos são apresentados com título, uma frase, imagem e botão.

### Imagens sem texto exterior e secção unificada

As imagens principais de conteúdo e rotina usam `incluido-sem-texto-leve.webp` e `rotina-sem-texto-leve.webp`, editadas para remover apenas os títulos e faixas fora dos papéis. A apresentação de atividades está centrada e o destaque verde tem contraste reforçado. A secção escura passa a usar o título e subtítulo Montessori e inclui a imagem das famílias após o quinto motivo. A antiga secção Montessori isolada foi retirada para evitar repetição.

### Entrada do questionário /quiz

A rota /quiz abre na escolha inicial entre menino e menina e segue as 19 perguntas antes de mostrar o plano. A atualização da página recomeça o questionário. A oferta fica apenas no fim; os atalhos de prévia com ?ver= continuam disponíveis. O progresso fica na sessão do navegador e não envia respostas para um endpoint de métricas inexistente.

