import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getCuriosityOfDay, secondsUntilMidnightMS } from './utils/daily.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.join(__dirname, '..');

// Load dataset
const DATA_PATH = path.join(__dirname, 'data', 'curiosidades.json');
let CURIOSIDADES = [];

try {
  const fileData = fs.readFileSync(DATA_PATH, 'utf-8');
  CURIOSIDADES = JSON.parse(fileData);
  console.log(`[cAPIvara MS] Base de dados carregada com sucesso: ${CURIOSIDADES.length} curiosidades.`);
} catch (err) {
  console.error(`[cAPIvara MS] Erro ao carregar base de dados:`, err.message);
  process.exit(1);
}

const PORT = process.env.PORT || 3000;

// Contagem por categoria, calculada uma vez a partir dos dados
const CATEGORIAS = Object.entries(
  CURIOSIDADES.reduce((acc, c) => ({ ...acc, [c.categoria]: (acc[c.categoria] || 0) + 1 }), {})
).map(([slug, total]) => ({ slug, total })).sort((a, b) => a.slug.localeCompare(b.slug));

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

// Os dados só mudam a cada deploy, então respostas de sucesso podem ficar em cache
const CACHE_1H = 'public, max-age=3600';

function sendJson(res, statusCode, data, cacheControl = 'no-store') {
  setCorsHeaders(res);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': statusCode < 400 ? cacheControl : 'no-store'
  });
  res.end(JSON.stringify(data, null, 2));
}

function sendFile(res, filePath, contentType) {
  setCorsHeaders(res);
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Ficheiro não encontrado');
    } else {
      res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': CACHE_1H });
      res.end(content);
    }
  });
}

// Minúsculas e sem acento: "soba" encontra "sobá"
const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Inteiro positivo ou o padrão se ausente; null se inválido
function parsePositiveInt(value, fallback) {
  if (value === null || value === '') return fallback;
  return /^\d+$/.test(value) && Number(value) >= 1 ? Number(value) : null;
}

// AAAA-MM-DD e data que existe de fato (rejeita 2026-02-30)
function isValidDate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !isNaN(d) && d.toISOString().slice(0, 10) === s;
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = reqUrl.pathname;
  const searchParams = reqUrl.searchParams;

  // OPTIONS pre-flight
  if (req.method === 'OPTIONS') {
    setCorsHeaders(res);
    res.writeHead(204);
    res.end();
    return;
  }

  // HEAD: o Node já omite o corpo sozinho (usado por monitores de uptime e CDNs)
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return sendJson(res, 405, { success: false, error: 'Método não permitido' });
  }

  // --- API ENDPOINTS ---

  // GET /api/v1/today or /api/today
  if (pathname === '/api/v1/today' || pathname === '/api/today') {
    const dateOverride = searchParams.get('date');
    if (dateOverride !== null && !isValidDate(dateOverride)) {
      return sendJson(res, 400, { success: false, error: 'Parâmetro "date" deve estar no formato AAAA-MM-DD.' });
    }
    const result = getCuriosityOfDay(CURIOSIDADES, dateOverride);
    return sendJson(res, 200, {
      success: true,
      meta: {
        date: result.date,
        total_items: CURIOSIDADES.length,
        timezone: 'America/Campo_Grande'
      },
      data: result.curiosity
    }, dateOverride
      ? 'public, max-age=86400' // data fixa: a resposta não muda
      : `public, max-age=${secondsUntilMidnightMS()}`); // troca à meia-noite em MS
  }

  // GET /api/v1/random or /api/random
  if (pathname === '/api/v1/random' || pathname === '/api/random') {
    const randomIndex = Math.floor(Math.random() * CURIOSIDADES.length);
    return sendJson(res, 200, {
      success: true,
      data: CURIOSIDADES[randomIndex]
    });
  }

  // GET /api/v1/stats or /api/stats
  if (pathname === '/api/v1/stats' || pathname === '/api/stats') {
    return sendJson(res, 200, {
      success: true,
      data: {
        total: CURIOSIDADES.length,
        estado: 'Mato Grosso do Sul',
        sigla: 'MS',
        capital: 'Campo Grande',
        fonte_dados: 'cAPIvara MS'
      }
    }, CACHE_1H);
  }

  // GET /api/v1/categorias
  if (pathname === '/api/v1/categorias' || pathname === '/api/categorias') {
    return sendJson(res, 200, { success: true, data: CATEGORIAS }, CACHE_1H);
  }

  // GET /api/v1/curiosities/:id
  const singleMatch = pathname.match(/^\/api\/(?:v1\/)?curiosities\/(\d+)$/);
  if (singleMatch) {
    const id = parseInt(singleMatch[1], 10);
    const item = CURIOSIDADES.find(c => c.id === id);
    if (!item) {
      return sendJson(res, 404, { success: false, error: `Curiosidade com ID ${id} não encontrada.` });
    }
    return sendJson(res, 200, { success: true, data: item }, CACHE_1H);
  }

  // GET /api/v1/curiosities or /api/curiosities
  if (pathname === '/api/v1/curiosities' || pathname === '/api/curiosities') {
    const query = searchParams.get('q') || searchParams.get('search') || '';
    const page = parsePositiveInt(searchParams.get('page'), 1);
    const rawLimit = parsePositiveInt(searchParams.get('limit'), 20);
    if (page === null || rawLimit === null) {
      return sendJson(res, 400, { success: false, error: 'Parâmetros "page" e "limit" devem ser inteiros maiores que zero.' });
    }
    const limit = Math.min(100, rawLimit);

    const categoria = searchParams.get('categoria');
    if (categoria !== null && !CATEGORIAS.some(c => c.slug === categoria)) {
      return sendJson(res, 400, {
        success: false,
        error: `Categoria inválida. Use uma destas: ${CATEGORIAS.map(c => c.slug).join(', ')}.`
      });
    }

    let filtered = categoria ? CURIOSIDADES.filter(c => c.categoria === categoria) : CURIOSIDADES;
    if (query) {
      const q = normalize(query);
      filtered = filtered.filter(c =>
        normalize(c.titulo).includes(q) ||
        normalize(c.curiosidade).includes(q) ||
        normalize(c.fonte).includes(q)
      );
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginatedItems = filtered.slice(startIndex, startIndex + limit);

    return sendJson(res, 200, {
      success: true,
      meta: {
        page,
        limit,
        total,
        total_pages: totalPages,
        query: query || null,
        categoria
      },
      data: paginatedItems
    }, CACHE_1H);
  }

  // --- STATIC ASSETS & EMBED WIDGET ---

  // GET /widget.js
  if (pathname === '/widget.js') {
    return sendFile(res, path.join(ROOT_DIR, 'public', 'widget.js'), 'application/javascript; charset=utf-8');
  }

  // GET /embed
  if (pathname === '/embed') {
    return sendFile(res, path.join(ROOT_DIR, 'public', 'embed.html'), 'text/html; charset=utf-8');
  }

  // GET /style.css
  if (pathname === '/style.css') {
    return sendFile(res, path.join(ROOT_DIR, 'public', 'style.css'), 'text/css; charset=utf-8');
  }

  // GET /
  if (pathname === '/' || pathname === '/index.html') {
    return sendFile(res, path.join(ROOT_DIR, 'public', 'index.html'), 'text/html; charset=utf-8');
  }

  // Fallback 404
  return sendJson(res, 404, { success: false, error: 'Rota não encontrada' });
});

server.listen(PORT, () => {
  console.log(`[cAPIvara MS] Servidor rodando em http://localhost:${PORT}`);
});
