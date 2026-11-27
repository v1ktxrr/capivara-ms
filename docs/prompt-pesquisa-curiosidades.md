# Prompt: pesquisa de curiosidades sobre Mato Grosso do Sul

> Para colar em qualquer agente de IA com acesso à internet (ChatGPT, Gemini, Perplexity, Grok etc.).
> Copie tudo a partir da linha "INÍCIO DO PROMPT". A lista de títulos que já existem está no fim e
> foi gerada a partir da base da cAPIvara MS em 2026-11-27.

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

As que mais precisam de itens novos agora: **gastronomia, economia e fauna**.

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
paraguaia, BR-163, tuiuiú, onças na Serra do Amolar, Banho de São João, Salto do Sucuriú, Cachoeira Boca da Onça, cascudo-cego de Bonito, etanol de milho, energia solar.

Títulos que já existem, por categoria:

**cultura** (66): O rap de MS invadindo a MTV; O primeiro rap indígena do Brasil; O terror da Coophavila; A mistura mais improvável: Sertanejo e Dança Japonesa; A capital da erva-mate no Centro-Oeste; O monstro universitário; O pacto dos fazendeiros; A potência da rádio no MS; O sacrifício à Lua; O festival de ir para o mato; A matriarca da dança de rua; O dicionário próprio do estado; A roda e a hierarquia; A farmácia no copo; A força feminina no Rap do MS; A lei da fruta símbolo; A força invisível de Okinawa; A música da colheita; O monumento à linguiça; Refúgios de asfalto; O ritmo que cruzou fronteiras; O comércio indígena na beira da estrada; A arte dos índios cavaleiros; O portunhol como língua oficial; A capital da dança urbana; O instrumento de um tronco só; A maior colônia da ilha; Tereré: a lei da sobrevivência; As mulheres do barro; A invasão do sul e o Vanerão; O acervo da artista rebelde; A madeira musical do cerrado; O ritmo sagrado da beira do rio; O segredo térmico do tereré gelado; O refúgio dos índios cavaleiros; A geometria sagrada do barro; O grafite que colore a capital; A feira que para a capital; A tradição dos bordados e artesanato indígena; O papel das mulheres na preservação das tradições; O teatro de rua que ocupa as praças; O artesanato em couro cru nas fazendas; A arquitetura moderna no interior; O som da percussão nos terreiros urbanos; A literatura de fronteira e seus poetas; O santo que toma banho no rio Paraguai; Festa terena acompanha as Plêiades; A fogueira de 50 metros que multiplica Jateí por dez; O som do bugio e das águas virou música da UFMS na COP15; O Pé de Cedro da canção famosa morreu após 85 anos; O rodeio de Barretos nasceu das comitivas de Paranaíba; O raio que partiu o cruzeiro de Santa Rita do Pardo; Festa do Leitão no Rolete nasceu dentro de cooperativa; Atletas de MS levaram 5 medalhas em Paris 2024; Campo-grandense bateu o próprio recorde de Tóquio em Paris; Rafael Baby foi o único de MS no pódio olímpico em 2016; Oito campo-grandenses levaram bronze no futebol de 7; Douradense estreou em Paralimpíadas já subindo ao pódio; A terra dos 60 dias apaixonado antes era rota de gado; Artesã Guató do aguapé virou Doutora Honoris Causa; Os Kinikinau lutam para não serem confundidos com Terena; Fraternidade árabe em Campo Grande une religiões; Beth e Betinha: a primeira dupla feminina de MS; Teatro da UFMS homenageia atriz campo-grandense; A viola de cocho nasce de árvore que exige licença; Mestre dá viola de cocho a menino de 11 anos

