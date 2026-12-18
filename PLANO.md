# Plano de implementação — GitHub Wrapped

## Objetivo

Construir um app que transforma dados públicos de um perfil do GitHub em uma retrospectiva navegável em formato de stories. Cada Wrapped será persistido no Supabase, compartilhável por URL e terá visualizações e reações contabilizadas.

O trabalho será feito em dez etapas, uma para cada recurso macro de Next.js solicitado na atividade. Ao terminar cada etapa, implementar, executar a verificação pertinente, registrar um commit e preencher a nota **Aprendizado** desta etapa com o que foi compreendido na prática. Não avançar antes de entender a etapa concluída.

## Situação inicial e decisões

- O repositório já usa Next.js **16.5.2**, App Router, React 19, TypeScript e Tailwind CSS.
- `next.config.ts` já ativa `cacheComponents: true`; manter essa configuração e usar a documentação da versão instalada em `node_modules/next/dist/docs/` para confirmar APIs e convenções durante a implementação.
- A estrutura será organizada em `app/(site)` para páginas públicas, rotas dinâmicas do perfil e API; `lib/` para acesso ao GitHub, métricas, Supabase e ações; e `supabase/schema.sql` para o esquema versionado.
- Banco: Supabase acessado somente no servidor. Segredos em `.env.local` e nas variáveis da Vercel, nunca com prefixo `NEXT_PUBLIC_`.
- As métricas serão calculadas na geração e gravadas em `wrapped.data`; a navegação de stories lerá os dados persistidos. A tela Ritmo explicará que eventos públicos do GitHub representam apenas os últimos 30 dias e no máximo 300 eventos.
- O escopo é o MVP da atividade. Login, comparação entre perfis e otimização de avatares são bônus e ficam para depois dos dez requisitos obrigatórios.

## Etapas de implementação

### 1. Sistema de Roteamento

**Objetivo:** definir URLs e a organização de arquivos do App Router.

**Implementação prevista:**

- Criar o route group `app/(site)/` para compartilhar layout sem inserir esse nome na URL.
- Criar `/` (Home), `/ranking`, `/[usuario]` (capa) e `/[usuario]/[tela]` (conteúdo das histórias).
- Criar a rota completa `/[usuario]/compartilhar` e interceptá-la com `@modal/(.)compartilhar` no layout do perfil, incluindo `default.tsx` para o slot.
- Planejar a navegação de cinco telas: números do ano, linguagens, repositório destaque, ritmo e resumo.

**Arquivos principais:** `app/(site)/page.tsx`, `app/(site)/ranking/page.tsx`, `app/(site)/[usuario]/...`, layouts e slot `@modal`.

**Critério de conclusão:** rotas estáticas, dinâmicas, grupo de rotas e modal interceptado estão mapeados e navegáveis; abrir compartilhar diretamente continua tendo página completa.

**Status:** Implementada.

**Aprendizado:** Para contextos das telas: Foi feito umas telas e colocado no docs/design para servir de base para o agente de ia.
Sobre as rotas o route group `(site)` organiza as páginas sem aparecer na URL; `[usuario]` e `[tela]` recebem valores do caminho. A rota interceptada em `@modal/(.)compartilhar` @modal cria um slot paralelo. É uma pasta especial que passa uma prop chamada modal para o layout pai ja o (.)compartilhar intercepta uma rota. O (.) diz ao Next.js para procurar compartilhar no mesmo nível de rota. Enquanto `/[usuario]/compartilhar` continua disponível como página completa em acesso direto.
Esse é uma forma bastante diferente de lidar com rotas se comparadas a outros frameworks como o django. Diferente não necessariamente quer dizer ruim, pois é uma forma relativamente simples e força o programador a manter um certo nivel de organização.

### 2. Sistema de Layouts

**Objetivo:** separar a moldura global da interface persistente do player.

**Implementação prevista:**

