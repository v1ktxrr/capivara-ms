# cAPIvara MS — filme 16:9, 24 s

## PAGE
- **Problema:** pouca gente conhece a história de MS; uma API "de curiosidades" soa abstrata.
- **Público:** devs e gente de comunicação no X e no LinkedIn, no feed, muitas vezes sem som.
- **Objetivo:** entender em 5 s que é uma API de verdade e ver que já está no ar num portal.
- **Emoção:** de "mais uma API" para "olha, isso conta a história de MS todo dia".

## Inventário da marca
| Olhar | Resposta |
|---|---|
| Logo | busto de capivara, chapado, claro sobre a noite |
| Controle principal | a requisição `GET /api/v1/today` e o seletor de data (`?date=`), botões "Do dia" e "Sortear outra" |
| Material | o JSON e as curiosidades reais, fotos reais de MS (Commons/Flickr) |
| Verbo | entregar uma por dia |
| Sucesso | a curiosidade aparece no widget "Papo de Capivara" do portal Meu MS News |
| Voz | editorial, frase curta: "Mato Grosso do Sul tem história. Agora ela tem endpoint." |
| Cor | noite #0B1510 + curvas de nível; ipê #E8A93A só em ação; verde #9FD3AD nas chaves JSON |
| Tipo | Newsreader (a história), Archivo largo (interface), Spline Sans Mono (a máquina) |
| Nunca faria | glitch, neon, foguete, número inventado |

## Ideias
1. (descartada) Capivara andando no Pantanal com o título por cima: a primeira associação do nome.
2. Ensaio tipográfico com a frase do site: bonito, mas não prova que a API existe.
3. **Escolhida: documentário de uma requisição.** Um `curl` de verdade, o JSON real chega e as chaves viram as legendas da placa de museu; o `?date=` volta no tempo e a placa passa por curiosidades reais de dias seguidos; "Do dia" traz de volta para hoje e a placa pousa no widget real do portal. Só esta marca tem a placa anotada com o JSON e o widget no portal: com a logo coberta, ainda é a cAPIvara MS.

## Mundo
Chão: a noite com as curvas de nível da landing; durante o scrub, as fotos reais de MS acendem atrás da placa conforme a categoria. Luz: o ipê só no que está agindo. Profundidade: foto borrada atrás, placa, cursor na frente. Textura: grão leve no render. O portal entra como mundo claro (a prova fora de casa), e o fim volta para a noite.

## Batidas (30 fps, 720 f)
| f | papel | compra | o que move | passagem |
|---|---|---|---|---|
| 0-88 | hook | é uma API de verdade, alguém está chamando | `curl capivara.meumsnews.com.br/api/v1/today` digitado no próprio prompt; Enter afunda; `200 OK 96 ms` | a linha sobe e vira o cabeçalho da placa |
| 88-225 | turn | a resposta é a história de MS | JSON real chega linha a linha; as chaves viajam até a margem e viram legenda; título e texto ganham as fontes da marca | — |
| 225-440 | **proof (o ponto)** | uma por dia, todo dia uma diferente | cursor clica na data; os dias voltam (27/11 → 31/10), títulos reais e fotos trocam; para em "Inventário do Pantanal acha 104 peixes novos"; "Do dia" rola de volta a hoje | a placa recua |
| 440-590 | proof | já está no ar | corte em movimento para o widget real "Papo de Capivara" no Meu MS News com a mesma curiosidade | corte seco para a noite |
| 590-720 | cta | quem fez e onde | marca chega de 3,5x; a frase do site em duas vozes; a requisição como endereço | termina em drift, 1 s |

Momento de print: o scrub no meio, com a foto de Bonito acesa, a data rolando e um título real voando.
