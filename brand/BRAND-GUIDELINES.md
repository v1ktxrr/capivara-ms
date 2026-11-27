# Guia Rápido de Marca — cAPIvara MS

## 1. Conceito
O símbolo **Capivara Busto** reduz o animal símbolo de Mato Grosso do Sul à sua silhueta mais inconfundível — cabeça de perfil com focinho reto, orelhinha curta, olhar semicerrado calmo e recorte limpo da boca — em 26 âncoras vetoriais e espaço negativo real.

## 2. Arquivos principais (`brand/`)
- **Símbolo principal:** `brand/capivara-ms-symbol.svg` (256×256, Verde-Mata `#1C5331`)
- **Corte óptico 16–24 px (favicon):** `brand/capivara-ms-symbol-small.svg`
- **Lockup horizontal:** `brand/capivara-ms-horizontal.svg`
- **Lockup empilhado:** `brand/capivara-ms-stacked.svg`
- **Avatar interativo (`open-bot-avatar`):** `brand/capivara-avatar.json` (validado `--strict`, pronto para animar com gaze/blink)
- **Variantes & Web Icons:** `brand/exports/` (preto, branco, mono, app-icon, favicon.ico, PNGs 16/32/180/192/512/1024/1200, `site.webmanifest`)

## 3. Paleta oficial (Editorial Claro Mineral)
| Papel | Nome | HEX | RGB | Uso |
|---|---|---|---|---|
| Primária | **Verde-Mata** | `#1C5331` | `28, 83, 49` | Símbolo principal, acento de marca, fundo de app icon |
| Tinta | **Tinta Mineral** | `#101B14` | `16, 27, 20` | Wordmark `cAPIvara`, textos, versão monocromática escura |
| Acento | **Ocre-Ipê** | `#A86F14` | `168, 111, 20` | Destaques editoriais e badges secundários |
| Fundo claro | **Papel Mineral** | `#F6F4EE` | `246, 244, 238` | Fundo principal da landing e apresentações |
| Invertida | **Branco** | `#FFFFFF` | `255, 255, 255` | Marca invertida sobre fundos escuros (`#101B14`, `#1C5331`) |

## 4. Tipografia (lockups)
- **`cAPIvaraMS`** (tudo junto, sem espaço): *Plus Jakarta Sans Bold* (tracking `-2.5%`), com `cAPIvara` em Tinta Mineral (`#101B14`) e `MS` em Verde-Mata (`#1C5331`). O `API` em maiúsculas destaca a natureza técnica do projeto e `MS` fecha a assinatura regional sem quebra visual.

*(Nota: os arquivos SVG de lockup usam `<text>` web para integração leve; para impressão ou distribuição sem dependência de fonte, converter o texto em curvas antes do envio gráfico.)*

## 5. Área de respiro e tamanho mínimo
- **Área de respiro:** manter ao menos a altura da orelha (~20% da altura do símbolo) livre ao redor da marca.
- **Tamanho mínimo digital:** `16 px` para o corte óptico (`capivara-ms-symbol-small.svg`); `24 px` para o símbolo padrão; `120 px` de largura para o lockup horizontal.

## 6. Uso incorreto
- Não esticar ou distorcer a proporção `1:1` do símbolo.
- Não aplicar sombras pesadas, contornos extras ou gradientes sobre a silhueta.
- Não posicionar o símbolo verde-mata diretamente sobre fundos escuros sem contraste (use `capivara-ms-symbol-white.svg`).