- Atualizar `app/layout.tsx` com idioma, `metadata` do produto e fonte via `next/font`.
- Criar o layout do site e o layout do player sob `[usuario]/[tela]` para manter barra de progresso e estrutura comum durante a troca de histórias.
- Passar o conteúdo da tela como `children` do layout, evitando remontar a barra a cada navegação interna.

**Arquivos principais:** `app/layout.tsx`, `app/(site)/layout.tsx` (se necessário), `app/(site)/[usuario]/[tela]/layout.tsx`.

**Critério de conclusão:** metadados e fonte globais estão definidos; player mantém sua estrutura entre telas.

**Status:** Implementada.

**Aprendizado:** O layout raiz define o documento HTML, idioma, metadados e variáveis das fontes. O layout do route group mantém cabeçalho e rodapé comuns; o layout do player permanece montado durante a navegação entre histórias. A barra lê o caminho atual em um pequeno Client Component, isolado por Suspense porque o segmento é dinâmico com Cache Components ativos.
A parte de componentizar cabeçalho e rodapé meio que é só o esperado em ambientes react like.

### 3. Sistema de Navegação

**Objetivo:** oferecer navegação acessível entre páginas e histórias.

**Implementação prevista:**

- Usar `<Link>` para Home, Ranking, capa, compartilhamento e destinos que são navegação normal.
- Criar um componente cliente pequeno para controles do player; usar `useRouter` para avançar automaticamente após um intervalo configurável e responder às setas do teclado.
- Sincronizar a barra de progresso com a tela atual, limpar temporizadores e listeners ao trocar de tela e respeitar o limite inicial/final das histórias.

**Arquivos principais:** componentes do player em `app/(site)/[usuario]/[tela]/` ou `components/`.

**Critério de conclusão:** todas as telas podem ser percorridas por controles, teclado e avanço automático sem temporizadores/listeners duplicados.

**Status:** Implementada.
**Aprendizado:** `<Link>` fornece os destinos visíveis e navegação interna do Next.js. `useRouter` fica no Client Component de controles porque o avanço por temporizador e as teclas são eventos do navegador. O efeito limpa o temporizador e o listener quando a story troca ou o componente sai; o resumo não avança sozinho.

### 4. Loading e Streaming

**Objetivo:** dar feedback enquanto dados independentes são carregados.

**Implementação prevista:**

- Criar `loading.tsx` para as telas do Wrapped, com indicador visual coerente com o player.
- Na Home ou no Ranking, separar pelo menos duas regiões assíncronas em `<Suspense>` independentes (por exemplo, formulário e lista de Wrappeds populares), cada uma com fallback próprio.
- Usar os limites de Suspense para permitir streaming progressivo sem bloquear a página inteira por uma consulta secundária.

**Arquivos principais:** `app/(site)/[usuario]/[tela]/loading.tsx`, componentes assíncronos da Home/Ranking.

**Critério de conclusão:** loading da rota e dois fallbacks independentes são apresentados enquanto suas respectivas regiões aguardam dados.

**Status:** Implementada.

**Aprendizado:** `loading.tsx` cria automaticamente um limite Suspense para a página da story, com skeleton enquanto o segmento carrega e mantendo o layout pai ativo. No Ranking, cada lista tem seu próprio Suspense e fallback. Os valores atuais são exemplos que resolvem imediatamente; quando forem substituídos por leituras assíncronas do banco na fase 7, cada painel poderá aparecer separadamente enquanto sua consulta termina.

### 5. Tratamento de Erros

**Objetivo:** tratar usuário inexistente e falhas recuperáveis de serviço.

**Implementação prevista:**

- Validar a resposta do perfil do GitHub e chamar `notFound()` para usuário inexistente; criar `not-found.tsx` próprio com caminho de retorno.
- Criar `error.tsx` cliente no segmento de histórias, com mensagem simples e botão “Tentar de novo” ligado à função de recuperação documentada para a versão instalada.
- Distinguir 404 do GitHub de limite de taxa (403/429) e falhas de rede, para que erros recuperáveis cheguem ao boundary em vez de parecer perfil inexistente.
- Para erros esperados de formulário/ações, retornar estado/mensagem tratável em vez de lançar exceções genéricas.

