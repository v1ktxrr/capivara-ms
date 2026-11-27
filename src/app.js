// A API inteira num handler de Request -> Response (padrão da web).
// O mesmo código roda no Node (src/server.js) e no Cloudflare Workers (src/worker.js).
import { getCuriosityOfDay, secondsUntilMidnightMS } from './utils/daily.js';

// Os dados só mudam a cada deploy, então respostas de sucesso podem ficar em cache
const CACHE_1H = 'public, max-age=3600';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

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

export function createApp(CURIOSIDADES) {
  // Contagem por categoria, calculada uma vez a partir dos dados
  const CATEGORIAS = Object.entries(
    CURIOSIDADES.reduce((acc, c) => ({ ...acc, [c.categoria]: (acc[c.categoria] || 0) + 1 }), {})
  ).map(([slug, total]) => ({ slug, total })).sort((a, b) => a.slug.localeCompare(b.slug));

  return function handle(request) {
    const { pathname, searchParams } = new URL(request.url);
    // HEAD: mesma resposta do GET, sem corpo (usado por monitores de uptime e CDNs)
    const head = request.method === 'HEAD';

    const send = (status, body, type, cacheControl) => new Response(head ? null : body, {
      status,
      headers: {
        ...CORS,
        'Content-Type': `${type}; charset=utf-8`,
        'Cache-Control': status < 400 ? cacheControl : 'no-store'
      }
    });
    const json = (status, data, cacheControl = 'no-store') =>
      send(status, JSON.stringify(data, null, 2), 'application/json', cacheControl);

    // Texto pronto para colar em chat (WhatsApp/Telegram); o *título* vira negrito
    const texto = (c, cacheControl) => send(200, [
      `*${c.titulo}*`, '', c.curiosidade, '',
      `📍 Fonte: ${c.fonte}`,
      ...(c.fonte_url ? [`🔗 ${c.fonte_url}`] : [])
    ].join('\n'), 'text/plain', cacheControl);
    const formatoInvalido = () => {
      const f = searchParams.get('format');
      return f !== null && f !== 'json' && f !== 'text'
        ? json(400, { success: false, error: 'Parâmetro "format" deve ser "json" ou "text".' })
        : null;
    };
    const comoTexto = searchParams.get('format') === 'text';

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (request.method !== 'GET' && !head) return json(405, { success: false, error: 'Método não permitido' });

    // GET /api/v1/today
    if (pathname === '/api/v1/today' || pathname === '/api/today') {
      const dateOverride = searchParams.get('date');
      if (dateOverride !== null && !isValidDate(dateOverride)) {
        return json(400, { success: false, error: 'Parâmetro "date" deve estar no formato AAAA-MM-DD.' });
      }
      const erroFormato = formatoInvalido();
      if (erroFormato) return erroFormato;
      const result = getCuriosityOfDay(CURIOSIDADES, dateOverride);
      const cache = dateOverride
        ? 'public, max-age=86400' // data fixa: a resposta não muda
        : `public, max-age=${secondsUntilMidnightMS()}`; // troca à meia-noite em MS
      if (comoTexto) return texto(result.curiosity, cache);
      return json(200, {
        success: true,
        meta: { date: result.date, total_items: CURIOSIDADES.length, timezone: 'America/Campo_Grande' },
        data: result.curiosity
      }, cache);
    }

    // GET /api/v1/random
    if (pathname === '/api/v1/random' || pathname === '/api/random') {
      const erroFormato = formatoInvalido();
      if (erroFormato) return erroFormato;
      const item = CURIOSIDADES[Math.floor(Math.random() * CURIOSIDADES.length)];
      return comoTexto ? texto(item, 'no-store') : json(200, { success: true, data: item });
    }

    // GET /api/v1/stats
    if (pathname === '/api/v1/stats' || pathname === '/api/stats') {
      return json(200, {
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
      return json(200, { success: true, data: CATEGORIAS }, CACHE_1H);
    }

    // GET /api/v1/curiosities/:id
    const singleMatch = pathname.match(/^\/api\/(?:v1\/)?curiosities\/(\d+)$/);
    if (singleMatch) {
      const id = parseInt(singleMatch[1], 10);
      const item = CURIOSIDADES.find(c => c.id === id);
      if (!item) return json(404, { success: false, error: `Curiosidade com ID ${id} não encontrada.` });
      return json(200, { success: true, data: item }, CACHE_1H);
    }

    // GET /api/v1/curiosities
    if (pathname === '/api/v1/curiosities' || pathname === '/api/curiosities') {
      const query = searchParams.get('q') || searchParams.get('search') || '';
      const page = parsePositiveInt(searchParams.get('page'), 1);
      const rawLimit = parsePositiveInt(searchParams.get('limit'), 20);
      if (page === null || rawLimit === null) {
        return json(400, { success: false, error: 'Parâmetros "page" e "limit" devem ser inteiros maiores que zero.' });
      }
      const limit = Math.min(100, rawLimit);

      const categoria = searchParams.get('categoria');
      if (categoria !== null && !CATEGORIAS.some(c => c.slug === categoria)) {
        return json(400, {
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
      const startIndex = (page - 1) * limit;
      return json(200, {
        success: true,
        meta: { page, limit, total, total_pages: Math.ceil(total / limit) || 1, query: query || null, categoria },
        data: filtered.slice(startIndex, startIndex + limit)
      }, CACHE_1H);
    }

    return json(404, { success: false, error: 'Rota não encontrada' });
  };
}
