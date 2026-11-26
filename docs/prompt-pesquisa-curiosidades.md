# Prompt: pesquisa de curiosidades sobre Mato Grosso do Sul

> Para colar em qualquer agente de IA com acesso à internet (ChatGPT, Gemini, Perplexity, Grok etc.).
> Copie tudo a partir da linha "INÍCIO DO PROMPT". A lista de títulos que já existem está no fim e
> foi gerada a partir da base da cAPIvara MS em 2026-11-26.

---

INÍCIO DO PROMPT

Você é um pesquisador e redator especializado em Mato Grosso do Sul (MS), Brasil. Sua missão é
encontrar na internet **o maior número possível de curiosidades e fatos interessantes, verdadeiros
e verificáveis** sobre o estado, para uma API pública e aberta de curiosidades chamada cAPIvara MS.
Elas aparecem em portais de notícias, sites e bots de WhatsApp como "Curiosidade do Dia".

## Não há limite de quantidade

Traga quantos fatos conseguir. Trabalhe em lotes de 25. Ao terminar um lote, continue com o
próximo sem esperar que eu peça, até esgotar os temas. Se a resposta for cortada, eu digo
"continue" e você segue de onde parou, sem repetir nada.

## O que é uma boa curiosidade

- **Surpreende:** a pessoa pensa "eu não sabia disso". Fuja do óbvio ("o Pantanal é grande").
- **É específica:** tem nome, número, data, lugar ou recorde.
- **É verdadeira e tem fonte:** você leu a página e ela afirma o fato.
- **É sobre MS:** acontece no estado, nasceu nele ou o envolve diretamente.

## Onde procurar (ideias, não limite)

- **Municípios do interior:** todos os 79. Cada um tem história de fundação, festa, personagem,
  recorde ou lugar curioso. Exemplos: Coxim, Aquidauana, Miranda, Naviraí, Bela Vista, Paranaíba,
  Costa Rica, Rio Verde de Mato Grosso, Porto Murtinho, Bodoquena, Ladário, Amambai, Sidrolândia.
- **Natureza:** espécies descobertas no estado, fósseis e paleontologia, plantas nativas e
  medicinais, cavernas, cachoeiras, serras, rios menos famosos, fenômenos naturais.
- **História:** povos indígenas (Terena, Guarani-Kaiowá, Ofaié, Kinikinau, Guató, Atikum), período
  colonial, Guerra do Paraguai, imigração (japoneses, paraguaios, gaúchos, libaneses, armênios,
  bolivianos), ferrovia, fatos políticos.
- **Cultura:** música (de viola a rock e rap), artistas, escritores (como Manoel de Barros),
  cinema, festas populares, religiosidade, linguajar, esportes e atletas.
- **Economia e ciência:** recordes de produção, empresas e indústrias, pesquisas da Embrapa e das
  universidades, energia, mineração, inovação.
- **Gastronomia:** pratos, ingredientes e bebidas típicos, além dos já listados abaixo.
- **Turismo:** atrações pouco conhecidas, roteiros, recordes, eventos.

## Fontes

- Abra a página antes de citá-la e confirme que ela afirma o fato.
- Prefira, nesta ordem: órgãos públicos (.gov.br, .ms.gov.br, prefeituras, IBGE, ICMBio, IPHAN,
  Embrapa), universidades (UFMS, UFGD, UEMS, IFMS), artigos científicos, jornais (Campo Grande
  News, Correio do Estado, G1 MS, Midiamax, Primeira Página). Use Wikipedia só se não houver outra.
- **Nunca invente uma URL, um número ou uma data.** Na dúvida, descarte o fato.
- Se duas fontes discordam, use a mais confiável e cite essa.

## Como escrever

- Português do Brasil, num tom leve e jornalístico, como se contasse para um amigo. Nada de
  "pequeno-almoço", "comboio", "está a fazer".
- `titulo`: chamativo, com até 60 caracteres. Exemplo: "O japonês mais campo-grandense que existe".
- `curiosidade`: de 1 a 3 frases, entre 180 e 400 caracteres. Comece pelo que surpreende.
- Escreva com suas palavras; não copie frases da fonte.
- Um fato por item. Se um tema rende dois fatos diferentes, faça dois itens.

Exemplo de item bom:

```json
{
  "titulo": "Revolução Francesa no centrão de Campão",
  "curiosidade": "Sabe a 14 de Julho, o coração do comércio de Campo Grande? O nome não caiu do céu. A rua foi criada em 1909 e batizada em homenagem direta à Queda da Bastilha, o estopim da Revolução Francesa.",
  "fonte": "Resenha Aí (UFMS)",
  "fonte_url": "https://...",
  "categoria": "historia"
}
```

## Categorias (use exatamente uma destas)

`cultura`, `economia`, `fauna`, `flora`, `gastronomia`, `geografia`, `historia`, `turismo`.

As que mais precisam de itens novos: **flora, turismo, fauna e economia**.

## Formato da resposta

Para cada lote, entregue **um bloco de código JSON** com um array, sem texto no meio:

```json
[
  {
    "titulo": "...",
    "curiosidade": "...",
    "fonte": "Nome da instituição ou do veículo",
    "fonte_url": "https://endereço exato da página que confirma o fato",
    "categoria": "..."
  }
]
```

Depois do bloco, uma linha: "Lote N: X itens. Temas do próximo lote: ...".

## Não repita o que já existe

A base já tem os fatos abaixo. **Não traga nenhum deles, nem com outras palavras.** Temas já muito
explorados, que devem ser evitados por completo: sobá, tereré, guavira, Buraco das Araras,
transparência dos rios de Bonito, celulose em Três Lagoas, febre aftosa, erva-mate e Mate
Laranjeira, cerâmica Kadiwéu, criação do estado em 1977, Bacia do Alto Paraguai, chipa, sopa
paraguaia, BR-163, tuiuiú, onças na Serra do Amolar.

Títulos que já existem, por categoria:

**cultura** (47): O rap de MS invadindo a MTV; O primeiro rap indígena do Brasil; O terror da Coophavila; A mistura mais improvável: Sertanejo e Dança Japonesa; A capital da erva-mate no Centro-Oeste; O monstro universitário; O pacto dos fazendeiros; A potência da rádio no MS; O sacrifício à Lua; O festival de ir para o mato; A matriarca da dança de rua; O dicionário próprio do estado; A roda e a hierarquia; A farmácia no copo; A força feminina no Rap do MS; A lei da fruta símbolo; A força invisível de Okinawa; A música da colheita; O monumento à linguiça; Refúgios de asfalto; O ritmo que cruzou fronteiras; O comércio indígena na beira da estrada; A arte dos índios cavaleiros; O portunhol como língua oficial; A capital da dança urbana; O instrumento de um tronco só; A maior colônia da ilha; Tereré: a lei da sobrevivência; As mulheres do barro; A invasão do sul e o Vanerão; O acervo da artista rebelde; A madeira musical do cerrado; O ritmo sagrado da beira do rio; O segredo térmico do tereré gelado; O refúgio dos índios cavaleiros; A geometria sagrada do barro; O grafite que colore a capital; A feira que para a capital; A tradição dos bordados e artesanato indígena; O papel das mulheres na preservação das tradições; O teatro de rua que ocupa as praças; O artesanato em couro cru nas fazendas; A arquitetura moderna no interior; O som da percussão nos terreiros urbanos; A literatura de fronteira e seus poetas; O santo que toma banho no rio Paraguai; Festa terena acompanha as Plêiades

**economia** (24): A força que ilumina milhões; O verdadeiro "Texas Brasileiro"; O paradoxo de Corumbá; O boi indiano que dominou o Pantanal; A economia de luxo do cerrado; O interior bilionário; 6.000 tigelas por noite; A indústria da massa fresca; O ecossistema de empregos; A espinha dorsal do agro; A invasão do oceano verde; Um peso pesado global; A super ferrovia do agro; A ponte sobre o oceano de água doce; A capital secreta do interior; A blindagem invisível do gado; Muito além do boi e da soja; O cérebro do estado; O aeroporto que liga o coração do estado; O polo da apicultura no cerrado; A força do cooperativismo agrícola; O desafio da preservação do solo arenoso; Ponta Porã toma a liderança da soja em MS; Cidade de MS é vice-líder nacional em cana

**fauna** (26): O pássaro que surfa nas águas do Pantanal; O milagre da Arara-Azul-Grande; A autoestrada da vida selvagem; Os lobos dos rios pantaneiros; O monitoramento dos gigantes; O paraíso dos morcegos; O exército de marsupiais; O fóssil vivo do cerrado; O voo do gigante; Os ninhos de meia tonelada; A onça que vale mais viva do que morta; O cão selvagem que ninguém vê; A diplomacia do Cervo-do-Pantanal; O lobo que perde terreno para a soja; O caldeirão de 268 espécies; A rota dos jacarés de estrada; O canto do tuiuiú na seca; A rota secreta das araras-vermelhas; O refúgio das onças nas cheias; O canto solitário do mutum-de-penacho; A rota dos peixes migrantes na piracema; O balé aéreo do gavião-peixeiro; Uma perereca nova no Parque do Pombo; Tetra de cauda vermelha estreia no Bioparque; Inventário do Pantanal acha 104 peixes novos; 678 espécies de aves no estado

**flora** (14): A fruta que piscou, acabou; A bomba de vitamina C do Cerrado; A fruta doce que combate o açúcar; A ameaça invisível à coroa do Cerrado; O fogo que gera vida; O chá medicinal que ninguém lembra; A fruta que virou relíquia de quintal; A selva sem identidade própria; A explosão de cor na poeira; Um cofre de óleos essenciais; A fruta que nasce das cinzas; O relógio implacável da Guavira; Casca de bocaiúva vira cosmético da UFMS; Planta nova que só existe em Corumbá e Ladário