**Arquivos principais:** `app/(site)/[usuario]/not-found.tsx`, `app/(site)/[usuario]/[tela]/error.tsx`, camada `lib/github.ts`.

**Critério de conclusão:** perfil inválido tem página 404; falhas e limite da API mostram recuperação; falhas esperadas de validação são apresentadas ao usuário.

**Status:** UI e error boundary implementados; chamada `notFound()` para Wrapped/perfil ausente depende da busca de dados, que será criada na fase 7. Por enquanto, `notFound()` trata slug de story inexistente.

**Aprendizado:** `not-found.tsx` é a interface lançada por `notFound()` e tem navegação de retorno. `error.tsx` é um Client Component que captura falhas inesperadas do segmento e usa `retry()` para renderizar a tentativa novamente. O texto é genérico para não expor detalhes internos; erros de validação esperados ficam como retorno de Server Actions na fase 9.

### 6. Server Components

**Objetivo:** manter leitura e preparação dos dados no servidor, limitando JavaScript enviado ao navegador.

**Implementação prevista:**

- Fazer páginas e componentes de leitura como Server Components por padrão.
- Restringir `'use client'` aos componentes interativos do player, reações e formulário (e componentes estritamente necessários para controles de interface).
- Renderizar os dados do Wrapped no servidor e passar apenas os dados necessários aos controles cliente.
- Não importar módulos de acesso ao Supabase ou token do GitHub no grafo de componentes cliente; marcar módulos exclusivamente de servidor com `server-only` se apropriado.

**Arquivos principais:** páginas em `app/(site)/`, `components/` e módulos de servidor em `lib/`.

**Critério de conclusão:** telas de dados são servidas pelo servidor e interatividade fica isolada nos componentes cliente necessários.

**Status:** Implementada após revisar as fronteiras atuais; as páginas e layouts já eram Server Components por padrão, então não foi necessário alterar código de execução.

**Aprendizado:** Sem `use client`, páginas e layouts do App Router são Server Components. Os dados e a maior parte do HTML ficam no servidor; um Client Component pequeno é necessário para hooks, eventos de teclado e APIs do navegador. O rótulo não se propaga dos componentes clientes para o pai: `SiteLayout`, páginas e `ShareCard` continuam Server Components.

### 7. Busca de Dados

**Objetivo:** centralizar acesso à API externa e banco, protegendo credenciais.

**Implementação prevista:**

- Criar `lib/github.ts` para perfil, repositórios e eventos públicos; enviar token apenas no cabeçalho da chamada feita no servidor.
- Criar `lib/metrics.ts` para derivar números, cinco linguagens mais frequentes, repositório com mais estrelas e padrões de atividade observados.
- Criar cliente Supabase de servidor em `lib/supabase.ts` e funções de leitura/gravação para `wrapped` e `reactions`.
- Versionar `supabase/schema.sql` com tabelas, unicidade por usuário/ano, políticas de leitura pública, chave de escrita só no servidor e função segura de incremento de visualizações sem condição de corrida.
- Definir validação dos dados recebidos e variáveis necessárias: `GITHUB_TOKEN`, `SUPABASE_URL` e `SUPABASE_SECRET_KEY` (nomes finais documentados no README).

**Arquivos principais:** `lib/github.ts`, `lib/metrics.ts`, `lib/supabase.ts`, `supabase/schema.sql`, `.env.local` (não versionar).

**Critério de conclusão:** fluxo servidor consegue obter dados, calcular métricas e persistir/ler o Wrapped sem expor segredos ao navegador.

**Status:** Implementada. Foram criados os módulos de servidor para consultar o GitHub, calcular e validar métricas e ler/gravar Wrappeds e reações no Supabase; as páginas, cards de compartilhamento e rankings agora usam registros persistidos. O pipeline `generateAndSaveWrapped` prepara a integração da ação de geração da fase 9.

