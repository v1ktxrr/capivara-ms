(function () {
  const currentScript =
    document.currentScript ||
    Array.from(document.querySelectorAll('script[src*="widget.js"]')).pop() ||
    Array.from(document.querySelectorAll('script')).pop();

  const apiBase = currentScript && currentScript.src
    ? new URL(currentScript.src).origin
    : window.location.origin;

  const containerSelector = currentScript?.getAttribute('data-container');
  const theme = currentScript?.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

  function initWidget() {
    let container = containerSelector ? document.querySelector(containerSelector) : null;

    if (!container) {
      container = document.createElement('div');
      container.id = 'capivara-ms-widget';
      if (currentScript && currentScript.parentNode) {
        currentScript.parentNode.insertBefore(container, currentScript.nextSibling);
      } else {
        document.body.appendChild(container);
      }
    }

    const shadow = container.shadowRoot || (container.attachShadow ? container.attachShadow({ mode: 'open' }) : container);

    const isLight = theme === 'light';
    const palette = isLight
      ? {
          bg: '#ffffff',
          barBg: '#f6f4ee',
          border: 'rgba(16, 27, 20, 0.12)',
          borderStrong: 'rgba(16, 27, 20, 0.24)',
          ink: '#101b14',
          inkMuted: '#46584c',
          inkSubtle: '#64756a',
          accent: '#1c5331',
          accentSoft: 'rgba(28, 83, 49, 0.09)',
          ochre: '#a86f14',
          ochreSoft: 'rgba(168, 111, 20, 0.11)',
          btnHover: '#eeeae0',
          shadow: '0 1px 2px rgba(16, 27, 20, 0.04), 0 12px 28px -8px rgba(16, 27, 20, 0.09)'
        }
      : {
          bg: '#111914',
          barBg: '#17221b',
          border: 'rgba(237, 234, 224, 0.12)',
          borderStrong: 'rgba(237, 234, 224, 0.25)',
          ink: '#f1eee4',
          inkMuted: '#b7c6bc',
          inkSubtle: '#829589',
          accent: '#8cc99e',
          accentSoft: 'rgba(140, 201, 158, 0.12)',
          ochre: '#e7c27d',
          ochreSoft: 'rgba(231, 194, 125, 0.12)',
          btnHover: 'rgba(237, 234, 224, 0.09)',
          shadow: '0 1px 2px rgba(0, 0, 0, 0.2), 0 14px 32px -10px rgba(0, 0, 0, 0.45)'
        };

    const styles = `
      :host {
        display: block;
        font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      * { box-sizing: border-box; }
      .card {
        background: ${palette.bg};
        color: ${palette.ink};
        border: 1px solid ${palette.border};
        border-radius: 14px;
        box-shadow: ${palette.shadow};
        max-width: 480px;
        width: 100%;
        overflow: hidden;
      }
      .bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 11px 18px;
        background: ${palette.barBg};
        border-bottom: 1px solid ${palette.border};
        font-size: 12px;
      }
      .status {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        font-weight: 600;
        color: ${palette.ink};
      }
      .capy-mark {
        width: 17px;
        height: 17px;
        color: ${isLight ? '#1c5331' : '#f1eee4'};
        flex-shrink: 0;
      }
      .cat {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 11px;
        font-weight: 500;
        color: ${palette.ochre};
        background: ${palette.ochreSoft};
        padding: 2px 8px;
        border-radius: 999px;
      }
      .body {
        padding: 20px 18px 18px;
        transition: opacity 180ms cubic-bezier(0.23, 1, 0.32, 1), filter 180ms cubic-bezier(0.23, 1, 0.32, 1);
      }
      .body.swapping {
        opacity: 0.35;
        filter: blur(2px);
      }
      .title {
        font-family: Georgia, "Times New Roman", serif;
        font-size: 19px;
        font-weight: 600;
        line-height: 1.25;
        letter-spacing: -0.015em;
        margin: 0 0 10px 0;
        color: ${palette.ink};
      }
      .text {
        font-size: 14px;
        line-height: 1.65;
        margin: 0;
        color: ${palette.inkMuted};
      }
      .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 18px;
        border-top: 1px solid ${palette.border};
        font-size: 12px;
        color: ${palette.inkSubtle};
      }
      .source {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        min-width: 0;
      }
      .source a {
        color: ${palette.accent};
        text-decoration: underline;
        text-underline-offset: 2px;
      }
      .btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: transparent;
        border: 1px solid ${palette.border};
        color: ${palette.ink};
        border-radius: 7px;
        padding: 6px 11px;
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        flex-shrink: 0;
        transition:
          transform 160ms cubic-bezier(0.23, 1, 0.32, 1),
          background-color 180ms ease,
          border-color 180ms ease;
      }
      .btn:active {
        transform: scale(0.97);
      }
      @media (hover: hover) and (pointer: fine) {
        .btn:hover {
          background: ${palette.btnHover};
          border-color: ${palette.borderStrong};
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .body.swapping { filter: none; }
        .btn:active { transform: none; }
      }
    `;

    shadow.innerHTML = `
      <style>${styles}</style>
      <article class="card" aria-live="polite">
        <div class="bar">
          <span class="status">
            <svg class="capy-mark" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M64 56C63 39 74 30 86 33C95 36 99 45 97 54C132 54 172 57 199 65C219 71 230 86 230 110C230 120 229 128 225 135L184 135C178 135 174 139 174 143.5C174 148 178 152 184 152L218 152C208 162 193 166 168 166C165 182 166 198 171 212C173 218 169 222 162 222L44 222C35 222 30 217 29 207C26 168 32 112 64 56ZM108 90C108 85.5 112.5 82 119 82L149 82C155.5 82 160 85.5 160 90C160 94.5 155.5 98 149 98L119 98C112.5 98 108 94.5 108 90ZM195 93A8.5 7.5 0 1 0 212 93A8.5 7.5 0 1 0 195 93Z"/>
            </svg>
            <span class="mode">Curiosidade de MS</span>
          </span>
          <span class="cat">...</span>
        </div>
        <div class="body">
          <h3 class="title">Carregando curiosidade...</h3>
          <p class="text">Consultando a cAPIvara MS no horário de Campo Grande.</p>
        </div>
        <div class="footer">
          <span class="source">cAPIvara MS</span>
          <button type="button" class="btn" id="btn-random">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/>
              <path d="m18 2 4 4-4 4"/>
              <path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/>
              <path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/>
              <path d="m18 14 4 4-4 4"/>
            </svg>
            Outra
          </button>
        </div>
      </article>
    `;

    const bodyEl = shadow.querySelector('.body');
    const modeEl = shadow.querySelector('.mode');
    const catEl = shadow.querySelector('.cat');
    const titleEl = shadow.querySelector('.title');
    const textEl = shadow.querySelector('.text');
    const sourceEl = shadow.querySelector('.source');
    const randomBtn = shadow.querySelector('#btn-random');

    function renderCuriosity(item, label) {
      if (!item) return;
      bodyEl.classList.add('swapping');
      setTimeout(() => {
        modeEl.textContent = label;
        catEl.textContent = item.categoria || 'ms';
        titleEl.textContent = item.titulo;
        textEl.textContent = item.curiosidade;
        sourceEl.innerHTML = '';
        if (item.fonte_url) {
          const a = document.createElement('a');
          a.href = item.fonte_url;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.textContent = item.fonte || 'Fonte oficial';
          sourceEl.appendChild(document.createTextNode('Fonte: '));
          sourceEl.appendChild(a);
        } else {
          sourceEl.textContent = item.fonte ? `Fonte: ${item.fonte}` : 'Fonte: cAPIvara MS';
        }
        requestAnimationFrame(() => bodyEl.classList.remove('swapping'));
      }, 110);
    }

    fetch(`${apiBase}/api/v1/today`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) renderCuriosity(data.data, 'Curiosidade do dia');
      })
      .catch(() => {
        titleEl.textContent = 'Indisponível no momento';
        textEl.textContent = 'Não foi possível carregar a curiosidade de Mato Grosso do Sul.';
      });

    randomBtn.addEventListener('click', () => {
      fetch(`${apiBase}/api/v1/random`)
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.data) renderCuriosity(data.data, 'Curiosidade aleatória');
        })
        .catch(() => {});
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWidget);
  } else {
    initWidget();
  }
})();