**gastronomia** (41): O japonês mais campo-grandense que existe; A carne de primeira que salvou o churrasco; Jacaré no prato, mas de forma legal; Uma receita exclusiva no mundo inteiro; O prato oficial das comitivas; O "pão de queijo" da fronteira; A sopa que deu errado; O caldo afrodisíaco do Pantanal; A mistura mais exótica de Bonito; A magia do sorvete que vai ao forno; O ritual do fogo e da brasa; O pão de queijo da Bolívia; Iscas de Jacaré: entre o porco e o peixe; O truque da fruta verde; A engenharia da fritura; O peixe que serve de forno; O dia em que o sobá esmagou o churrasco; A força bruta do tacho; O curau que mudou de nome; Vaca Atolada e Puchero na fronteira; A Sopa de Amendoim; O ensopado pré-colombiano; A coquetelaria do cerrado; Cachaça curtida com a fruta inteira; Sorvetes do cerrado; O peixe desenhado para a brasa; Cerveja com sabor de cerrado; O "pão de alho" pantaneiro; O café da manhã dos campeões (Quebra-Torto); O doce quilombola do Centro-Oeste; A ração militar que virou prato principal; O polvilho sagrado dos Guarani; A salvação do Porco Moura; Especiarias que valem ouro; O festival que celebra a mandioca brava; O pastel boliviano de Corumbá; A chipa quentinha na beira da estrada; O sabor agridoce da bocaiúva; O segredo da farinha de mandioca na cozinha pantaneira; A engenharia das comitivas no campo; Linguiça e mel de MS protegidos na Europa

**geografia** (46): A encruzilhada do Brasil; Um estado do tamanho da Alemanha; Três mundos num só estado; Muita terra, pouca gente; Do calor extremo ao frio polar em horas; Um oceano debaixo dos pés; Os fazendeiros guardiões; Uma montanha de ferro no pântano; Uma fronteira seca de 300 quilômetros; O perigo da super hidrovia; O degrau que inunda o Pantanal; O último refúgio da Mata Atlântica; O gigante dos alagados; A taxa que protege o Pantanal; O bioma dominante (e esquecido); O fuso horário esquecido; Uma capital a caminho do milhão; O pântano ameaçado pela sede; As artérias do grande Pantanal; O estado rachado ao meio; A fuga dos impostos que salva a natureza; A química das águas cristalinas; Um clima bipolar; Uma rodovia feita de água; As cheias com fuso horário; Corumbá: a capital da água; O cerco ao Cerrado; Fazendeiros que viraram guardas; As veias esquecidas do estado; O alerta do aquecimento global; A avenida que divide dois países; O estado de duas águas; O paraíso tropical escondido; Três nações bebendo da mesma água; A missão dos 11 milhões de árvores; O relógio das monções; Um país dentro do estado; O altar de calcário da Serra da Bodoquena; O clima de dois extremos geográficos; O rio que some no meio do nada; O diamante bruto da Serra da Bodoquena; O rio que nasce limpo e some na rocha; O calor que testa a resistência no campo; O corredor verde da rodovia BR-163; Cidade quer trocar nome para citar o Pantanal; Porto Murtinho vive cercada por um dique

**historia** (47): Revolução Francesa no centrão de Campão; O Estado de Maracaju?; O primeiro europeu a pisar o MS; O estado com dois aniversários; O "boom" populacional do Velho Oeste; Arte esculpida há 400 milhões de anos; Cidades erguidas à base de chá; Os arquitetos originais da terra; A canetada que criou o estado; O quase "Estado do Pantanal"; A autoestrada dos Bandeirantes; A revolução separatista esmagada; O pavor econômico de Cuiabá; O lobby que adormeceu; A manobra política do regime; O escudo de fronteira; A quebra do monopólio universitário; Os trilhos que mudaram o mapa; O primeiro governador reeleito; A privatização da energia; Os espanhóis no rio da Prata; A distância que isolava o sul; O gado do século XVI; O rio sagrado dos Guarani; A capital centenária; O asfalto que demorou a chegar; A primeira Polícia do Pantanal; O voto que tardou; O escudo da fronteira; A elegância do Art Déco no faroeste; Cidades nascidas de acampamentos; A guerra que rasgou o estado; O monopólio da erva-mate; O folclore do contrabando; Os livros que protegem a história; O trem musical do Pantanal; O Forte blindado pelo patrimônio; O porto que parou no tempo; O mistério arqueológico de Alcinópolis; O ciclo da erva-mate nos portos do sul; O aeroporto esquecido da borracha; A ferrovia que rasgou o sertão; O veto popular que falhou; A herança militar de Corumbá; O museu vivo da ferrovia na capital; O território federal de Ponta Porã; Coxim já teve 11 municípios

**turismo** (19): Cânions e arte rupestre perto da capital; Turismo que paga a preservação; O Aquário Gigante do Pantanal; Paciência de fotógrafo; O quilombo do turismo; O buraco de 100 metros; O cemitério da Era do Gelo; A sentinela de Bonito; O buraco que engoliu a floresta; O rapel para o centro da terra; Muito mais do que um aquário; Uma gruta protegida por decreto; A rota das esmeraldas privadas; O turismo que não esgota; O mistério das cavernas de Bonito; A rota das águas termais no interior; Trilha de 400 km passa por dentro de parque; Trilha de caiaque pelas rotas das monções; O morro que chora e o dragão guardião

FIM DO PROMPT