**Aprendizado:** Server Components podem aguardar diretamente operações assíncronas no servidor. Os dados chegam da API do GitHub por `fetch`, são transformados em um formato validado e persistidos no Supabase; `server-only` impede que os módulos com credenciais sejam importados em componentes cliente. A chave e o token ficam em variáveis de ambiente sem prefixo `NEXT_PUBLIC_`. A API de eventos públicos fornece apenas uma amostra recente, limitada a 300 eventos, e a métrica de ritmo filtra essa amostra para 30 dias em UTC.

### 8. Sistema de Cache

**Objetivo:** reduzir chamadas repetidas e manter consultas compartilhadas atualizáveis.

**Implementação prevista:**

- Usar `'use cache'`, `cacheLife` e `cacheTag` na camada de dados do GitHub e na consulta do Ranking, respeitando as regras atuais de Cache Components.
- Aplicar tags específicas por usuário, como `wrapped-${username}`, e tags adequadas à lista do Ranking.
- Definir vida útil coerente com dados públicos e limites da API; a geração/atualização explícita deve invalidar a tag correspondente para refletir os dados recém-gravados.
- Evitar leitura de `cookies()`/`headers()` dentro de escopos cacheados; essas chamadas usam dados públicos e cliente de banco sem dependência de sessão.
- Confirmar na documentação instalada o local permitido para `updateTag` e usar `revalidateTag` apenas quando o comportamento stale-while-revalidate for o desejado.

**Arquivos principais:** funções em `lib/github.ts`, `lib/supabase.ts` e consulta de Ranking.

**Critério de conclusão:** chamadas e ranking repetidos aproveitam cache marcado, com invalidação observável ao atualizar o Wrapped.

**Status:** Implementada. As leituras de Wrapped e Ranking usam `'use cache'`, `cacheLife` e tags próprias; a leitura pública do GitHub também tem uma função cacheada. O pipeline de geração usa a função fresca do GitHub para não persistir dados antigos. A invalidação imediata após gravação depende de `updateTag` na Server Action da fase 9, pois essa API só pode ser chamada de Server Actions.

**Aprendizado:** Com Cache Components, o cache é explícito por função assíncrona. `cacheLife` define a duração e `cacheTag` permite invalidar grupos de entradas: Wrappeds usam `wrapped-{username}-{year}`, Ranking usa `ranking-{year}` e GitHub usa `github-{username}`. `updateTag` é a opção para refletir uma gravação imediatamente, mas só pode ser usada dentro de uma Server Action; `revalidateTag` é adequado quando stale-while-revalidate é desejado. O cache em memória do servidor pode não persistir entre requisições em ambientes serverless como a Vercel.

### 9. Server Actions

**Objetivo:** processar geração e reações com validação e atualização imediata da interface.

**Implementação prevista:**

- Implementar `gerarWrapped`: validar e normalizar username/ano, buscar GitHub, tratar 404/limites, calcular métricas, gravar ou atualizar o registro único e redirecionar à capa/telas.
- Implementar `reagir`: validar o tipo de reação (`fogo`, `palmas`, `uau`), persistir no banco e atualizar os dados exibidos.
- Integrar o formulário de geração e reações com `useActionState`, mostrando mensagem de validação, estado pendente e confirmação/erro.
- Chamar `updateTag` na Server Action após gerar ou atualizar: invalidar `github-${username}`, `wrapped-${username}-${year}` e `ranking-${year}`, em conformidade com a limitação documentada de uso em Server Actions.
- Garantir que a chave Supabase seja usada apenas nas ações e módulos de servidor.

**Arquivos principais:** `lib/actions.ts` ou `app/actions.ts`, formulário e controles de reação em `components/`.

**Critério de conclusão:** geração e reação funcionam com entrada validada, feedback pendente/erro e leitura atualizada após gravação.

