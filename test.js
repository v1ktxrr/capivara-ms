import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert';
import { spawn } from 'node:child_process';
import { getCuriosityOfDay, secondsUntilMidnightMS } from './src/utils/daily.js';
import { palavras, semelhanca, LIMITE_REPETIDO } from './src/utils/similar.js';

const CATEGORIAS = ['cultura', 'economia', 'fauna', 'flora', 'gastronomia', 'geografia', 'historia', 'turismo'];

console.log('--- Executando Testes de Verificação da cAPIvara MS ---');

// 1. Check data file
const dataPath = path.join(process.cwd(), 'src', 'data', 'curiosidades.json');
assert.strictEqual(fs.existsSync(dataPath), true, 'O arquivo curiosidades.json deve existir');

const curiosidades = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
assert.strictEqual(Array.isArray(curiosidades), true, 'Dados devem ser um array');
// Piso, não total exato: assim quem só adiciona itens não precisa mexer no teste
assert.ok(curiosidades.length >= 506, `A base encolheu: ${curiosidades.length} itens (mínimo 506)`);

console.log(`✓ 1. Validação de dados (${curiosidades.length} curiosidades válidas): PASSOU`);

// 2. Validate fields of items
curiosidades.forEach((item, index) => {
  assert.strictEqual(typeof item.id, 'number', `ID inválido no item ${index}`);
  assert.ok(item.titulo && item.titulo.trim().length > 0, `Título em branco no item ID ${item.id}`);
  assert.ok(item.curiosidade && item.curiosidade.trim().length > 0, `Curiosidade em branco no item ID ${item.id}`);
  assert.ok(item.fonte && item.fonte.trim().length > 0, `Fonte em branco no item ID ${item.id}`);
  assert.ok(CATEGORIAS.includes(item.categoria), `Categoria inválida no item ID ${item.id}: ${item.categoria}`);
});
assert.strictEqual(new Set(curiosidades.map(c => c.id)).size, curiosidades.length, 'IDs devem ser únicos');
assert.strictEqual(new Set(curiosidades.map(c => c.titulo)).size, curiosidades.length, 'Títulos não podem se repetir');
curiosidades.forEach(c => {
  if (c.fonte_url !== undefined) assert.match(c.fonte_url, /^https?:\/\/\S+$/, `fonte_url inválida no item ID ${c.id}`);
});

// O mesmo fato contado com outras palavras não pode entrar duas vezes
const W = curiosidades.map(palavras);
for (let i = 0; i < W.length; i++) {
  for (let j = i + 1; j < W.length; j++) {
    const s = semelhanca(W[i], W[j]);
    assert.ok(s < LIMITE_REPETIDO, `#${curiosidades[i].id} e #${curiosidades[j].id} parecem o mesmo fato (${s.toFixed(2)})`);
  }
}
assert.ok(semelhanca(curiosidades[0], { titulo: curiosidades[0].titulo, curiosidade: curiosidades[0].curiosidade }) === 1);

console.log('✓ 2. Validação da estrutura dos campos (id, titulo, curiosidade, fonte, categoria): PASSOU');

// 3. Test Daily Curiosity deterministic function
const day1 = getCuriosityOfDay(curiosidades, '2026-07-27');
const day1Repeat = getCuriosityOfDay(curiosidades, '2026-07-27');
const day2 = getCuriosityOfDay(curiosidades, '2026-07-28');

assert.strictEqual(day1.curiosity.id, day1Repeat.curiosity.id, 'A curiosidade para a mesma data deve ser idêntica');
assert.notStrictEqual(day1.curiosity.id, day2.curiosity.id, 'A curiosidade para dias consecutivos deve ser diferente');

// 22:00 em Campo Grande (UTC-4) = 02:00 UTC do dia seguinte → faltam 2h para a troca
assert.strictEqual(secondsUntilMidnightMS(new Date('2026-07-28T02:00:00Z')), 7200);
assert.strictEqual(secondsUntilMidnightMS(new Date('2026-07-28T04:00:00Z')), 86400, 'exatamente à meia-noite faltam 24h');

console.log('✓ 3. Validação do Algoritmo Determinístico da Curiosidade do Dia: PASSOU');

// 4. Test Search filter
const pantanalMatches = curiosidades.filter(c => 
  c.titulo.toLowerCase().includes('pantanal') || 
  c.curiosidade.toLowerCase().includes('pantanal')
);
assert.ok(pantanalMatches.length > 0, 'Busca por "pantanal" deve retornar itens');

console.log(`✓ 4. Validação de busca por palavra-chave ("pantanal" encontrou ${pantanalMatches.length} resultados): PASSOU`);

// 5. Testes HTTP: sobe o servidor Node numa porta livre, ou usa BASE_URL
// (ex.: o Workers local do `npm run worker:dev`) para testar outro ambiente com as mesmas checagens
const PORT = 3000 + Math.floor(Math.random() * 1000) + 5000;
const server = process.env.BASE_URL
  ? null
  : spawn(process.execPath, ['src/server.js'], { env: { ...process.env, PORT: String(PORT) } });
