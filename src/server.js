// Servidor Node: serve os arquivos de public/ e repassa o resto para a API (src/app.js).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, '..', 'public');

let CURIOSIDADES = [];
try {
  CURIOSIDADES = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'curiosidades.json'), 'utf-8'));
  console.log(`[cAPIvara MS] Base de dados carregada com sucesso: ${CURIOSIDADES.length} curiosidades.`);
} catch (err) {
  console.error(`[cAPIvara MS] Erro ao carregar base de dados:`, err.message);
  process.exit(1);
}

const handle = createApp(CURIOSIDADES);
const PORT = process.env.PORT || 3000;

// No Workers os arquivos de public/ vêm do binding de assets (wrangler.toml); aqui, do disco
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json; charset=utf-8'
};

const ALIASES = {
  '/': 'index.html',
  '/embed': 'embed.html'
};

function resolvePublicFile(pathname) {
  const rel = ALIASES[pathname] || pathname.replace(/^\/+/, '');
  if (!rel || rel.includes('..')) return null;
  const full = path.resolve(PUBLIC_DIR, rel);
  if (!full.startsWith(PUBLIC_DIR + path.sep)) return null;
  try {
    if (!fs.statSync(full).isFile()) return null;
  } catch {
    return null;
  }
  const type = MIME[path.extname(full).toLowerCase()];
  return type ? [full, type] : null;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (req.method === 'GET' || req.method === 'HEAD') {
    const estatico = resolvePublicFile(url.pathname);
    if (estatico) {
      const [arquivo, tipo] = estatico;
      res.writeHead(200, { 'Content-Type': tipo, 'Cache-Control': 'public, max-age=3600' });
      return req.method === 'HEAD' ? res.end() : fs.createReadStream(arquivo).pipe(res);
    }
  }

  const resposta = handle(new Request(url, { method: req.method }));
  res.writeHead(resposta.status, Object.fromEntries(resposta.headers));
  if (resposta.body) Readable.fromWeb(resposta.body).pipe(res);
  else res.end();
});

server.listen(PORT, () => {
  console.log(`[cAPIvara MS] Servidor rodando em http://localhost:${PORT}`);
});
