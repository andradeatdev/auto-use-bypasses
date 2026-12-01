# Busca automatizada de links de teste — design

Data: 2026-12-01

## Contexto

`TEST_LINKS.md` lista cerca de 130 serviços, mas quase todos os blocos estão vazios. O README pede pelo menos 3 links por host para considerar um novo suporte. Hoje esses links são coletados manualmente em issues de repositórios de adblock/bypass e posts do subreddit do uBlock Origin.

## Objetivo

Criar uma ferramenta que, dado o nome de um serviço, encontre shortlinks reais em fontes públicas, valide-os levemente e preencha os buracos do `TEST_LINKS.md`, mantendo um registro auditável da origem de cada link.

A ferramenta deve virar parte do repositório e ser executada imediatamente para tentar preencher o arquivo.

## Não-objetivos

- Resolver CAPTCHAs, burlar paywalls ou automatizar cliques em páginas de shortlink.
- Visitar o destino final dos links encontrados.
- Fazer scraping de páginas protegidas por login ou que exigem aceite de cookies.
- Armazenar o conteúdo de issues/posts: apenas a URL encontrada e o permalink de origem.

## Decisões tomadas

| Decisão | Escolha |
| --- | --- |
| Estrutura | Um script com dois modos, adaptadores internos em paralelo |
| Credenciais | Nenhuma obrigatória; `GITHUB_TOKEN` opcional amplia os limites |
| Saída | Atualiza `TEST_LINKS.md` e grava JSON de auditoria |
| Validação | `HEAD`/`GET` leve com timeout e concorrência limitada |

## Arquitetura

Arquivo único: `scripts/find-links.js`, ESM, executável com Bun ou Node.

### Modo termo

```sh
bun scripts/find-links.js "bstshrt"
bun scripts/find-links.js "bstshrt" --json results.json
```

1. Resolve o termo para um ou mais domínios esperados.
2. Dispara os adaptadores em paralelo com `Promise.allSettled`.
3. Extrai, normaliza, deduplica e valida as URLs.
4. Imprime JSON no stdout (ou grava em `--json`).

### Modo `--all`

```sh
bun scripts/find-links.js --all
bun scripts/find-links.js --all --concurrency 4
```

1. Lê os cabeçalhos `- Nome` do `TEST_LINKS.md`.
2. Executa o modo termo para cada cabeçalho em uma fila com concorrência limitada (padrão 4).
3. Mescla os resultados no `TEST_LINKS.md`, preenchendo somente linhas `-` vazias até 3 por bloco.
4. Grava `scripts/link-search-results.json` com a origem de cada link.

## Fontes (adaptadores)

Cada adaptador recebe `{ term, domains, signal }` e devolve `{ items, error? }`, onde cada item tem `url`, `title`, `snippet`, `permalink` e `source`.

| Fonte | Como consulta | Autenticação |
| --- | --- | --- |
| GitHub Issues | `GET /search/issues?q=<termo>+is:issue` | Não; token opcional aumenta o limite |
| GitHub Code | `GET /search/code?q=<dominio>` | Só com `GITHUB_TOKEN` |
| GitLab | `GET /api/v1/search?scope=blobs` no gitlab.com, limitado a projetos públicos | Não |
| Codeberg / Gitea | `GET /api/v1/search/code` quando disponível; fallback para issues de repositórios conhecidos | Não |
| Reddit | `https://www.reddit.com/search.json?q=<termo>` e busca em `r/uBlockOrigin` | Não |
| PullPush | `https://api.pullpush.io/reddit/search/comment/?q=<termo>` | Não; fallback do Reddit |

Regras comuns:

- User-Agent descritivo e `Accept: application/json`.
- Timeout por requisição (8s) e no máximo 2 páginas por fonte.
- Backoff curto em 429/403; depois desiste daquela fonte.
- `Promise.allSettled`: falha isolada não aborta as demais.
- Sem consultas com termos vazios e sem mais de uma requisição simultânea por fonte.

## Resolução de domínios

