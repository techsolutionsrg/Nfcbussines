/**
 * Web Components Nativos — NFC BUSSINES
 */

class AppHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header style="
        position: sticky;
        top: 0;
        z-index: 900;
        background: var(--bg-secondary);
        border-bottom: 1px solid var(--border-color);
        backdrop-filter: blur(8px);
      ">
        <div class="container" style="
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 68px;
        ">
          <a href="#" style="
            font-weight: 800;
            font-size: 1.15rem;
            color: var(--text-primary);
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            letter-spacing: 0.02em;
          ">
            <span style="
              display: inline-grid;
              place-items: center;
              width: 32px;
              height: 32px;
              background: linear-gradient(135deg, #ff6a00, #e65100);
              color: #fff;
              border-radius: 8px;
              font-size: 0.85rem;
              box-shadow: 0 4px 12px rgba(255, 106, 0, 0.35);
            ">)))</span>
            NFC <span style="color: var(--brand-primary);">BUSSINES</span>
          </a>

          <nav aria-label="Navegação principal" style="display: flex; align-items: center; gap: 1.25rem;">
            <a href="#modelos" style="color: var(--text-secondary); text-decoration: none; font-size: 0.9rem; font-weight: 500;">Modelos</a>
            <a href="#simulador" style="color: var(--text-secondary); text-decoration: none; font-size: 0.9rem; font-weight: 500;">Combos</a>
            <a href="#como-funciona" style="color: var(--text-secondary); text-decoration: none; font-size: 0.9rem; font-weight: 500;">Como Funciona</a>
            <button type="button" data-action="toggle-theme" aria-label="Alternar tema" style="
              background: var(--bg-alt);
              border: 1px solid var(--border-color);
              color: var(--text-primary);
              padding: 0.4rem 0.65rem;
              border-radius: 8px;
              cursor: pointer;
              font-size: 0.85rem;
            ">🌓</button>
          </nav>
        </div>
      </header>
    `;
  }
}

class AppFooter extends HTMLElement {
  connectedCallback() {
    const year = new Date().getFullYear();
    this.innerHTML = `
      <footer style="
        background: var(--bg-secondary);
        border-top: 1px solid var(--border-color);
        padding: 2.5rem 0;
        margin-top: 2rem;
        color: var(--text-muted);
        font-size: 0.88rem;
      ">
        <div class="container" style="
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
        ">
          <div>
            <strong style="color: var(--text-primary);">NFC <span style="color: var(--brand-primary);">BUSSINES</span></strong> — Cartões Inteligentes NFC & QR Code.
          </div>
          <div>
            &copy; ${year} NFC BUSSINES. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('app-header', AppHeader);
customElements.define('app-footer', AppFooter);