**economia** (47): A força que ilumina milhões; O verdadeiro "Texas Brasileiro"; O paradoxo de Corumbá; O boi indiano que dominou o Pantanal; A economia de luxo do cerrado; O interior bilionário; 6.000 tigelas por noite; A indústria da massa fresca; O ecossistema de empregos; A espinha dorsal do agro; A invasão do oceano verde; Um peso pesado global; A super ferrovia do agro; A ponte sobre o oceano de água doce; A capital secreta do interior; A blindagem invisível do gado; Muito além do boi e da soja; O cérebro do estado; O aeroporto que liga o coração do estado; O polo da apicultura no cerrado; A força do cooperativismo agrícola; O desafio da preservação do solo arenoso; Ponta Porã toma a liderança da soja em MS; Cidade de MS é vice-líder nacional em cana; MS é o segundo maior produtor de amendoim do Brasil; Quase metade do etanol de MS já vem do milho; Exportação de minério de Corumbá cresceu 218% em 19 anos; Campo Grande no pódio nacional da energia solar; O peso de MS na safra recorde de grãos do país; De zero usinas a vice-líder nacional em 4 safras; A 'Cidade do Peixe' tem a maior lâmina d'água de MS; A cooperativa de Terenos que embala 1 milhão de ovos/dia; A seda de grife que nasce em sítios de Itaquiraí; 1 em cada 4 frangos alojados em MS está em Sidrolândia; 11 milhões de seringueiras crescem no leste de MS; MS já liderou as exportações brasileiras de fécula; O calcário de MS cresceu 144% para corrigir o agro; A eclusa de Três Lagoas que liga o Rio Paraná ao Tietê; As duas cidades de MS que bateram recorde no algodão; Camapuã virou 'Capital do Bezerro' em lei estadual; Bioenergia de MS paga R$ 1,23 bilhão em salários ao ano; PIB de MS cresceu quatro vezes mais que o Brasil em 2023; Riqueza de MS está menos concentrada nas grandes cidades; Modernização de R$ 3 bilhões nas usinas da divisa de MS; A capital nacional da genética avícola fica em MS; MS tem 4º rebanho suíno do país, mas exporta só 4%; A rota que encurta 12 a 17 dias o caminho até a Ásia

**fauna** (48): O pássaro que surfa nas águas do Pantanal; O milagre da Arara-Azul-Grande; A autoestrada da vida selvagem; Os lobos dos rios pantaneiros; O monitoramento dos gigantes; O paraíso dos morcegos; O exército de marsupiais; O fóssil vivo do cerrado; O voo do gigante; Os ninhos de meia tonelada; A onça que vale mais viva do que morta; O cão selvagem que ninguém vê; A diplomacia do Cervo-do-Pantanal; O lobo que perde terreno para a soja; O caldeirão de 268 espécies; A rota dos jacarés de estrada; O canto do tuiuiú na seca; A rota secreta das araras-vermelhas; O refúgio das onças nas cheias; O canto solitário do mutum-de-penacho; A rota dos peixes migrantes na piracema; O balé aéreo do gavião-peixeiro; Uma perereca nova no Parque do Pombo; Tetra de cauda vermelha estreia no Bioparque; Inventário do Pantanal acha 104 peixes novos; 678 espécies de aves no estado; Alvinho: o único tamanduá-bandeira albino do planeta; O cascudo que leva o nome de Coxim na ciência; O cascudo sem olhos que reapareceu após 20 anos; O tatu-canastra que tirou 12 noites de folga na toca; O peixe pantaneiro que morre afogado se não respirar ar; O ninho da maior águia das Américas em Corumbá; O peixe de Bonito que 'segue' macacos para almoçar; A lei das iscas em MS previa duas tuviras, mas eram quatro; O gigante dos poços fundos que carrega milhões de óvulos; 64 ninhos de araras-canindé mudaram até rua em Campão; O estudo que contou 12.400 bichos mortos nas estradas; A ave de cauda em raquete que é símbolo de Bonito; Por que o defeso da piracema em MS começa em dias distintos; 20 anos rastreando antas entre o Pantanal e o Cerrado; No inverno de Bonito, turistas flutuam perto de sucuris; 30 anos de estudo no Pantanal: zero mortes por piranha; A sucuri-amarela é a anaconda típica do Pantanal; O cavalo pantaneiro sobreviveu a dois séculos de seleção; Fóssil de Corumbá tinha armadura de 500 milhões de anos; Camarões albinos vivem na Gruta do Lago Azul; Preguiças-gigantes sobreviveram em MS até 4 mil anos atrás; Ladário e Corumbá guardam fósseis de oceano primitivo

