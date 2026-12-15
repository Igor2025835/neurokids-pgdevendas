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
