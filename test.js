import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert';
import { getCuriosityOfDay } from './src/utils/daily.js';

console.log('--- Executando Testes de Verificação da API MS ---');

// 1. Check data file
const dataPath = path.join(process.cwd(), 'src', 'data', 'curiosidades.json');
assert.strictEqual(fs.existsSync(dataPath), true, 'O arquivo curiosidades.json deve existir');

const curiosidades = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
assert.strictEqual(Array.isArray(curiosidades), true, 'Dados devem ser um array');
assert.strictEqual(curiosidades.length, 385, 'Devem existir exatamente 385 curiosidades');

console.log('✓ 1. Validação de dados (385 curiosidades extraídas e válidas): PASSOU');

// 2. Validate fields of items
curiosidades.forEach((item, index) => {
  assert.strictEqual(typeof item.id, 'number', `ID inválido no item ${index}`);
  assert.ok(item.titulo && item.titulo.trim().length > 0, `Título em branco no item ID ${item.id}`);
  assert.ok(item.curiosidade && item.curiosidade.trim().length > 0, `Curiosidade em branco no item ID ${item.id}`);
  assert.ok(item.fonte && item.fonte.trim().length > 0, `Fonte em branco no item ID ${item.id}`);
});

console.log('✓ 2. Validação da estrutura dos campos (id, titulo, curiosidade, fonte): PASSOU');

// 3. Test Daily Curiosity deterministic function
const day1 = getCuriosityOfDay(curiosidades, '2026-07-27');
const day1Repeat = getCuriosityOfDay(curiosidades, '2026-07-27');
const day2 = getCuriosityOfDay(curiosidades, '2026-07-28');

assert.strictEqual(day1.curiosity.id, day1Repeat.curiosity.id, 'A curiosidade para a mesma data deve ser idêntica');
assert.notStrictEqual(day1.curiosity.id, day2.curiosity.id, 'A curiosidade para dias consecutivos deve ser diferente');

console.log('✓ 3. Validação do Algoritmo Determinístico da Curiosidade do Dia: PASSOU');

// 4. Test Search filter
const pantanalMatches = curiosidades.filter(c => 
  c.titulo.toLowerCase().includes('pantanal') || 
  c.curiosidade.toLowerCase().includes('pantanal')
);
assert.ok(pantanalMatches.length > 0, 'Busca por "pantanal" deve retornar itens');

console.log(`✓ 4. Validação de busca por palavra-chave ("pantanal" encontrou ${pantanalMatches.length} resultados): PASSOU`);

console.log('\n✨ TODOS OS TESTES PASSARAM COM SUCESSO! ✨\n');
