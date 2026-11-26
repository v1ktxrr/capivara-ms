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

// No Workers estes arquivos vêm do binding de assets (wrangler.toml); aqui, do disco
const ESTATICOS = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/embed': ['embed.html', 'text/html; charset=utf-8'],
  '/widget.js': ['widget.js', 'application/javascript; charset=utf-8'],
  '/style.css': ['style.css', 'text/css; charset=utf-8']
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const estatico = ESTATICOS[url.pathname];
  if (estatico && (req.method === 'GET' || req.method === 'HEAD')) {
    const [arquivo, tipo] = estatico;
    res.writeHead(200, { 'Content-Type': tipo, 'Cache-Control': 'public, max-age=3600' });
    return req.method === 'HEAD' ? res.end() : fs.createReadStream(path.join(PUBLIC_DIR, arquivo)).pipe(res);
  }

  const resposta = handle(new Request(url, { method: req.method }));
  res.writeHead(resposta.status, Object.fromEntries(resposta.headers));
  if (resposta.body) Readable.fromWeb(resposta.body).pipe(res);
  else res.end();
});

server.listen(PORT, () => {
  console.log(`[cAPIvara MS] Servidor rodando em http://localhost:${PORT}`);
});