**Status:** Implementada. `generateWrappedAction` valida o username, chama o pipeline com dados frescos do GitHub, grava/atualiza o Wrapped e redireciona à capa. `reactToWrappedAction` aceita apenas os três tipos previstos e persiste a reação. Os dois formulários usam `useActionState` para feedback e estado pendente; as ações invalidam as tags de GitHub, Wrapped e Ranking com `updateTag`.

**Aprendizado:** Server Actions são endpoints POST invocáveis pelo formulário, portanto a validação precisa ocorrer no servidor, mesmo quando há validação no HTML. `useActionState` conecta uma ação a um estado inicial e recebe o estado anterior junto do `FormData`; o terceiro retorno informa se a operação está pendente. `updateTag` deve ocorrer dentro da Server Action após persistir os dados para que a leitura seguinte não reutilize o cache antigo. O redirecionamento é feito depois da gravação e da invalidação.

### 10. API Routes (Route Handlers)

**Objetivo:** expor uma API mínima para o Wrapped salvo e registrar visualizações.

**Implementação prevista:**

- Criar `GET /api/wrapped/[usuario]` para devolver o registro persistido em JSON e responder 404 quando não existir.
- Criar `POST /api/wrapped/[usuario]/view` para incrementar `views` atomicamente usando a função do banco e devolver uma resposta adequada.
- Validar o parâmetro e definir respostas de erro sem retornar segredos ou dados internos.
- Manter as páginas do app lendo via funções de servidor; usar esses endpoints para integração/consumo HTTP previsto pela atividade, sem criar backend separado.

**Arquivos principais:** `app/api/wrapped/[usuario]/route.ts`, `app/api/wrapped/[usuario]/view/route.ts`.

**Critério de conclusão:** ambos os endpoints respondem ao contrato definido e as visualizações são incrementadas sem perda por concorrência.

**Status:** Implementada. `GET /api/wrapped/[usuario]` valida o usuário e devolve o Wrapped salvo em JSON ou 404. `POST /api/wrapped/[usuario]/view` valida o usuário, chama o incremento atômico do banco e invalida os caches do Wrapped e do Ranking. A capa chama essa rota para contabilizar as visualizações.

**Aprendizado:** Route Handlers em `app/api` recebem `Request` e retornam `Response`, expondo HTTP sem criar um backend separado. Os parâmetros de rota dinâmica são assíncronos nesta versão do Next.js. `GET` e `POST` têm contratos próprios e respostas de erro sem detalhes internos; a rota de visualização usa `revalidateTag` com expiração imediata porque `updateTag` é exclusivo de Server Actions. A soma acontece no PostgreSQL em uma única instrução `views = views + 1`, evitando atualizações perdidas em requisições concorrentes.

## Fechamento e entregáveis

Após as dez etapas:

- Atualizar o `README.md` com instalação, execução, variáveis de ambiente e tabela “requisito → arquivo(s)” para os dez recursos.
- Aplicar `supabase/schema.sql` no projeto em nuvem e configurar as mesmas variáveis na Vercel.
- Publicar o app na Vercel e manter a URL disponível até a correção.
- Revisar o histórico de commits, confirmar que `.env.local` e segredos não foram versionados e preparar os links de repositório, app e vídeo.
- Gravar vídeo narrado de até a duração definida pelo professor, avaliando criticamente o Next.js: primeira impressão, pontos positivos, dificuldades, comparação e veredito. O app serve como evidência da avaliação, não como tour de funcionalidades.

## Referências locais usadas para orientar a implementação

Guias da versão instalada em `node_modules/next/dist/docs/app/getting-started/`: `project-structure.md`, `layouts-and-pages.md`, `linking-and-navigating.md`, `fetching-data.md`, `server-and-client-components.md`, `caching.md`, `revalidating.md`, `mutating-data.md`, `route-handlers.md` e `error-handling.md`. Consultar também as referências de arquivo/API citadas nesses guias antes de implementar cada etapa, pois as convenções da versão instalada podem divergir de exemplos antigos.
