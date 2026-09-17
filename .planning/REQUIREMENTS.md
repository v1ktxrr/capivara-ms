# Requirements - API Curiosidades Mato Grosso do Sul

## Functional Requirements (FR)

- **FR-1 [Data Extraction]**: Extrair e sanitizar rigorosamente as 385 curiosidades do arquivo `Curiosidades-MS.rtf`, convertendo formatações RTF/acentuações para UTF-8 limpo em `data/curiosidades.json` com campos `id`, `titulo`, `curiosidade`, `fonte`.
- **FR-2 [Daily Curiosity Engine]**: Garantir um endpoint `GET /api/v1/today` que retorne deterministicamente a mesma curiosidade para o mesmo dia do ano (fuso `America/Campo_Grande`).
- **FR-3 [Random Curiosity Engine]**: Endpoint `GET /api/v1/random` para retornar uma curiosidade aleatória a cada requisição.
- **FR-4 [Search & Pagination API]**: Endpoint `GET /api/v1/curiosities` suportando busca por palavra-chave (`?q=...`), paginação (`?page=...&limit=...`) e ordenação.
- **FR-5 [Get by ID]**: Endpoint `GET /api/v1/curiosities/:id` para obter uma curiosidade específica.
- **FR-6 [Embeddable Web Widget]**: Script client-side `GET /widget.js` e endpoint iframe `GET /embed` que insere um card estilizado e responsivo da curiosidade do dia em qualquer site via `<script>` ou `<iframe>`.
- **FR-7 [Landing Page & Documentation]**: Página principal interativa apresentando a API, estatísticas (385 curiosidades), testador de requisições ao vivo e gerador de snippet de código (HTML/JS, React, Python, cURL).

## Non-Functional Requirements (NFR)

- **NFR-1 [Performance]**: Respostas de API em < 20ms utilizando carregamento in-memory dos dados JSON.
- **NFR-2 [CORS & Accessibility]**: Cabeçalhos CORS abertos (`*`) para permitir consumo por qualquer domínio de site.
- **NFR-3 [UI/UX Quality]**: Landing page moderna com tema escuro inspirada nas cores pantaneiras (tons terrosos, verde ipê/pindaíba, azul bonito), tipografia legível e animações suaves.
