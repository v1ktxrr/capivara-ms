# Project Roadmap - API Curiosidades MS

## Phase 1: Extração e Tratamento dos Dados (Data Pipeline)
- [ ] Criar script de extração e conversão de RTF para JSON em Python (`scripts/parse_rtf.py`).
- [ ] Validar e sanitizar 385 curiosidades (verificar UTF-8, formatação de títulos, textos e fontes).
- [ ] Gerar `src/data/curiosidades.json`.

## Phase 2: API Backend (Node.js & Express)
- [ ] Inicializar projeto Node.js (`package.json`, Express, CORS).
- [ ] Implementar utilitário da "Curiosidade do Dia" determinística por hash de data (`src/utils/daily.js`).
- [ ] Criar rotas `/api/v1/today`, `/api/v1/random`, `/api/v1/curiosities`, `/api/v1/curiosities/:id`.
- [ ] Implementar middleware de erro e headers CORS.

## Phase 3: Widget Embeddable & Iframe
- [ ] Criar script `public/widget.js` para fácil incorporação em sites externos.
- [ ] Criar rota/view `/embed` para suporte a iframe responsivo.

## Phase 4: Landing Page & Playground Interativo
- [ ] Desenvolver interface web premium em `public/index.html` e `public/style.css`.
- [ ] Adicionar playground para testes da API, exibição da curiosidade do dia e gerador de códigos de integração.

## Phase 5: Testes, Verificação e Preparação para Deploy
- [ ] Testar todos os endpoints e filtros.
- [ ] Testar o widget embed em um arquivo de teste HTML.
- [ ] Documentar instruções de deploy.