**flora** (52): A fruta que piscou, acabou; A bomba de vitamina C do Cerrado; A fruta doce que combate o açúcar; A ameaça invisível à coroa do Cerrado; O fogo que gera vida; O chá medicinal que ninguém lembra; A fruta que virou relíquia de quintal; A selva sem identidade própria; A explosão de cor na poeira; Um cofre de óleos essenciais; A fruta que nasce das cinzas; O relógio implacável da Guavira; Casca de bocaiúva vira cosmético da UFMS; Planta nova que só existe em Corumbá e Ladário; Orquídea batizada em homenagem a servidor de Coxim; Planta inédita descoberta no Morro do Urucum; O jequitibá do centenário na Praça Ary Coelho; A primeira árvore tombada da capital sul-mato-grossense; Os 22 fícus históricos da Avenida Mato Grosso; A bromélia que só existe nos paredões de Bonito; A planta que esperou 30 anos no herbário para existir; O único pedaço do Chaco no Brasil fica em MS; A flor-símbolo de MS tem mês oficial no calendário; As figueiras centenárias da principal avenida da capital; A lei que proíbe passar de 15% de ipês em Campão; O arroz selvagem que os Guató colhiam dentro da canoa; A maior flor das Américas também mora no Pantanal; A fruta pantaneira que virou sorvete e iogurte na UFMS; A palmeira que dá palmito, telhado e comida ao gado; A prima pantaneira da acerola que também dá tanino; O cumbaru plantado em pasto degradado para testar sombra; Quilombolas de Corguinho ganham guia próprio de sementes; A lei de MS teve de mudar para incluir todos os ipês; Campo Grande já é heptacampeã como 'Cidade Árvore'; O carandá, a palmeira símbolo do Pantanal; A árvore pantaneira de flores lilases e frutos pretos; O Tamboril da rodovia MS-395 virou patrimônio por lei; A figueira símbolo de Maracaju na verdade é seringueira; Palmeira dada como extinta no Brasil reapareceu no Chaco; Plantas carnívoras aquáticas vivem na Estrada Parque; Cacto e bromélia prosperam no ferro árido do Urucum; O ipê-caraíba do Pantanal entrou na lista de ameaçadas; Duas plantas do Cerrado seguem em perigo em MS; Ipês do Pantanal viram condomínio de orquídeas e aves; Depois de 25 anos, o pequi ganhou versão sem espinhos; Caraguatá nativo de MS vira xarope rico em minerais; Do caule do buriti se tira até um vinho adocicado; Jatobá alimenta a fauna na seca e fornece seiva útil; Jenipapo é rico em magnésio e fonte de cálcio; Mangaba do Cerrado concentra ferro, magnésio e manganês; Savana com 12 mil plantas empresta flora ao Pantanal; O fruto da bocaiuva é rico em cobre e carotenoides

**gastronomia** (41): O japonês mais campo-grandense que existe; A carne de primeira que salvou o churrasco; Jacaré no prato, mas de forma legal; Uma receita exclusiva no mundo inteiro; O prato oficial das comitivas; O "pão de queijo" da fronteira; A sopa que deu errado; O caldo afrodisíaco do Pantanal; A mistura mais exótica de Bonito; A magia do sorvete que vai ao forno; O ritual do fogo e da brasa; O pão de queijo da Bolívia; Iscas de Jacaré: entre o porco e o peixe; O truque da fruta verde; A engenharia da fritura; O peixe que serve de forno; O dia em que o sobá esmagou o churrasco; A força bruta do tacho; O curau que mudou de nome; Vaca Atolada e Puchero na fronteira; A Sopa de Amendoim; O ensopado pré-colombiano; A coquetelaria do cerrado; Cachaça curtida com a fruta inteira; Sorvetes do cerrado; O peixe desenhado para a brasa; Cerveja com sabor de cerrado; O "pão de alho" pantaneiro; O café da manhã dos campeões (Quebra-Torto); O doce quilombola do Centro-Oeste; A ração militar que virou prato principal; O polvilho sagrado dos Guarani; A salvação do Porco Moura; Especiarias que valem ouro; O festival que celebra a mandioca brava; O pastel boliviano de Corumbá; A chipa quentinha na beira da estrada; O sabor agridoce da bocaiúva; O segredo da farinha de mandioca na cozinha pantaneira; A engenharia das comitivas no campo; Linguiça e mel de MS protegidos na Europa

