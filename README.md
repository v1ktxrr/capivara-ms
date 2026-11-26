# API Curiosidades MS

API pública REST/JSON com 246 curiosidades sobre Mato Grosso do Sul: Curiosidade do Dia, busca,
item aleatório e um widget para embutir em sites. Node puro, sem dependências.

```bash
npm start      # sobe em http://localhost:3000 (ou na porta de PORT)
npm test       # valida os dados e testa as rotas HTTP
```

## Formato das respostas

Sucesso:

```json
{ "success": true, "meta": { ... }, "data": { ... } }
```

Erro (400, 404 ou 405):

```json
{ "success": false, "error": "mensagem em português" }
```

Todas as rotas aceitam `GET` e `HEAD`, com CORS liberado (`Access-Control-Allow-Origin: *`).
As rotas abaixo também respondem sem o `/v1` (`/api/today` etc.), mas use a versão com `/v1`.

Cada curiosidade tem este formato:

```json
{
  "id": 1,
  "titulo": "O japonês mais campo-grandense que existe",
  "curiosidade": "O sobá chegou na mala dos imigrantes de Okinawa...",
  "fonte": "Taxonomia Cultural e Ecológica de MS / Hashitag",
  "categoria": "gastronomia"
}
```

Categorias: `cultura`, `economia`, `fauna`, `flora`, `gastronomia`, `geografia`, `historia`, `turismo`.
Cada curiosidade tem uma só.

Os ids não são sequenciais: duplicados foram removidos sem renumerar, para que nenhum id mude de
item. Um id removido dá 404.

## Rotas

### `GET /api/v1/today`

A Curiosidade do Dia. A escolha é determinística: a mesma data sempre devolve a mesma curiosidade,
e ela troca à meia-noite no horário de Campo Grande (`America/Campo_Grande`).

| Parâmetro | Tipo | Descrição |
|---|---|---|
| `date` | `AAAA-MM-DD` | Opcional. Mostra a curiosidade de outro dia. Data inválida dá 400. |

`meta`: `date`, `total_items`, `timezone`.

### `GET /api/v1/random`

Uma curiosidade aleatória. Nunca fica em cache.

### `GET /api/v1/curiosities`

Lista paginada, com busca opcional.

| Parâmetro | Padrão | Descrição |
|---|---|---|
| `q` (ou `search`) | — | Procura no título, no texto e na fonte. Ignora acento e maiúsculas: `soba` encontra "sobá". |
| `page` | `1` | Inteiro maior que zero. |
| `limit` | `20` | Inteiro maior que zero. Acima de 100 vira 100. |
| `categoria` | — | Só itens dessa categoria. Combina com `q`. Categoria que não existe dá 400. |

`page` ou `limit` inválidos (`abc`, `0`, negativo, decimal) dão 400.

`meta`: `page`, `limit`, `total`, `total_pages`, `query`, `categoria`.

### `GET /api/v1/categorias`

As categorias e quantas curiosidades cada uma tem:

```json
{ "success": true, "data": [{ "slug": "cultura", "total": 45 }, ...] }
```

```bash
curl "http://localhost:3000/api/v1/curiosities?q=pantanal&limit=5"
```

### `GET /api/v1/curiosities/:id`

Uma curiosidade pelo `id`. Um id que não existe dá 404.

### `GET /api/v1/stats`

Total de curiosidades e dados básicos do estado.

## Cache

| Rota | `Cache-Control` |
|---|---|
| `/today` | `public, max-age=<segundos até a meia-noite em MS>` |
| `/today?date=...` | `public, max-age=86400` |
| `/random` | `no-store` |
| `/curiosities`, `/curiosities/:id`, `/categorias`, `/stats` | `public, max-age=3600` |
| arquivos estáticos (`/widget.js`, `/embed`, `/`) | `public, max-age=3600` |
| qualquer erro | `no-store` |

Os dados só mudam quando há um deploy novo. Por isso, depois de atualizar o JSON, um cache pode
servir a versão antiga por até 1 hora.

## Widget

Cole no site, trocando o endereço pelo domínio onde a API está publicada:

```html
<script src="https://SEU-DOMINIO/widget.js" data-theme="dark"></script>
```

| Atributo | Descrição |
|---|---|
| `data-theme` | `dark` (padrão) ou `light`. |
| `data-container` | Seletor CSS de onde o card vai aparecer. Sem ele, o card aparece logo depois do `<script>`. |

O widget mostra a Curiosidade do Dia e tem um botão para trocar por uma aleatória. Há também a
página `/embed`, para usar num `<iframe>`.

## Dados

As curiosidades ficam em `src/data/curiosidades.json`. **Esse arquivo é a fonte oficial dos dados:**
edite nele. Ele foi extraído de `Curiosidades-MS.rtf` com `scripts/parse_rtf.py` e depois limpo
(duplicados removidos, fontes padronizadas) e categorizado à mão. Por isso o `npm run parse-data`
se recusa a sobrescrever o JSON; com `--force` ele reextrai do RTF e apaga esse trabalho.

O `npm test` confere que cada item tem todos os campos, uma categoria válida, id único e título
que não se repete.
