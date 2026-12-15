# Painel Mentes Despertas

## Acesso local

Inicia a página com `npm start` e abre `http://localhost:4173/admin`.

O servidor só escuta em `127.0.0.1`. Neste ambiente, o painel abre sem pedir palavra-passe e identifica claramente os dados como locais. As credenciais técnicas e os dados são guardados em `.analytics/`, excluída do Git e da distribuição pública. A navegação autenticada no painel é excluída da recolha.

## O que mede

- Sessões e visualizações, incluindo recarregamentos.
- Cliques e exposição dos botões dos planos base e completo e do botão fixo.
- IC: sessão com clique num link de checkout real. Um clique em `#oferta` não conta como IC.
- Alcance por secção, profundidade da página e tempo com a página visível.
- Última secção observada antes de sair sem IC. A saída é estimada por encerramento ou cinco minutos sem atividade; não demonstra o motivo do abandono.
- Origem geral, dispositivo, versão da página e evolução diária.
- Filtros até 30 dias, atualização a cada 30 segundos e exportação CSV.

Os dados são recolhidos a partir da instalação. O painel não inventa histórico e não confirma carregamentos do checkout, pagamentos ou receita. É necessária uma integração de checkout/webhook para confirmar essas etapas.

## Publicação com armazenamento persistente

O repositório inclui funções Vercel em `api/`, um build que copia apenas os ficheiros públicos e as rotas `/admin` e `/2`. Configura no alojamento:

- `MENTES_ORIGIN`: domínio HTTPS exato, sem barra final.
- `MENTES_ANALYTICS_SECRET`: segredo aleatório com pelo menos 48 caracteres.
- `MENTES_ADMIN_PASSWORD`: palavra-passe exclusiva com pelo menos 32 caracteres.
- `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN`: armazenamento Redis REST, apenas no servidor.

Não coloques estes valores no Git ou nos scripts do navegador. Em produção, o painel exige autenticação e usa cookies HttpOnly/Secure, proteção de origem, CSRF no logout e limites de tentativas. Sem configuração, a API responde com erro de configuração em vez de expor dados. A retenção Redis é de 30 dias; os registos estão num namespace exclusivo desta página.

O domínio e o armazenamento de produção ainda não foram ligados. O endereço público não foi fornecido e as pesquisas pelos nomes do produto e repositório não localizaram um projeto Vercel correspondente. Os dados do localhost não representam visitas ao domínio público.

## Pixel e atribuição

Pixel Meta `1018616140647915`: PageView e InitiateCheckout apenas em cliques para checkouts reconhecidos. O script da área `a63eb5eec20af6b47e1c777f` continua instalado tal como foi enviado. É necessário autorizar o domínio nas origens permitidas do painel de rastreamento. Os checkouts oficiais dos planos de 7,90 € e 11,90 € já estão configurados separadamente em `config.js`, com preservação dos parâmetros de atribuição.

## Verificação

`npm test`: autenticação, origem, CSRF, validação de eventos, deduplicação e cálculo das saídas. Os testes usam dados em memória, sem poluir as métricas reais. O painel local e o filtro Hoje foram verificados no navegador, sem erros de consola.