try {
  if (server) {
    await new Promise((resolve, reject) => {
      server.stdout.on('data', (d) => d.toString().includes('rodando') && resolve());
      server.on('exit', (code) => reject(new Error(`Servidor saiu com código ${code}`)));
      setTimeout(() => reject(new Error('Servidor não subiu em 5s')), 5000);
    });
  }

  const BASE = process.env.BASE_URL || `http://localhost:${PORT}`;
  console.log(`  testando rotas em ${BASE}`);
  const get = async (p, method = 'GET') => {
    const r = await fetch(BASE + p, { method });
    return { status: r.status, cache: r.headers.get('cache-control'), body: method === 'HEAD' ? null : await r.json().catch(() => null) };
  };

  const getText = async (p, method = 'GET') => {
    const r = await fetch(BASE + p, { method });
    return { status: r.status, type: r.headers.get('content-type'), cache: r.headers.get('cache-control'), text: await r.text() };
  };

  let r = await get('/api/v1/today?date=2026-07-27');
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.body.data.id, day1.curiosity.id, '/today deve usar a mesma seleção determinística');

  for (const bad of ['banana', '2026-02-30', '2026-7-27']) {
    r = await get(`/api/v1/today?date=${bad}`);
    assert.strictEqual(r.status, 400, `date=${bad} deve dar 400`);
  }

  for (const bad of ['page=abc', 'limit=xyz', 'page=0', 'limit=-5', 'page=1.5']) {
    r = await get(`/api/v1/curiosities?${bad}`);
    assert.strictEqual(r.status, 400, `${bad} deve dar 400`);
  }

  r = await get('/api/v1/curiosities?limit=500');
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.body.meta.limit, 100, 'limit acima de 100 é limitado a 100');
  assert.strictEqual(r.body.data.length, 100);

  r = await get('/api/v1/curiosities?page=2&limit=10');
  assert.strictEqual(r.body.data[0].id, curiosidades[10].id, 'paginação deve pular os 10 primeiros');

  const comAcento = await get(`/api/v1/curiosities?q=${encodeURIComponent('sobá')}`);
  const semAcento = await get('/api/v1/curiosities?q=SOBA');
  assert.ok(comAcento.body.meta.total > 0, 'busca por "sobá" deve achar itens');
  assert.strictEqual(semAcento.body.meta.total, comAcento.body.meta.total, 'busca deve ignorar acento e caixa');

  r = await get('/api/v1/curiosities/1');
  assert.strictEqual(r.body.data.id, 1);
  assert.strictEqual((await get('/api/v1/curiosities/99999')).status, 404);
  assert.strictEqual((await get('/api/v1/random')).status, 200);
  assert.strictEqual((await get('/api/v1/random', 'HEAD')).status, 200, 'HEAD deve ser aceito');
  assert.strictEqual((await get('/api/v1/random', 'POST')).status, 405);
  assert.strictEqual((await get('/rota-inexistente')).status, 404);

  // format=text: mensagem pronta para bots
  const titulo27 = (await get('/api/v1/today?date=2026-07-27')).body.data.titulo;
  for (const rota of ['/api/v1/today?format=text', '/api/v1/random?format=text']) {
    const t = await getText(rota);
    assert.strictEqual(t.status, 200);
    assert.match(t.type, /^text\/plain; charset=utf-8/);
    assert.ok(t.text.startsWith('*') && t.text.includes('📍 Fonte:'), `${rota} deve vir no formato de chat`);
  }
  assert.strictEqual((await getText('/api/v1/random?format=text')).cache, 'no-store');
  assert.ok((await getText('/api/v1/today?format=text&date=2026-07-27')).text.startsWith(`*${titulo27}*`), 'texto e JSON da mesma data têm o mesmo título');
  assert.strictEqual((await get('/api/v1/today?format=json&date=2026-07-27')).status, 200);
  for (const rota of ['/api/v1/today?format=xml', '/api/v1/random?format=xml']) {
    const e = await get(rota);
    assert.strictEqual(e.status, 400);
    assert.strictEqual(e.body.success, false);
  }
  assert.strictEqual((await getText('/api/v1/today?format=text', 'HEAD')).status, 200);
  assert.strictEqual((await getText('/api/v1/today?format=text', 'HEAD')).text, '', 'HEAD não tem corpo');

  // Categorias
  r = await get('/api/v1/categorias');
  assert.deepStrictEqual(r.body.data.map(c => c.slug), CATEGORIAS);
  assert.strictEqual(r.body.data.reduce((n, c) => n + c.total, 0), curiosidades.length, 'as contagens somam o total');
  const fauna = r.body.data.find(c => c.slug === 'fauna').total;
  r = await get('/api/v1/curiosities?categoria=fauna&limit=100');
  assert.strictEqual(r.body.meta.total, fauna);
  assert.ok(r.body.data.every(c => c.categoria === 'fauna'));
  r = await get('/api/v1/curiosities?categoria=fauna&q=onca');
  assert.ok(r.body.meta.total > 0 && r.body.data.every(c => c.categoria === 'fauna'), 'categoria e busca combinam');
  assert.strictEqual((await get('/api/v1/curiosities?categoria=futebol')).status, 400);
  assert.strictEqual((await get('/api/v1/curiosities/328')).status, 404, 'id removido por duplicado dá 404');

  // Cache
  const maxAge = (c) => Number(/max-age=(\d+)/.exec(c)?.[1]);
  const hoje = maxAge((await get('/api/v1/today')).cache);
  assert.ok(hoje > 0 && hoje <= 86400, '/today sem data expira até a meia-noite');
  assert.strictEqual((await get('/api/v1/today?date=2026-07-27')).cache, 'public, max-age=86400');
  assert.strictEqual((await get('/api/v1/random')).cache, 'no-store', '/random nunca vai para o cache');
  assert.strictEqual((await get('/api/v1/curiosities/1')).cache, 'public, max-age=3600');
  assert.strictEqual((await get('/api/v1/curiosities/99999')).cache, 'no-store', 'erro não vai para o cache');
  assert.strictEqual((await get('/api/v1/curiosities?page=abc')).cache, 'no-store');

  console.log('✓ 5. Validação das rotas HTTP (parâmetros, busca sem acento, HEAD, erros): PASSOU');
} finally {
  server?.kill();
}

console.log('\n✨ TODOS OS TESTES PASSARAM COM SUCESSO! ✨\n');
