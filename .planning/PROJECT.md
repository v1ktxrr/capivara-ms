# API Curiosidades de Mato Grosso do Sul (MS)

## Vision
Uma API pública, leve e eficiente para disponibilizar 385 curiosidades culturais, históricas, geográficas e ecológicas sobre Mato Grosso do Sul. O objetivo primário é permitir a integração em sites e blogs através de requisições HTTP (REST/JSON) e através de um Widget embeddable pronto para uso que exibe a "Curiosidade do Dia".

## Target Audience & Integrations
- Desenvolvedores web criando sites e portais sobre Mato Grosso do Sul.
- Sites de notícias, blogs locais e portais de turismo.
- Desenvolvedores de aplicativos mobile e bots (WhatsApp/Telegram/Discord).

## Core Requirements
1. **Parser de Dados**: Converter `Curiosidades-MS.rtf` em um conjunto de dados limpo e estruturado em JSON (`data/curiosidades.json`).
2. **Algoritmo da Curiosidade do Dia**: Seleção determinística baseada na data do calendário (fuso `America/Campo_Grande`).
3. **Endpoints REST**:
   - `GET /api/v1/today` - Curiosidade do dia.
   - `GET /api/v1/random` - Curiosidade aleatória.
   - `GET /api/v1/curiosities` - Lista paginada e com busca por termo.
   - `GET /api/v1/curiosities/:id` - Busca por ID (1 a 385).
4. **Widget Embeddable JS / HTML**:
   - `<script src="/widget.js" data-theme="dark"></script>` para inclusão em 1 linha de código em qualquer site.
5. **Documentação & Landing Page**:
   - Interface web moderna, responsiva e elegante (estética sul-mato-grossense/pantaneira moderna em dark mode) demonstrando os endpoints, gerador de snippets de código (JS, Python, cURL, HTML Widget) e testador de API ao vivo.

## Tech Stack
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js com CORS liberado (`Access-Control-Allow-Origin: *`)
- **Data**: JSON em memória (com validação e utilitários de parser em Python/JS)
- **Styling Landing/Widget**: CSS Custom Properties, Glassmorphism, Design Responsivo