**geografia** (56): A encruzilhada do Brasil; Um estado do tamanho da Alemanha; Três mundos num só estado; Muita terra, pouca gente; Do calor extremo ao frio polar em horas; Um oceano debaixo dos pés; Os fazendeiros guardiões; Uma montanha de ferro no pântano; Uma fronteira seca de 300 quilômetros; O perigo da super hidrovia; O degrau que inunda o Pantanal; O último refúgio da Mata Atlântica; O gigante dos alagados; A taxa que protege o Pantanal; O bioma dominante (e esquecido); O fuso horário esquecido; Uma capital a caminho do milhão; O pântano ameaçado pela sede; As artérias do grande Pantanal; O estado rachado ao meio; A fuga dos impostos que salva a natureza; A química das águas cristalinas; Um clima bipolar; Uma rodovia feita de água; As cheias com fuso horário; Corumbá: a capital da água; O cerco ao Cerrado; Fazendeiros que viraram guardas; As veias esquecidas do estado; O alerta do aquecimento global; A avenida que divide dois países; O estado de duas águas; O paraíso tropical escondido; Três nações bebendo da mesma água; A missão dos 11 milhões de árvores; O relógio das monções; Um país dentro do estado; O altar de calcário da Serra da Bodoquena; O clima de dois extremos geográficos; O rio que some no meio do nada; O diamante bruto da Serra da Bodoquena; O rio que nasce limpo e some na rocha; O calor que testa a resistência no campo; O corredor verde da rodovia BR-163; Cidade quer trocar nome para citar o Pantanal; Porto Murtinho vive cercada por um dique; Lago de Ilha Solteira em Selvíria vale 6 Baías de Guanabara; Por que Batayporã se escreve com Y e não com I; Um córrego de só 400 metros protegido por lei em MS; Três moedas e três idiomas na mesma avenida de fronteira; O menor município de MS em território tem só 280 km²; Lotes em forma de colmeia apelidaram Fátima do Sul; A menor cidade de MS tem menos de 1 morador por km²; Entre o Iguatemi e o Paraná, Japorã quer dizer bonito; Laguna Carapã recebeu o nome de uma lagoa torta; MS tem 302 cavernas, mas quase todas ficam no Cerrado

**historia** (86): Revolução Francesa no centrão de Campão; O Estado de Maracaju?; O primeiro europeu a pisar o MS; O estado com dois aniversários; O "boom" populacional do Velho Oeste; Arte esculpida há 400 milhões de anos; Cidades erguidas à base de chá; Os arquitetos originais da terra; A canetada que criou o estado; O quase "Estado do Pantanal"; A autoestrada dos Bandeirantes; A revolução separatista esmagada; O pavor econômico de Cuiabá; O lobby que adormeceu; A manobra política do regime; O escudo de fronteira; A quebra do monopólio universitário; Os trilhos que mudaram o mapa; O primeiro governador reeleito; A privatização da energia; Os espanhóis no rio da Prata; A distância que isolava o sul; O gado do século XVI; O rio sagrado dos Guarani; A capital centenária; O asfalto que demorou a chegar; A primeira Polícia do Pantanal; O voto que tardou; O escudo da fronteira; A elegância do Art Déco no faroeste; Cidades nascidas de acampamentos; A guerra que rasgou o estado; O monopólio da erva-mate; O folclore do contrabando; Os livros que protegem a história; O trem musical do Pantanal; O Forte blindado pelo patrimônio; O porto que parou no tempo; O mistério arqueológico de Alcinópolis; O ciclo da erva-mate nos portos do sul; O aeroporto esquecido da borracha; A ferrovia que rasgou o sertão; O veto popular que falhou; A herança militar de Corumbá; O museu vivo da ferrovia na capital; O território federal de Ponta Porã; Coxim já teve 11 municípios; A igrejinha de pau-a-pique da Comunidade Tia Eva; Os 135 edifícios ferroviários tombados na capital; O casario de Corumbá tombado sobre vila do século XVIII; A cidade de MS fundada por um 'Rei dos Calçados'; A cilada com pólvora que destruiu a igreja de Nioaque; A ponte de moldes ingleses que uniu duas cidades em 1921; Miranda nasceu como forte contra invasões espanholas; Naviraí começou com acesso quase só pelo Rio Amambai; Por que Nova Andradina ganhou o 'Nova' no nome; Paraíso das Águas travou batalha no STF para existir; Sete Quedas nasceu de projeto federal de colonização; Tacuru começou com ervateiros paraguaios e índios Caiuás; Alcinópolis nasceu de uma escola de fazenda; Um prédio de 1872 que sobrevive no centro de Anastácio; Anaurilândia tem esse nome por causa de uma esposa; Angélica começou como um porto no Rio Ivinhema; Quinze soldados contra trezentos na fronteira de MS; O distrito que trocou de nome pelo herói da guerra; A cidade de fronteira que mudou de nome e de sede; Goianos trouxeram a fé de Trindade para Bandeirantes; Três mil soldados batalharam às margens do Rio Apa; Onde as expedições carregavam canoas por terra em MS; O casarão de Campo Grande com telhado de ardósia italiana; Sertão dos Garcias virou Cassilândia por um apelido; O gaúcho que voou sozinho para fundar Chapadão do Sul; Coronel Sapucaia nasceu como Campo que Brilha; 300 pioneiros abriram a Cidade de Deodato em 1956; Vila Glória nasceu da Colônia Agrícola nos anos 1950; 50 mil hectares entre dois rios formaram Itaporã; Mineiro de Salinas fundou quilombo em Jaraguari em 1890; Antes de Juti, o povoado se chamava Santa Luzia; Novo Horizonte do Sul nasceu de retorno de brasiguaios; Pedro Gomes já se chamou Amarra-Cabelo; Rio Negro nasceu de um loteamento japonês; Rochedo surgiu da corrida por diamantes em 1931; Taquarussu herdou o nome dos bambus da mata; Vicentina cresceu ligada ao Núcleo Colonial de Dourados; Os Guató já foram dados como extintos pelo governo; Por que os Ofaié de MS eram chamados de Xavante

