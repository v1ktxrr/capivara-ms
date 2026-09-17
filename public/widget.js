(function () {
  const currentScript = document.currentScript || Array.from(document.querySelectorAll('script')).pop();
  const apiBase = currentScript ? new URL(currentScript.src).origin : window.location.origin;

  const containerSelector = currentScript?.getAttribute('data-container');
  const theme = currentScript?.getAttribute('data-theme') || 'dark';

  function initWidget() {
    let container = containerSelector ? document.querySelector(containerSelector) : null;
    
    if (!container) {
      container = document.createElement('div');
      container.id = 'curiosidade-ms-widget';
      if (currentScript && currentScript.parentNode) {
        currentScript.parentNode.insertBefore(container, currentScript.nextSibling);
      } else {
        document.body.appendChild(container);
      }
    }

    const shadow = container.attachShadow ? container.attachShadow({ mode: 'open' }) : container;

    const styles = `
      :host { display: block; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
      .card {
        background: ${theme === 'light' ? '#ffffff' : '#141e17'};
        color: ${theme === 'light' ? '#1c281e' : '#e6f4ea'};
        border: 1px solid ${theme === 'light' ? '#d0e3d4' : 'rgba(74, 155, 96, 0.25)'};
        border-radius: 16px;
        padding: 20px 24px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        max-width: 500px;
        box-sizing: border-box;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
      }
      .card::before {
        content: "";
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 4px;
        background: linear-gradient(90deg, #2e7d32, #66bb6a, #fbc02d);
      }
      .badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        color: #66bb6a;
        background: rgba(102, 187, 106, 0.12);
        padding: 4px 10px;
        border-radius: 20px;
        margin-bottom: 12px;
      }
      .title {
        font-size: 18px;
        font-weight: 700;
        margin: 0 0 10px 0;
        line-height: 1.3;
        color: ${theme === 'light' ? '#0f2918' : '#ffffff'};
      }
      .text {
        font-size: 14px;
        line-height: 1.6;
        margin: 0 0 16px 0;
        opacity: 0.9;
      }
      .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 12px;
        opacity: 0.75;
        border-top: 1px solid ${theme === 'light' ? '#e2eee4' : 'rgba(255,255,255,0.08)'};
        padding-top: 12px;
      }
      .source { font-style: italic; max-width: 65%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .actions { display: flex; gap: 8px; }
      .btn {
        background: none;
        border: 1px solid ${theme === 'light' ? '#94c698' : '#388e3c'};
        color: #66bb6a;
        border-radius: 8px;
        padding: 4px 10px;
        font-size: 12px;
        cursor: pointer;
        transition: background 0.2s, color 0.2s;
      }
      .btn:hover {
        background: #2e7d32;
        color: #fff;
      }
    `;

    shadow.innerHTML = `
      <style>${styles}</style>
      <div class="card">
        <div class="badge">🌿 Curiosidade de MS do Dia</div>
        <h3 class="title">Carregando...</h3>
        <p class="text">Obtendo a curiosidade do dia em Mato Grosso do Sul...</p>
        <div class="footer">
          <span class="source">API Curiosidades MS</span>
          <div class="actions">
            <button class="btn" id="btn-random">🎲 Aleatória</button>
          </div>
        </div>
      </div>
    `;

    const titleEl = shadow.querySelector('.title');
    const textEl = shadow.querySelector('.text');
    const sourceEl = shadow.querySelector('.source');
    const randomBtn = shadow.querySelector('#btn-random');

    function renderCuriosity(item) {
      if (!item) return;
      titleEl.textContent = item.titulo;
      textEl.textContent = item.curiosidade;
      sourceEl.textContent = item.fonte ? `Fonte: ${item.fonte}` : 'Fonte: Tradição Popular MS';
    }

    // Load Today's curiosity
    fetch(`${apiBase}/api/v1/today`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          renderCuriosity(data.data);
        }
      })
      .catch(() => {
        textEl.textContent = 'Não foi possível carregar a curiosidade no momento.';
      });

    // Random button action
    randomBtn.addEventListener('click', () => {
      fetch(`${apiBase}/api/v1/random`)
        .then(res => res.json())
        .then(data => {
          if (data.success && data.data) {
            renderCuriosity(data.data);
          }
        });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWidget);
  } else {
    initWidget();
  }
})();
