# Rodada 2: divisão de temas entre agentes

> O prompt-base é `docs/prompt-pesquisa-curiosidades.md` (lista de 448 títulos, atualizada em 2026-11-27).
> Cole o prompt-base inteiro e, **logo antes de "Não há limite de quantidade"**, acrescente o bloco
> do agente. Eles dividem o território para não trazerem os mesmos fatos.

## Bloco para o Antigravity (municípios A–M e natureza)

FOCO DESTA RODADA: comece pelos municípios de MS em ordem alfabética de **Água Clara a Maracaju**
(um a dois fatos por município, só os que surpreendem) e depois natureza (flora, fauna,
paleontologia, cavernas). Priorize **flora e turismo**. Evite repetir o que o outro agente cobre
(municípios de Miranda a Vicentina, história, cultura, economia e gastronomia).

## Bloco para o Hermes (municípios M–V e sociedade)

FOCO DESTA RODADA: comece pelos municípios de MS em ordem alfabética de **Miranda a Vicentina**
(um a dois fatos por município, só os que surpreendem) e depois história, cultura, economia,
esportes, imigração e povos indígenas. Priorize **economia e cultura**. Evite repetir o que o
outro agente cobre (municípios de Água Clara a Maracaju, flora, fauna e turismo).

## Depois que eles responderem

Salve cada lote em arquivo `.json` e rode `npm run checar-lote -- arquivo.json`; a checagem de
duplicados e de fonte fica comigo.

## Rodada 3 (lista de 448 títulos)

Mesma divisão, com o foco ajustado ao que falta na base (gastronomia, economia e fauna):

- **Antigravity:** municípios de Água Clara a Maracaju que **ainda não aparecem** na lista de
  títulos, depois fauna e gastronomia.
- **Hermes:** municípios de Miranda a Vicentina que **ainda não aparecem** na lista, depois
  economia (indústria, mineração em Corumbá/Urucum, logística ferroviária e hidroviária).

Prompts prontos: `.claude/prompts/antigravity.md` e `.claude/prompts/hermes.md` (fora do Git).
