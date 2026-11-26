// Confere um lote de curiosidades novas antes de entrar na base.
// Uso: npm run checar-lote -- lote.json [--sem-url]
// O lote é um array JSON com titulo, curiosidade, fonte, fonte_url e categoria (sem id).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { palavras, semelhanca, LIMITE_REPETIDO, LIMITE_REVISAR } from '../src/utils/similar.js';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const CATEGORIAS = ['cultura', 'economia', 'fauna', 'flora', 'gastronomia', 'geografia', 'historia', 'turismo'];

const arquivo = process.argv[2];
if (!arquivo) {
  console.error('Uso: npm run checar-lote -- lote.json [--sem-url]');
  process.exit(2);
}
const lote = JSON.parse(fs.readFileSync(arquivo, 'utf-8'));
const base = JSON.parse(fs.readFileSync(path.join(RAIZ, 'src/data/curiosidades.json'), 'utf-8'));
const baseW = base.map(c => [c, palavras(c)]);

async function urlResponde(url) {
  try {
    const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000),
      headers: { 'User-Agent': 'Mozilla/5.0 (cAPIvara MS checar-lote)' } });
    return r.status;
  } catch (e) {
    return e.name === 'TimeoutError' ? 'tempo esgotado' : 'sem resposta';
  }
}

let erros = 0;
const aceitos = [];
for (const [i, item] of lote.entries()) {
  const problemas = [];
  const avisos = [];
  for (const campo of ['titulo', 'curiosidade', 'fonte', 'categoria']) {
    if (typeof item[campo] !== 'string' || !item[campo].trim()) problemas.push(`campo "${campo}" vazio`);
  }
  if (item.categoria && !CATEGORIAS.includes(item.categoria)) problemas.push(`categoria inválida: ${item.categoria}`);
  if (item.titulo?.length > 70) avisos.push(`título longo (${item.titulo.length} caracteres)`);
  const n = item.curiosidade?.length || 0;
  if (n && (n < 120 || n > 500)) avisos.push(`texto com ${n} caracteres (o normal é 180 a 400)`);

  if (!/^https?:\/\/\S+$/.test(item.fonte_url || '')) {
    problemas.push('fonte_url ausente ou inválida');
  } else if (!process.argv.includes('--sem-url')) {
    const status = await urlResponde(item.fonte_url);
    // Sites que bloqueiam robôs (403) ainda podem existir: fica para conferir à mão
    if (status === 404 || status === 410 || status === 'sem resposta') problemas.push(`fonte_url não abre (${status})`);
    else if (status !== 200) avisos.push(`fonte_url respondeu ${status}: conferir no navegador`);
  }

  const w = palavras(item);
  const parecidos = baseW.map(([c, cw]) => [semelhanca(w, cw), c]).filter(([s]) => s >= LIMITE_REVISAR)
    .sort((a, b) => b[0] - a[0]);
  for (const [s, c] of parecidos.slice(0, 3)) {
    const msg = `parecido com #${c.id} "${c.titulo}" (${s.toFixed(2)})`;
    (s >= LIMITE_REPETIDO ? problemas : avisos).push(msg);
  }
  for (const outro of aceitos) {
    const s = semelhanca(w, outro.w);
    if (s >= LIMITE_REPETIDO) problemas.push(`repete o item ${outro.i + 1} do lote (${s.toFixed(2)})`);
  }

  const marca = problemas.length ? '✗' : avisos.length ? '!' : '✓';
  console.log(`${marca} ${i + 1}. [${item.categoria}] ${item.titulo}`);
  for (const p of problemas) console.log(`    ✗ ${p}`);
  for (const a of avisos) console.log(`    ! ${a}`);
  if (problemas.length) erros++;
  else aceitos.push({ i, w });
}

console.log(`\n${lote.length - erros} de ${lote.length} itens passaram (✗ = barrado, ! = revisar à mão).`);
process.exit(erros ? 1 : 0);