**turismo** (52): Cânions e arte rupestre perto da capital; Turismo que paga a preservação; O Aquário Gigante do Pantanal; Paciência de fotógrafo; O quilombo do turismo; O buraco de 100 metros; O cemitério da Era do Gelo; A sentinela de Bonito; O buraco que engoliu a floresta; O rapel para o centro da terra; Muito mais do que um aquário; Uma gruta protegida por decreto; A rota das esmeraldas privadas; O turismo que não esgota; O mistério das cavernas de Bonito; A rota das águas termais no interior; Trilha de 400 km passa por dentro de parque; Trilha de caiaque pelas rotas das monções; O morro que chora e o dragão guardião; Seis parques de MS atraíram 635 mil ecoturistas; Rio Verde mistura serra, Pantanal e garimpo histórico; Os 120 km de estrada que cortam quatro Pantanais; Um parque de 64 m de altura a 2 km do centro; A maior cachoeira de MS perdeu a própria 'boca'; O lago sem fundo conhecido em Jardim: 220 metros; As 72 estátuas do Morro São Felipe em Corumbá; Trilhas em Batayporã seguem regras da República Tcheca; A primeira unidade estadual nascida de uma compensação; Um enclave de Mata Atlântica cercado pelo Cerrado em MS; Dinossauros caminharam em um deserto em Nioaque; Os seis cânions escondidos nas nascentes do Rio Taquari; Trilha no Parque dos Poderes termina em hospital de fauna; A fazenda em Miranda onde os pássaros criaram o turismo; Chácaras viraram parque de 116 hectares em Campo Grande; O antigo Banco do Brasil que virou vitrine de 800 artesãos; O último trecho livre do Rio Paraná protege ilhas em MS; O museu da UCDB que guarda de etnias de MS a fósseis; A Cidade Crepúsculo do sul sul-mato-grossense; O mirante de MS que custa só a gasolina; A estrada-parque que segue o Rio Aquidauana por 42,5 km; Bataguassu ganhou o título de Morada dos Tucunarés; As rochas que crescem debaixo d'água em Bonito; Cones de quase 8 metros escondidos em gruta de Bonito; Caracol faz parte da porta de entrada da Rota Bioceânica; A rota mística de MS a 100 km da capital; A lagoa de Costa Rica onde ninguém consegue afundar; Cupinzeiros que brilham no escuro perto de Costa Rica; A Usina Velha de Dourados, de 1949, virou ponto turístico; A Prainha asfaltada que atrai turistas no Cone Sul; Roteiro de até 7 dias explora Mata Atlântica em MS; Ladário abriga a 1ª unidade de uso sustentável do Pantanal; 80 cavernas de MS ficam dentro de assentamentos rurais

FIM DO PROMPT
