# DESIGN — cAPIvara MS

Direção: **Acervo com endpoint.** A página é um museu de Mato Grosso do Sul em que cada peça
vem de uma requisição real. História e máquina convivem sem uma engolir a outra.

## Três vozes, três famílias

| Voz | Família | Onde |
|---|---|---|
| A história | Newsreader (serifa, itálico) | textos das curiosidades, citações, a primeira frase do título |
| A interface | Archivo (eixo de largura 62–125) | títulos, navegação, anos da linha do tempo |
| A máquina | Spline Sans Mono | rotas, chaves JSON, cabeçalhos HTTP, números |

O wordmark `cAPIvaraMS` continua em Plus Jakarta Sans 700 (guia de marca).

## Paleta

| Token | Hex | Papel |
|---|---|---|
| `--night` | `#0B1510` | chão escuro (noite no Pantanal, tom da Tinta Mineral) |
| `--night-2` | `#111D16` | superfícies |
| `--ink` | `#EDEADF` | texto sobre o escuro |
| `--paper` | `#ECE8DC` | faixa do acervo (onde se lê) |
| `--mata` | `#1C5331` | Verde-Mata da marca: símbolo, botões no papel |
| `--ipe` | `#E8A93A` | Ipê-amarelo: o único acento, só em ação e estado ativo |

## Princípios

1. **Cada peça vem da API.** Placa do dia, linha do tempo e acervo mostram dados reais, nunca texto falso.
2. **A placa de museu é anotada com o JSON.** As chaves (`"titulo"`, `"fonte"`) ficam na margem como legendas.
3. **Um momento orquestrado só** (a entrada do topo). O resto é feedback: troca com blur, botão que afunda 3%, régua que desliza.

## Movimento

- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`; `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`.
- Troca de conteúdo: 220ms com `filter: blur(4px)` e opacidade.
- `prefers-reduced-motion`: sem deslocamento nem blur, só aparece.
