(function () {
  const currentScript =
    document.currentScript ||
    Array.from(document.querySelectorAll('script[src*="widget.js"]')).pop();

  const apiBase = currentScript && currentScript.src ? new URL(currentScript.src).origin : location.origin;
  const containerSelector = currentScript?.getAttribute('data-container');
  const theme = currentScript?.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

  // @font-face não funciona dentro do Shadow DOM: a folha de fontes vai uma vez para o <head> da página
  const FONTS = 'https://fonts.googleapis.com/css2?family=Archivo:wght@400..700&family=Newsreader:opsz,wght@6..72,400&family=Spline+Sans+Mono:wght@400;500&display=swap';
  if (!document.querySelector(`link[href="${FONTS}"]`)) {
    document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: FONTS }));
  }

  const P = theme === 'light'
    ? { bg: '#f6f3ea', line: 'rgb(18 28 21 / 0.13)', ink: '#121c15', ink2: '#46544a', ink3: '#5f6c63', accent: '#1c5331', catBg: 'rgb(232 169 58 / 0.2)', catInk: '#6e4609', btnBg: '#1c5331', btnInk: '#ffffff', btnHover: '#236a3e', mark: '#1c5331', shadow: '0 1px 2px rgb(18 28 21 / 0.05), 0 16px 36px -14px rgb(18 28 21 / 0.16)' }
    : { bg: '#111d16', line: 'rgb(237 234 223 / 0.12)', ink: '#edeadf', ink2: '#a9b5ab', ink3: '#8a998e', accent: '#9fd3ad', catBg: 'rgb(232 169 58 / 0.14)', catInk: '#e8a93a', btnBg: '#e8a93a', btnInk: '#0b1510', btnHover: '#f0b952', mark: '#edeadf', shadow: '0 1px 2px rgb(0 0 0 / 0.25), 0 20px 44px -18px rgb(0 0 0 / 0.6)' };

  const css = `
    :host { display: block; container-type: inline-size; -webkit-font-smoothing: antialiased; }
    * { box-sizing: border-box; margin: 0; }
    .card {
      max-width: 520px; background: ${P.bg}; color: ${P.ink};
      border: 1px solid ${P.line}; border-radius: 14px; box-shadow: ${P.shadow}; overflow: hidden;
      font: 400 14px/1.5 "Archivo", system-ui, sans-serif;
    }
    .top { display: flex; align-items: center; gap: 10px; padding: 14px 18px; border-bottom: 1px solid ${P.line}; }
    .mark { width: 20px; height: 20px; flex-shrink: 0; color: ${P.mark}; }
    .mode { font-weight: 700; font-size: 13.5px; }
    .date { font: 400 12px/1 "Spline Sans Mono", ui-monospace, monospace; color: ${P.ink3}; font-variant-numeric: tabular-nums; }
    .cat { margin-left: auto; padding: 3px 9px; border-radius: 999px; background: ${P.catBg}; color: ${P.catInk}; font: 500 11.5px/1.4 "Spline Sans Mono", ui-monospace, monospace; }
    .body { padding: 18px 18px 16px; transition: opacity 180ms ease, filter 180ms ease, transform 180ms cubic-bezier(0.23, 1, 0.32, 1); }
    .body.swapping { opacity: 0; filter: blur(4px); transform: translateY(2px); }
    .title { font: 700 20px/1.2 "Archivo", system-ui, sans-serif; letter-spacing: -0.02em; text-wrap: balance; }
    .text { margin-top: 10px; font: 400 16.5px/1.6 "Newsreader", Georgia, serif; color: ${P.ink}; text-wrap: pretty; }
    .src { margin-top: 12px; font-size: 12.5px; color: ${P.ink2}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .src a { color: inherit; text-decoration-color: ${P.line}; text-underline-offset: 3px; }
    .src a:hover { color: ${P.ink}; text-decoration-color: currentColor; }
    .foot { display: flex; align-items: center; gap: 12px; padding: 10px 10px 10px 18px; border-top: 1px dashed ${P.line}; }
    .route { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 400 11.5px/1.4 "Spline Sans Mono", ui-monospace, monospace; color: ${P.ink3}; text-decoration: none; }
    .route b { font-weight: 500; color: ${P.accent}; }
    .route:hover { color: ${P.ink}; }
    .btn {
      margin-left: auto; flex-shrink: 0; min-height: 36px; padding: 0 14px; border: 0; border-radius: 999px; cursor: pointer;
      background: ${P.btnBg}; color: ${P.btnInk}; font: 700 13px/1 "Archivo", system-ui, sans-serif;
      transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1), background-color 160ms ease;
    }
    .btn:hover { background: ${P.btnHover}; }
    .btn:active { transform: scale(0.97); }
    .btn:focus-visible, a:focus-visible { outline: 2px solid ${P.accent}; outline-offset: 2px; }
    @container (max-width: 340px) { .route { display: none; } .date { display: none; } }
    @media (prefers-reduced-motion: reduce) { .body, .btn { transition: none; } .body.swapping { filter: none; transform: none; } }
  `;

  function init() {
    let host = containerSelector ? document.querySelector(containerSelector) : null;
    if (!host) {
      host = document.createElement('div');
      host.id = 'capivara-ms-widget';
      currentScript?.parentNode ? currentScript.parentNode.insertBefore(host, currentScript.nextSibling) : document.body.appendChild(host);
    }
    const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${css}</style>
      <article class="card" aria-live="polite">
        <header class="top">
          <svg class="mark" viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M70 62C69 47 79 38 90 41C98 43 102 51 100 59C132 59 170 62 195 69C214 74 224 88 224 110C224 120 223 128 219 135L184 135C179 135 176 138 176 141.5C176 145 179 148 184 148L213 148C204 157 190 161 166 161C163 176 164 192 169 206C171 212 167 216 160 216L48 216C40 216 36 211 35 202C32 166 38 114 70 62ZM112 91C112 87.5 115.5 85 121 85L147 85C152.5 85 156 87.5 156 91C156 94.5 152.5 97 147 97L121 97C115.5 97 112 94.5 112 91ZM195 94A6.5 5.5 0 1 0 208 94A6.5 5.5 0 1 0 195 94Z"/></svg>
          <span class="mode">Curiosidade do dia</span>
          <span class="date"></span>
          <span class="cat">carregando</span>
        </header>
        <div class="body">
          <h3 class="title">Buscando a história de hoje</h3>
          <p class="text">Uma curiosidade de Mato Grosso do Sul por dia, no horário de Campo Grande.</p>
          <p class="src"></p>
        </div>
        <footer class="foot">
          <a class="route" href="${apiBase}" target="_blank" rel="noopener noreferrer" aria-label="Abrir o site da cAPIvaraMS"><b>GET</b> /api/v1/today</a>
          <button type="button" class="btn">Sortear outra</button>
        </footer>
      </article>`;

    const $ = (s) => root.querySelector(s);
    const body = $('.body');
    const label = (slug) => ({ historia: 'história' }[slug] || slug);

    function render(payload, mode, route) {
      const c = payload.data;
      body.classList.add('swapping');
      setTimeout(() => {
        $('.mode').textContent = mode;
        $('.date').textContent = payload.meta?.date ? payload.meta.date.split('-').reverse().join('/') : `#${c.id}`;
        $('.cat').textContent = label(c.categoria);
        $('.title').textContent = c.titulo;
        $('.text').textContent = c.curiosidade;
        const src = $('.src');
        src.textContent = 'Fonte: ';
        if (c.fonte_url) {
          src.appendChild(Object.assign(document.createElement('a'), { href: c.fonte_url, target: '_blank', rel: 'noopener noreferrer', textContent: c.fonte }));
        } else src.append(c.fonte || 'Tradição popular de MS');
        $('.route').innerHTML = `<b>GET</b> ${route}`;
        requestAnimationFrame(() => body.classList.remove('swapping'));
      }, 140);
    }

    function load(route, mode) {
      fetch(apiBase + route)
        .then((r) => r.json())
        .then((p) => { if (!p.success) throw new Error(); render(p, mode, route); })
        .catch(() => {
          $('.title').textContent = 'Não deu para carregar agora';
          $('.text').textContent = 'Toque em “Sortear outra” para tentar de novo.';
        });
    }

    $('.btn').addEventListener('click', () => load('/api/v1/random', 'Sorteada agora'));
    load('/api/v1/today', 'Curiosidade do dia');
  }

  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
