import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getCuriosityOfDay } from './utils/daily.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.join(__dirname, '..');

// Load dataset
const DATA_PATH = path.join(__dirname, 'data', 'curiosidades.json');
let CURIOSIDADES = [];

try {
  const fileData = fs.readFileSync(DATA_PATH, 'utf-8');
  CURIOSIDADES = JSON.parse(fileData);
  console.log(`[API-MS] Base de dados carregada com sucesso: ${CURIOSIDADES.length} curiosidades.`);
} catch (err) {
  console.error(`[API-MS] Erro ao carregar base de dados:`, err.message);
  process.exit(1);
}

const PORT = process.env.PORT || 3000;

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function sendJson(res, statusCode, data) {
  setCorsHeaders(res);
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data, null, 2));
}

function sendFile(res, filePath, contentType) {
  setCorsHeaders(res);
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Ficheiro não encontrado');
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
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

  if (req.method !== 'GET') {
    return sendJson(res, 405, { success: false, error: 'Método não permitido' });
  }

  // --- API ENDPOINTS ---

  // GET /api/v1/today or /api/today
  if (pathname === '/api/v1/today' || pathname === '/api/today') {
    const dateOverride = searchParams.get('date');
    const result = getCuriosityOfDay(CURIOSIDADES, dateOverride);
    return sendJson(res, 200, {
      success: true,
      meta: {
        date: result.date,
        total_items: CURIOSIDADES.length,
        timezone: 'America/Campo_Grande'
      },
      data: result.curiosity
    });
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
        fonte_dados: 'Curiosidades-MS Dataset'
      }
    });
  }

  // GET /api/v1/curiosities/:id
  const singleMatch = pathname.match(/^\/api\/(?:v1\/)?curiosities\/(\d+)$/);
  if (singleMatch) {
    const id = parseInt(singleMatch[1], 10);
    const item = CURIOSIDADES.find(c => c.id === id);
    if (!item) {
      return sendJson(res, 404, { success: false, error: `Curiosidade com ID ${id} não encontrada.` });
    }
    return sendJson(res, 200, { success: true, data: item });
  }

  // GET /api/v1/curiosities or /api/curiosities
  if (pathname === '/api/v1/curiosities' || pathname === '/api/curiosities') {
    const query = searchParams.get('q') || searchParams.get('search') || '';
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '20', 10)));

    let filtered = CURIOSIDADES;
    if (query) {
      const qLower = query.toLowerCase();
      filtered = CURIOSIDADES.filter(c =>
        c.titulo.toLowerCase().includes(qLower) ||
        c.curiosidade.toLowerCase().includes(qLower) ||
        c.fonte.toLowerCase().includes(qLower)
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
        query: query || null
      },
      data: paginatedItems
    });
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
  console.log(`[API-MS] Servidor rodando em http://localhost:${PORT}`);
});
