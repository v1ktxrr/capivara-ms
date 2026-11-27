<p align="left">
  <img src="brand/capivara-ms-horizontal.svg" alt="cAPIvara MS" height="64">
</p>

# cAPIvara MS

[![Testes](https://github.com/v1ktxrr/capivara-ms/actions/workflows/testes.yml/badge.svg)](https://github.com/v1ktxrr/capivara-ms/actions/workflows/testes.yml)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green.svg)](LICENSE)
[![No ar](https://img.shields.io/badge/no%20ar-capivara.meumsnews.com.br-orange.svg)](https://capivara.meumsnews.com.br)

**Uma API aberta para manter viva e espalhar a história de Mato Grosso do Sul.**

Muito aconteceu por aqui antes de 1977, e muito continua acontecendo. Quase nada disso chega nos
livros. A cAPIvara MS junta curiosidades sobre a história, a cultura, a natureza e a economia de Mato
Grosso do Sul num acervo aberto, que cresce com quem conhece uma boa história, e entrega uma por dia,
de graça, para qualquer site, aplicativo ou bot.

[![Landing da cAPIvara MS: a curiosidade do dia aparece como uma placa de museu anotada com as chaves do JSON](docs/img/landing-topo.jpg)](https://capivara.meumsnews.com.br)

**No ar em https://capivara.meumsnews.com.br.** Sem cadastro, sem chave e com CORS liberado:

```bash
curl "https://capivara.meumsnews.com.br/api/v1/today?format=text"
```

```text
*A invasão do sul e o Vanerão*

A explosão do agronegócio trouxe uma onda gigante de agricultores do sul do Brasil para o estado.
Além do culto ao churrasco, eles trouxeram o "Vanerão" na bagagem, um ritmo de acordeão acelerado
que dominou as festas e bailes rurais do interior de MS.

📍 Fonte: Wild Expedition MS / Regional Cuisine
```

## O que tem dentro

- **Centenas de curiosidades**, e o número cresce (o total atual sai em
  [`/api/v1/stats`](https://capivara.meumsnews.com.br/api/v1/stats)), em 8 categorias: cultura, economia, fauna, flora, gastronomia, geografia,
  história e turismo. Cada uma traz a fonte, e as mais novas trazem o link para conferir.
- **Curiosidade do Dia**, a mesma para todo mundo e trocada à meia-noite no horário de Campo Grande.
- **Busca** que ignora acentos, **filtro por categoria**, item aleatório e paginação.
- **Texto pronto para bots** de WhatsApp, Telegram e Discord (`?format=text`).
- **Widget** de uma linha para embutir em qualquer site.

Ela já alimenta o widget "Papo de Capivara" do portal [Meu MS News](https://meumsnews.com.br).

## A landing

A página em [capivara.meumsnews.com.br](https://capivara.meumsnews.com.br) mistura a API com a
história do estado. Tudo o que ela mostra vem de requisições reais, feitas no seu navegador:

- **A placa do dia.** A Curiosidade do Dia aparece como uma placa de museu, com as chaves do JSON
  (`"titulo"`, `"curiosidade"`, `"fonte"`) servindo de legenda na margem. Um seletor troca a placa
  pela resposta crua, e dá para sortear outra ou escolher uma data.
- **Cinco séculos numa rota só.** Uma linha do tempo de 1524 até hoje, montada a partir de
  `/api/v1/curiosities?categoria=historia`.
- **O acervo.** Busca sem acento, filtro pelas 8 categorias e quatro fotos de MS que abrem a
  categoria correspondente.
- **Playground, exemplos e widget.** Qualquer rota testada ao vivo, código pronto em JavaScript,
  React, Python e cURL, e a prévia do widget nos temas claro e escuro.

| | |
|---|---|
| ![Linha do tempo da história de MS montada a partir da API](docs/img/landing-linha-do-tempo.jpg) | ![Acervo com fotos reais do Pantanal, de Bonito, do tereré e do sobá](docs/img/landing-acervo.jpg) |

São três vozes tipográficas: Newsreader para a história, Archivo para a interface e Spline Sans Mono
para a máquina. O movimento fica na entrada do topo e nas respostas a cliques, e some com
`prefers-reduced-motion`. Cores, fontes e princípios estão em [`DESIGN.md`](DESIGN.md). A landing é
HTML, CSS e JavaScript puros, em [`public/`](public).

### Créditos das fotos

Todas são fotos reais, com licença livre:

| Foto | Autor | Licença |
|---|---|---|
| [Capivara em Miranda, Pantanal de MS](https://commons.wikimedia.org/wiki/File:Wasserschwein-Capybara.JPG) | Martin Thurnherr | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br) |
| [Rio Sucuri, Bonito](https://commons.wikimedia.org/wiki/File:FlavioAndre_RioSucuri_Bonito_MS_(40367785564).jpg) | Flávio André/MTur | Domínio público |
| [Tereré com água gelada](https://www.flickr.com/photos/7404931@N05/31944289375) | Anztowa | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/deed.pt-br), recortada |
| [Sobá da Feira Central, Campo Grande](https://commons.wikimedia.org/wiki/File:Sob%C3%A1.jpg) | Flávio André/MTur | Uso livre com atribuição |

A licença MIT do projeto vale para o código e os textos, não para as fotos: cada uma segue a sua.

## Como foi feita

- **JavaScript puro, sem dependências.** A API inteira está em [`src/app.js`](src/app.js), um handler
  `Request` → `Response`. O mesmo código roda no Node ([`src/server.js`](src/server.js)) e no
  Cloudflare Workers ([`src/worker.js`](src/worker.js)).
- **Custo zero.** Roda no plano gratuito do Cloudflare Workers, com cache HTTP calculado por rota.
- **Dados revisados à mão.** A base começou com 385 itens e passou por uma limpeza: saíram 139 fatos
  repetidos, as fontes foram padronizadas e os textos foram para português do Brasil. Os itens novos
  só entram com fonte verificada.
- **Testes que guardam a qualidade.** O `npm test` valida cada item, testa todas as rotas HTTP e barra
  o mesmo fato contado duas vezes com palavras diferentes
  ([`src/utils/similar.js`](src/utils/similar.js)). Ele roda a cada push pelo GitHub Actions.

## Rodar localmente

Precisa de Node 18 ou mais novo. Não há nada para instalar.

```bash
npm start      # sobe em http://localhost:3000 (ou na porta de PORT)
npm test       # valida os dados e testa as rotas HTTP
```

## Publicar no Cloudflare Workers (grátis)

A API foi feita para o plano gratuito do Cloudflare Workers. `src/worker.js` é a entrada, e os
arquivos de `public/` (landing, widget e embed) são servidos como assets estáticos.

```bash
npm run worker:dev                              # roda localmente no runtime do Workers, em :8787
BASE_URL=http://127.0.0.1:8787 npm test          # mesmos testes, contra o Workers local
npm run worker:deploy                           # publica (pede login no Cloudflare na 1ª vez)
```

O deploy publica em `capivara-ms.<sua-conta>.workers.dev` e nos domínios listados em `routes`, no
[`wrangler.toml`](wrangler.toml). Num fork, troque esses domínios por um que esteja na sua conta do
Cloudflare, ou apague a linha `routes` para usar só o `workers.dev`.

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
| `format` | `json` \| `text` | Opcional. `json` é o padrão. `text` devolve a mensagem pronta para bots (veja abaixo). Outro valor dá 400. |

`meta`: `date`, `total_items`, `timezone`.

Para WhatsApp, Telegram ou Discord, peça `format=text`: a resposta é `text/plain` pronta para colar
(o `*título*` vira negrito no WhatsApp e no Telegram; a linha 🔗 só aparece se a curiosidade tem link da fonte).

```bash
curl "https://capivara.meumsnews.com.br/api/v1/today?format=text"
```

```text
*O japonês mais campo-grandense que existe*

O sobá chegou na mala dos imigrantes de Okinawa, mas Campo Grande deu o seu próprio toque. ...

📍 Fonte: Taxonomia Cultural e Ecológica de MS / Hashitag
🔗 https://url-da-fonte
```

### `GET /api/v1/random`

Uma curiosidade aleatória. Nunca fica em cache.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| `format` | `json` \| `text` | Opcional. Igual ao do `/today`: `text` devolve a mensagem pronta para colar no chat. |

```bash
curl "https://capivara.meumsnews.com.br/api/v1/random?format=text"
```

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
{ "success": true, "data": [{ "slug": "cultura", "total": 50 }, ...] }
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

Cole no site:

```html
<script src="https://capivara.meumsnews.com.br/widget.js" data-theme="dark"></script>
```

| Atributo | Descrição |
|---|---|
| `data-theme` | `dark` (padrão) ou `light`. |
| `data-container` | Seletor CSS de onde o card vai aparecer. Sem ele, o card aparece logo depois do `<script>`. |

O widget mostra a Curiosidade do Dia como uma placa pequena, no mesmo estilo da landing (título em
Archivo, texto em Newsreader, a rota consultada no rodapé), e tem o botão "Sortear outra". Fica isolado
em Shadow DOM, então o CSS do seu site não mexe nele, e esconde a rota quando sobra menos de 340 px.

Para usar num `<iframe>`, a página `/embed` é o mesmo widget:

```html
<iframe src="https://capivara.meumsnews.com.br/embed?theme=light" width="100%" height="380" frameborder="0"></iframe>
```

## Dados

Todas as curiosidades ficam em um arquivo só, [`src/data/curiosidades.json`](src/data/curiosidades.json).
Não há banco de dados: a API carrega o arquivo quando sobe.

## Como contribuir

**Sem programar:** [preencha o formulário de sugestão](https://github.com/v1ktxrr/capivara-ms/issues/new?template=sugerir-curiosidade.yml). Ele abre uma issue com título, texto,
categoria e fonte; a gente revisa e, se estiver tudo certo, a curiosidade entra no acervo.

**Pelo código:** para sugerir uma curiosidade nova ou corrigir uma existente, edite o JSON e abra um pull request.

1. Adicione o item no fim da lista, com o próximo `id` livre (maior id + 1). Nunca reaproveite um id
   que já foi usado.
2. Preencha `titulo`, `curiosidade`, `fonte`, `fonte_url` e `categoria` (uma das 8 listadas acima).
   `fonte_url` é o endereço da página que confirma o fato. Os itens antigos não têm esse campo;
   os novos precisam ter.
3. Escreva em português do Brasil, em um ou dois parágrafos curtos.
4. A fonte precisa permitir que alguém confira o fato: um órgão público, uma universidade, uma
   matéria de jornal ou um artigo científico.
5. Antes de colar no JSON, passe os itens novos pelo verificador. Ele confere os campos, se a
   `fonte_url` abre e se o fato já existe na base com outras palavras:

   ```bash
   npm run checar-lote -- meus-itens.json
   ```

6. Rode `npm test` antes de abrir o PR. Ele confere que cada item tem todos os campos, uma
   categoria válida, id único, título que não se repete e nenhum fato repetido.

Para pesquisar curiosidades com um agente de IA, use o prompt em
[`docs/prompt-pesquisa-curiosidades.md`](docs/prompt-pesquisa-curiosidades.md). Ele já devolve os
itens no formato que o verificador aceita.

Precisa de Node 18 ou mais novo. Não há dependências para instalar.

## Autor

Feito por **Victor** ([@v1ktxrr](https://github.com/v1ktxrr)), de Mato Grosso do Sul, como um projeto
pessoal e gratuito. Se você usa a cAPIvara MS em algum lugar, ou conhece uma história do estado que
merece estar aqui, [sugira pelo formulário](https://github.com/v1ktxrr/capivara-ms/issues/new?template=sugerir-curiosidade.yml) ou abra um pull request.

## Licença

[MIT](LICENSE): vale para o código e para os textos das curiosidades. As fotos da landing têm licença
própria, listada em [Créditos das fotos](#créditos-das-fotos).