- Se o nome contém `.` (ex.: `bstlar.com`), ele é o domínio.
- Se não contém, tenta `nome.com`, `nome.in`, `nome.io` e aliases conhecidos de um mapa pequeno no próprio script.
- Exemplos de aliases: `BstShrt` → `bstshrt.com`, `BoostyLink` → `boostylink.com`, `Cutty` → `cuttty.com`, `Linkvertise` → `linkvertise.com`.
- Aliases ausentes podem ser adicionados ao mapa sem mudar a arquitetura.

## Extração e filtros

1. Encontrar URLs em `title`, `snippet` e `body` com regex que suporta texto puro, Markdown e JSON escapado.
2. Remover pontuação final, fechar chaves de Markdown e decodificar entidades HTML básicas.
3. Manter apenas http/https e domínios da lista resolvida (subdomínios permitidos).
4. Descartar `example.com`, `example.org`, `localhost`, IP local, `*` e URLs de shortlink cujo caminho tenha menos de 3 caracteres. Serviços de paste aceitam caminho curto.
5. Deduplicar por URL canônica (domínio em minúsculas, sem fragmento, query significativa preservada).
6. Descartar URLs já presentes no bloco do serviço.

## Validação HTTP

- `HEAD` primeiro; se a fonte responder 405/501, tentar `GET` com `Range: bytes=0-0` e abortar o body.
- Timeout de 5s por URL, no máximo 8 em paralelo.
- Aceitar 2xx e 3xx; marcar o restante como `invalid` com o status obtido.
- Não seguir redirects além do primeiro salto necessário para classificar o status.
- Nunca navegar até o destino final.

## Saída

`TEST_LINKS.md`:

- Preserva cabeçalhos, links existentes e ordem.
- Preenche até 3 linhas vazias por bloco, uma URL por linha, no formato `  - https://...`.
- Se sobrarem menos de 3 links válidos, deixa as linhas restantes vazias.

`scripts/link-search-results.json`:

```json
{
  "generatedAt": "2026-12-01T00:00:00Z",
  "terms": [
    {
      "term": "BstShrt",
      "domains": ["bstshrt.com"],
      "results": [
        {
          "url": "https://bstshrt.com/abc123",
          "source": "github-issues",
          "permalink": "https://github.com/org/repo/issues/1",
          "status": 200,
          "used": true
        }
      ],
      "errors": []
    }
  ]
}
```

`used` indica se o link foi gravado no `TEST_LINKS.md`.

## Tratamento de erros

- Fonte indisponível: registra em `errors` e segue.
- Arquivo `TEST_LINKS.md` ausente ou formato inesperado: aborta com mensagem clara, sem escrita parcial.
- Escrita atômica: monta o conteúdo novo em memória e substitui o arquivo de uma vez.
- `--json` com caminho inválido: aborta antes de qualquer busca.

## Testes

- Testes unitários com fixtures de snippets do GitHub, GitLab, Codeberg, Reddit e PullPush.
- Casos: URL em Markdown, URL escapada em JSON, pontuação final, domínio errado, duplicata, link já existente no bloco.
- Teste de mesclagem do `TEST_LINKS.md` com arquivo temporário: preserva existentes, completa até 3, não apaga blocos vazios.
- Teste com adaptadores mockados para verificar paralelismo e isolamento de falhas.
- Execução real com `--all`, seguida de revisão manual do JSON.

## Critérios de aceite

- `bun scripts/find-links.js "bstshrt"` imprime JSON com links, fontes e permalinks.
- `bun scripts/find-links.js --all` roda sem credenciais e não quebra quando uma fonte falha.
- Com `GITHUB_TOKEN`, a busca no GitHub Code passa a ser usada.
- Links inválidos não entram no `TEST_LINKS.md`, mas aparecem no JSON com status.
- O `TEST_LINKS.md` resultante mantém todos os cabeçalhos e links pré-existentes.

## Riscos

- Rate limit e bloqueios: mitigados por concorrência baixa, backoff e fontes alternativas.
- Falsos positivos: mitigados por filtro de domínio e validação HTTP.
- Links mortos após a coleta: registrados no JSON para revisão.
- Mudanças na API do Reddit: PullPush serve como fallback.
