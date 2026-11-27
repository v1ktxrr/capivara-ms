# NOTE — cAPIvara MS, "uma requisição" (19,5 s, 1920×1080, 30 fps, com som)

**Versão 2 (2026-11-27, depois da reação do Victor):** saiu a parte do portal Meu MS News; dos efeitos, ficou só a catraca da rolagem de datas; a trilha agora é "Flying", de Karmanjakah, a partir de 220,58 s, com a volta forte da música (225,25 s) caindo na transformação do JSON em placa; um card pequeno com o crédito da música fica no canto inferior esquerdo o filme todo, com barras que seguem a energia real da trilha (`data/eq.js`). O card é a assinatura pessoal do Victor em toda apresentação de projeto.

O texto abaixo descreve a versão 1; onde diverge, vale o resumo acima e os números da seção "Números (versão 2)".

## Números (versão 2)
- `look.py film/final.mp4 --expect 19.5 --expect-audio`: G0 PASS (19,50 s, áudio presente), G2 PASS, G3 PASS (parada final de 0,83 s; último plano com 23% do filme). Som: −13,9 LUFS, pico real de −1,7 dBFS, LRA 3,4 LU.
- `lint.mjs`: G5 FAIL **só por C1, o card da música no canto**, pedido explicitamente pelo Victor como crédito. Fica como exceção decidida por ele, não como defeito a corrigir.
- Movimento médio de 1,4/255, ainda abaixo da faixa humana.

## A ideia
O filme é uma requisição de verdade. Um `curl` é digitado. O JSON real chega, e as chaves viajam até a
margem e viram as legendas da placa de museu, que é a direção "Acervo com endpoint" do site. Depois o
`?date=` volta no tempo e a placa passa por curiosidades reais de dias seguidos. "Do dia" traz a placa
de volta a hoje, e ela pousa no widget real do portal Meu MS News. Só esta marca tem a placa anotada
com o JSON e o widget no portal. Com a logo coberta, ainda é a cAPIvara MS.

## Batidas e o que cada uma compra
| s | papel | compra |
|---|---|---|
| 0–3,3 | hook | é uma API de verdade: alguém digita o comando, o Enter afunda, `200 OK` |
| 3,3–7,5 | turn | a resposta é a história de MS: o JSON vira placa, com as fontes da marca |
| 7,5–14,7 | prova (o ponto) | uma por dia, cada dia uma diferente: 27 dias de curiosidades reais em 7 s, parando para ler uma |
| 15,1–17,8 | prova | já está no ar: a mesma curiosidade de hoje no widget "Papo de Capivara" do Meu MS News |
| 17,8–22 | cta | a frase do próprio site em duas vozes, com a marca chegando de 3,5x |

## O que é real e o que é ilustrativo
- **Real:** o comando e o endereço; o JSON (dados de `/api/v1/today` de 27/11/2026, com os valores longos cortados por "…"); os 28 títulos, textos, fontes e categorias vêm de `/api/v1/today?date=` de 31/10 a 27/11/2026 (`data/dias.json`); "200 OK 96 ms" é o que a landing mostrou na captura; o widget é um print do meumsnews.com.br em 27/11/2026; botões "Do dia" e "Sortear outra", fontes, cores e marca são os da landing.
- **Ilustrativo:** a foto ao lado da placa é escolhida pela categoria, não pela curiosidade (por exemplo, a capivara de Miranda aparece em "O fóssil vivo do cerrado", que fala do tatu-canastra; isso dura 1 quadro no caminho de volta). As fotos são as quatro da landing, com os créditos do README.
- **Som:** feito em código (`audio.py`), porque não havia chave do ElevenLabs: tecla, Enter, catraca do scrub, cliques, dois sininhos, um sopro na troca para o portal, um único golpe grave na marca, um colchão de acordes por seção com respiro de cerca de 9 dB na leitura do 31/10, e silêncio com ruído de sala antes do golpe.

## Números (scripts, filme final)
- `look.py film/final.mp4 --expect 22 --expect-audio`: **G0 PASS** (22,00 s, áudio presente); **G2 PASS** (nenhuma sequência de mais de 3 quadros vazios); **G3 PASS** (parada final de 0,77 s, último plano com 19% do filme).
- Som: −15,6 LUFS integrado, pico real de −1,2 dBFS, LRA 2,8 LU, 100% audível, sem bandeiras.
- `lint.mjs film/index.html`: **G5 PASS**. Sobram avisos, não falhas: T1 (digitação ao lado de texto grande, aceitável porque é o próprio prompt do produto) e C5 (rótulos mono, que são as chaves JSON da placa, a ideia do filme).
- Movimento médio de 2,0/255, abaixo da faixa de filmes humanos (mediana 6,8). É um filme de leitura: a energia está no scrub e nas trocas, e as pausas servem para ler. Fica como pergunta, não como defeito declarado.
- **G1 e G4, a olho na folha:** o texto de prova tem no mínimo 0,04 H no JSON (44 px) e nos títulos (56 px a 67 px com a câmera); a placa ocupa de 0,76 W a 0,95 W. No portal, o widget ocupa cerca de 0,97 W, mas o corpo do texto do widget fica em ~25 px (abaixo de 0,04 H); o título dele fica em ~42 px. Um foco por quadro: placa, JSON, widget ou frase.

## Cada quadro da folha, em uma frase
1. O comando sendo digitado no centro, sobre as curvas de nível; foco no cursor de texto.
2. O comando completo, com o `200 OK` pequeno embaixo.
3. O JSON real chegando linha a linha sob a requisição.
4. As chaves do JSON viajando até a margem da placa.
5–6. A placa de hoje (Vanerão) com título, texto, fonte e a foto do tereré; o cursor entra.
7–8. O scrub em movimento: data de 23/11 e de 04/11, títulos reais trocando, foto do rio de Bonito.
9. Parada em 31/10, "Inventário do Pantanal acha 104 peixes novos", com o rio de Bonito.
10. Volta rápida: 14/11 passando com a capivara (foto por categoria).
11. De volta a hoje, a placa completa.
12–13. O widget real "Papo de Capivara" no portal, com a mesma curiosidade.
14–16. A marca, a frase do site em duas vozes e o fim em leve recuo.

## O que eu ainda melhoraria
- No portal, uma câmera mais próxima do título do widget (hoje o corpo do texto fica pequeno).
- Uma foto por curiosidade, em vez de por categoria, se houver fotos com licença livre.
- Trilha com instrumento de verdade (ou ElevenLabs), mantendo os mesmos pontos de corte.
- O movimento médio está abaixo da faixa humana; se o feed pedir mais energia, encurtar a leitura do JSON.

Não certifico o filme como bom: a palavra final é de quem assiste.
