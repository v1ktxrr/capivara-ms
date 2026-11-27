(() => {
  const ORIGIN = location.origin;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const getJSON = (url) => fetch(url).then((r) => r.json());
  const label = (slug) => ({ historia: 'história' }[slug] || slug);
  const brDate = (iso) => (iso ? iso.split('-').reverse().join('/') : 'Acervo');

  // Troca de conteúdo com blur (Emil: o blur funde os dois estados num só)
  function swap(el, update) {
    el.classList.add('is-swapping');
    setTimeout(() => {
      update();
      requestAnimationFrame(() => el.classList.remove('is-swapping'));
    }, 140);
  }

  function highlightJson(obj) {
    return esc(JSON.stringify(obj, null, 2)).replace(
      /(&quot;(?:\\u[a-fA-F0-9]{4}|\\[^u]|(?!&quot;).)*?&quot;(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?)/g,
      (m) => {
        if (m.startsWith('&quot;')) {
          return m.endsWith(':') ? `<span class="s-key">${m.slice(0, -1)}</span>:` : `<span class="s-str">${m}</span>`;
        }
        return /true|false|null/.test(m) ? `<span class="s-bool">${m}</span>` : `<span class="s-num">${m}</span>`;
      }
    );
  }

  // ------------------------------------------------------------------ cópia
  function copy(text, done) {
    (navigator.clipboard?.writeText(text) || Promise.reject()).then(done).catch(() => {
      const ta = Object.assign(document.createElement('textarea'), { value: text });
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (_) {}
      ta.remove();
    });
  }
  function flash(btn, label) {
    btn.dataset.copied = 'true';
    if (label) label.textContent = 'Copiado';
    clearTimeout(btn._t);
    btn._t = setTimeout(() => {
      delete btn.dataset.copied;
      if (label) label.textContent = 'Copiar';
    }, 1600);
  }
  document.querySelectorAll('.copy-btn[data-copy-id]').forEach((btn) =>
    btn.addEventListener('click', () => copy($(btn.dataset.copyId).textContent, () => flash(btn, btn.querySelector('.copy-label'))))
  );
  const host = ORIGIN.replace(/^https?:\/\//, '');
  $('base-endpoint-text').textContent = `${host}/api/v1/today`;
  $('btn-copy-base').addEventListener('click', (e) => copy(`${ORIGIN}/api/v1/today`, () => flash(e.currentTarget)));

  // ------------------------------------------------------------------ 1. placa do dia
  const stage = $('placa-stage');
  const reqStatus = $('req-status');
  const picker = $('placa-date-picker');
  let lastPayload = null;

  function renderPlaca(payload, mode) {
    const item = payload.data;
    $('placa-mode').textContent = mode;
    $('placa-date').textContent = payload.meta?.date ? brDate(payload.meta.date) : `#${item.id}`;
    $('placa-cat').textContent = label(item.categoria);
    $('placa-title').textContent = item.titulo;
    $('placa-text').textContent = item.curiosidade;
    $('placa-id').textContent = item.id;
    const src = $('placa-src');
    src.textContent = '';
    if (item.fonte_url) {
      const a = Object.assign(document.createElement('a'), { href: item.fonte_url, target: '_blank', rel: 'noopener noreferrer', textContent: item.fonte });
      src.appendChild(a);
    } else {
      src.textContent = item.fonte || 'Tradição popular de MS';
    }
    $('placa-json').innerHTML = highlightJson(payload);
    if (payload.meta?.date && !picker.value) picker.value = payload.meta.date;
  }

  function loadPlaca(url, mode) {
    $('req-path').textContent = url;
    reqStatus.dataset.state = 'loading';
    reqStatus.textContent = 'consultando';
    const t0 = performance.now();
    fetch(url)
      .then(async (res) => {
        const ms = Math.max(1, Math.round(performance.now() - t0));
        const payload = await res.json();
        reqStatus.dataset.state = res.ok ? 'ok' : 'error';
        reqStatus.textContent = `${res.status} ${res.ok ? 'OK' : ''} ${ms} ms`.replace('  ', ' ');
        if (!payload.success) throw new Error(payload.error);
        lastPayload = payload;
        swap(stage, () => renderPlaca(payload, mode));
      })
      .catch(() => {
        reqStatus.dataset.state = 'error';
        reqStatus.textContent = 'sem resposta';
        $('placa-title').textContent = 'Não deu para falar com a API';
        $('placa-text').textContent = 'Confira a conexão e toque em “Do dia” para tentar de novo.';
      });
  }

  $('btn-today').addEventListener('click', () => { picker.value = ''; loadPlaca('/api/v1/today', 'Curiosidade do dia'); });
  $('btn-random').addEventListener('click', () => loadPlaca('/api/v1/random', 'Sorteada agora'));
  picker.addEventListener('change', () => {
    if (picker.value) loadPlaca(`/api/v1/today?date=${picker.value}`, `Curiosidade de ${brDate(picker.value)}`);
  });

  document.querySelectorAll('.placa .seg button').forEach((btn) =>
    btn.addEventListener('click', () => {
      document.querySelectorAll('.placa .seg button').forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      swap(stage, () => {
        const json = btn.dataset.view === 'json';
        stage.dataset.view = btn.dataset.view;
        $('placa-view').hidden = json;
        $('placa-json').hidden = !json;
      });
    })
  );

  loadPlaca('/api/v1/today', 'Curiosidade do dia');

  // ------------------------------------------------------------------ 2. linha do tempo
  const MIN = 1500, MAX = 2030;
  const yearsEl = $('years');
  const eventEl = $('event');
  let events = [];
  let current = 0;

  // shortcut: o ano vem do primeiro número de 4 dígitos no texto; um campo "ano" nos dados seria mais exato
  const yearOf = (c) => {
    const m = `${c.titulo} ${c.curiosidade}`.match(/\b(1[5-9]\d\d|20[0-2]\d)\b/);
    return m ? Number(m[1]) : null;
  };
  const pct = (y) => ((y - MIN) / (MAX - MIN)) * 100;

  function selectEvent(i, scroll = true) {
    current = Math.max(0, Math.min(events.length - 1, i));
    const ev = events[current];
    yearsEl.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-selected', String(j === current)));
    const btn = yearsEl.children[current];
    if (scroll && btn) yearsEl.scrollTo({ left: btn.offsetLeft - yearsEl.clientWidth / 2 + btn.offsetWidth / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    $('ruler-cursor').style.transform = `translateX(${pct(ev.year)}cqw)`;
    $('ruler').querySelectorAll('i').forEach((t, j) => t.classList.toggle('on', j === current));
    $('year-prev').disabled = current === 0;
    $('year-next').disabled = current === events.length - 1;
    swap(eventEl, () => {
      $('event-year').textContent = ev.year;
      $('event-title').textContent = ev.item.titulo;
      $('event-text').textContent = ev.item.curiosidade;
      $('event-route').textContent = `GET /api/v1/curiosities/${ev.item.id}`;
    });
  }

  getJSON('/api/v1/curiosities?categoria=historia&limit=100')
    .then((p) => {
      events = p.data.map((item) => ({ item, year: yearOf(item) })).filter((e) => e.year).sort((a, b) => a.year - b.year);
      if (!events.length) throw new Error();
      $('ruler-ticks').innerHTML =
        [1500, 1600, 1700, 1800, 1900, 2000].map((y) => `<b style="left:${pct(y)}%">${y}</b>`).join('') +
        events.map((e) => `<i style="left:${pct(e.year)}%"></i>`).join('');
      yearsEl.innerHTML = events.map((e, i) => `<button type="button" role="option" aria-selected="false" tabindex="-1" data-i="${i}">${e.year}</button>`).join('');
      yearsEl.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => selectEvent(Number(b.dataset.i))));
      selectEvent(0, false);
    })
    .catch(() => { $('event-title').textContent = 'Não deu para montar a linha do tempo agora.'; });

  $('year-prev').addEventListener('click', () => selectEvent(current - 1));
  $('year-next').addEventListener('click', () => selectEvent(current + 1));
  yearsEl.addEventListener('keydown', (e) => {
    const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (k) { e.preventDefault(); selectEvent(current + k); }
    if (e.key === 'Home') { e.preventDefault(); selectEvent(0); }
    if (e.key === 'End') { e.preventDefault(); selectEvent(events.length - 1); }
  });

  // ------------------------------------------------------------------ 3. acervo
  const entriesEl = $('entries');
  const moreBtn = $('archive-more');
  const searchEl = $('archive-search');
  const state = { categoria: '', q: '', page: 1 };
  let archiveUrl = '';
  let searchTimer;

  function archiveQuery(page) {
    const p = new URLSearchParams({ limit: '6', page: String(page) });
    if (state.categoria) p.set('categoria', state.categoria);
    if (state.q) p.set('q', state.q);
    return `/api/v1/curiosities?${p}`;
  }

  const entryHtml = (c) => `
    <article class="entry">
      <div class="entry-meta"><span>${esc(label(c.categoria))}</span><span>#${c.id}</span></div>
      <h3>${esc(c.titulo)}</h3>
      <p>${esc(c.curiosidade)}</p>
      <p class="entry-src">${c.fonte_url ? `<a href="${esc(c.fonte_url)}" target="_blank" rel="noopener noreferrer">${esc(c.fonte)}</a>` : esc(c.fonte || 'Acervo cAPIvaraMS')}</p>
    </article>`;

  function loadArchive(append = false) {
    state.page = append ? state.page + 1 : 1;
    const url = archiveQuery(state.page);
    if (!append) archiveUrl = url.replace(/&?page=1\b/, '');
    entriesEl.setAttribute('aria-busy', 'true');
    getJSON(url)
      .then((p) => {
        const { total, total_pages } = p.meta;
        const filtro = [state.categoria && `em ${label(state.categoria)}`, state.q && `para “${state.q}”`].filter(Boolean).join(' ');
        $('archive-count').textContent = `${total} ${total === 1 ? 'curiosidade' : 'curiosidades'}${filtro ? ' ' + filtro : ' no acervo'}`;
        const html = p.data.map(entryHtml).join('');
        if (append) entriesEl.insertAdjacentHTML('beforeend', html);
        else entriesEl.innerHTML = html || `<p class="empty">Nada encontrado com esse termo. Tente uma palavra mais curta ou escolha “todas” nas categorias.</p>`;
        moreBtn.hidden = state.page >= total_pages;
      })
      .catch(() => { $('archive-count').textContent = 'Não deu para carregar o acervo. Recarregue a página.'; })
      .finally(() => entriesEl.removeAttribute('aria-busy'));
  }

  function pickCat(slug) {
    state.categoria = slug;
    $('cats').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.slug === slug)));
    loadArchive();
  }

  getJSON('/api/v1/categorias').then((p) => {
    $('stat-cats').textContent = p.data.length;
    const total = p.data.reduce((a, c) => a + c.total, 0);
    $('stat-total').textContent = total;
    $('cats').innerHTML = [{ slug: '', total, label: 'todas' }, ...p.data]
      .map((c) => `<li><button type="button" data-slug="${esc(c.slug)}" aria-pressed="${c.slug === ''}"><span>${esc(c.label || label(c.slug))}</span><span class="n">${c.total}</span></button></li>`)
      .join('');
    $('cats').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => pickCat(b.dataset.slug)));
  }).catch(() => {});

  searchEl.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.q = searchEl.value.trim(); loadArchive(); }, 160);
  });
  moreBtn.addEventListener('click', () => loadArchive(true));
  document.querySelectorAll('.plate').forEach((pl) =>
    pl.addEventListener('click', () => {
      searchEl.value = '';
      state.q = '';
      pickCat(pl.dataset.cat);
      document.querySelector('.archive').scrollIntoView({ behavior: 'smooth', block: 'start' });
    })
  );
  $('archive-to-api').addEventListener('click', () => {
    runRoute(archiveUrl);
    $('api').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  loadArchive();

  // ------------------------------------------------------------------ 4. playground
  const out = $('console-output');
  const routeInput = $('route-input');
  const routes = document.querySelectorAll('.route');
  let lastRaw = '';

  function chatPreview(text) {
    const [first = '', ...rest] = text.split('\n');
    const lines = rest.map((l) => l.trim()).filter(Boolean);
    const meta = lines.filter((l) => /^(📍|🔗)/u.test(l));
    const body = lines.filter((l) => !meta.includes(l));
    return `<div class="chat"><span class="chat-label">Assim chega no WhatsApp ou Telegram</span>
      <div class="bubble"><strong>${esc(first.replace(/^\*|\*$/g, ''))}</strong>${body.map((l) => `<p>${esc(l)}</p>`).join('')}${meta.length ? `<small>${meta.map(esc).join('<br>')}</small>` : ''}</div></div>`;
  }

  function runRoute(raw) {
    const path = raw.startsWith('/') ? raw : `/${raw}`;
    routeInput.value = path;
    routes.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.url === path)));
    const t0 = performance.now();
    out.classList.add('is-loading');
    fetch(path)
      .then(async (res) => {
        const ms = Math.max(1, Math.round(performance.now() - t0));
        const ct = (res.headers.get('content-type') || '').split(';')[0];
        const text = await res.text();
        lastRaw = text;
        $('http-status').textContent = `${res.status} ${res.statusText || (res.ok ? 'OK' : 'Erro')}`;
        $('http-status').dataset.error = String(!res.ok);
        $('response-time').textContent = `${ms} ms`;
        $('response-type').textContent = ct || '—';
        if (ct.includes('text/plain')) out.innerHTML = chatPreview(text);
        else {
          try { out.innerHTML = highlightJson(JSON.parse(text)); } catch (_) { out.textContent = text; }
        }
      })
      .catch((err) => {
        $('http-status').textContent = 'Erro';
        $('http-status').dataset.error = 'true';
        out.textContent = `// Não deu para conectar: ${err.message}`;
      })
      .finally(() => out.classList.remove('is-loading'));
  }

  routes.forEach((b) => b.addEventListener('click', () => runRoute(b.dataset.url)));
  $('route-form').addEventListener('submit', (e) => { e.preventDefault(); runRoute(routeInput.value.trim() || '/api/v1/today'); });
  $('btn-copy-response').addEventListener('click', (e) => lastRaw && copy(lastRaw, () => flash(e.currentTarget, e.currentTarget.querySelector('.copy-label'))));
  runRoute('/api/v1/today');

  // ------------------------------------------------------------------ 5. exemplos
  const snippets = {
    js: `// Curiosidade do dia (sem chave, CORS liberado)
const res = await fetch('${ORIGIN}/api/v1/today');
const { data, meta } = await res.json();

console.log(meta.date, data.categoria);
console.log(data.titulo);
console.log(data.curiosidade);`,
    react: `import { useEffect, useState } from 'react';

export function CuriosidadeMS() {
  const [item, setItem] = useState(null);

  useEffect(() => {
    fetch('${ORIGIN}/api/v1/today')
      .then((res) => res.json())
      .then((payload) => setItem(payload.data));
  }, []);

  if (!item) return null;

  return (
    <article>
      <h3>{item.titulo}</h3>
      <p>{item.curiosidade}</p>
      <small>Fonte: {item.fonte}</small>
    </article>
  );
}`,
    python: `import requests

res = requests.get('${ORIGIN}/api/v1/today', timeout=10)
res.raise_for_status()
item = res.json()['data']

print(f"[{item['categoria']}] {item['titulo']}")
print(item['curiosidade'])`,
    curl: `# Curiosidade do dia (JSON)
curl "${ORIGIN}/api/v1/today"

# Mensagem pronta para WhatsApp / Telegram
curl "${ORIGIN}/api/v1/today?format=text"

# Filtro por categoria e busca sem acento
curl "${ORIGIN}/api/v1/curiosities?categoria=gastronomia&q=soba"`
  };

  // Indicador deslizante compartilhado pelas abas e pelos seletores
  function moveInd(track, btn) {
    const ind = track.querySelector('.tab-ind');
    if (ind && btn) ind.style.cssText = `width:${btn.offsetWidth}px;transform:translateX(${btn.offsetLeft}px)`;
  }
  const tabs = $('code-tabs');
  function pickTab(btn) {
    tabs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    moveInd(tabs, btn);
    $('code-snippet').textContent = snippets[btn.dataset.lang];
  }
  tabs.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => pickTab(b)));
  pickTab(tabs.querySelector('[aria-selected="true"]'));

  // ------------------------------------------------------------------ 6. widget
  const widgetSeg = $('widget-theme');
  function mountWidget(theme) {
    $('widget-stage').dataset.theme = theme;
    $('widget-code').textContent = `<script src="${ORIGIN}/widget.js" data-theme="${theme}"><\/script>`;
    $('iframe-code').textContent = `<iframe src="${ORIGIN}/embed?theme=${theme}" width="100%" height="380" frameborder="0"></iframe>`;
    const area = $('widget-preview');
    area.innerHTML = '<div id="widget-mount"></div>';
    const s = document.createElement('script');
    s.src = '/widget.js?v=3';
    s.dataset.container = '#widget-mount';
    s.dataset.theme = theme;
    area.appendChild(s);
  }
  widgetSeg.querySelectorAll('button').forEach((b) =>
    b.addEventListener('click', () => {
      widgetSeg.querySelectorAll('button').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
      mountWidget(b.dataset.theme);
    })
  );
  mountWidget('light');

  const resync = () => moveInd(tabs, tabs.querySelector('[aria-selected="true"]'));
  addEventListener('resize', resync);
  document.fonts?.ready.then(resync);

  // ------------------------------------------------------------------ revelação das fotos
  const io = 'IntersectionObserver' in window && new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('shown'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.plate').forEach((el, i) => {
    el.style.setProperty('--i', i);
    io ? io.observe(el) : el.classList.add('shown');
  });
})();
