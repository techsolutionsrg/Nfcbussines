(() => {
  'use strict';

  const STORAGE_KEY = 'nfc_bussines_catalog_v1';
  const ADMIN_AUTH_KEY = 'nfc_bussines_admin_auth_v1';
  const ADMIN_USER = 'admin';
  const ADMIN_PASS = 'nfc123';
  const DEFAULT_WHATSAPP = '555195913358'; // Troque para o WhatsApp da NFC Bussines (DDI+DDD+Número)
  const GITHUB_OWNER = 'techsolutionsrg';
  const GITHUB_REPO = 'Nfcbussines';
  const GITHUB_FILE_PATH = 'products.json';
  const GITHUB_BRANCH = 'main';

  const FALLBACK_PRODUCTS = [
    {
      id: 'cartao-nfc-black-matte',
      name: 'Cartão NFC Black Matte Premium',
      category: 'Cartões',
      uxTag: 'Google Maps + Pix + WhatsApp',
      uxSummary: 'Toque rápido sem app. Ideal para balcões, profissionais e vendas diretas.',
      material: 'PVC Premium Fosco com acabamento Soft-Touch',
      size: '85,6 mm x 54 mm x 0,8 mm (padrão cartão)',
      specs: 'Chip NTAG215 • 13,56 MHz • Compatível Android e iPhone',
      details: 'Personalização com QR Code de contingência e atualização de destino sempre que precisar.',
      whatsappMessage: 'Olá! Tenho interesse no Cartão NFC que vi na galeria de produtos.',
      images: [
        'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80'
      ]
    }
  ];

  let products = [];
  let activeCategory = 'Todos';
  let currentModalProduct = null;
  let uploadedFileImages = [];
  
    function isLightBackground(colorStr) {
    if (!colorStr || colorStr === 'transparent' || colorStr === 'rgba(0, 0, 0, 0)') {
      return false;
    }
    const match = colorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (!match) return false;
    const r = Number(match[1]);
    const g = Number(match[2]);
    const b = Number(match[3]);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.62;
  }

  function syncPageTheme() {
    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    if (!htmlEl || !bodyEl) return;

    const attrTheme = (htmlEl.getAttribute('data-theme') || bodyEl.getAttribute('data-theme') || '').toLowerCase();
    const classListStr = `${htmlEl.className} ${bodyEl.className}`.toLowerCase();

    let isLight = false;
    if (attrTheme === 'light' || attrTheme === 'white') {
      isLight = true;
    } else if (attrTheme === 'dark') {
      isLight = false;
    } else if (/\b(light|light-theme|light-mode|white-mode|theme-light)\b/.test(classListStr)) {
      isLight = true;
    } else if (/\b(dark|dark-theme|dark-mode|theme-dark)\b/.test(classListStr)) {
      isLight = false;
    } else {
      const bodyBg = getComputedStyle(bodyEl).backgroundColor;
      const htmlBg = getComputedStyle(htmlEl).backgroundColor;
      isLight = isLightBackground(bodyBg) || isLightBackground(htmlBg);
    }

    bodyEl.classList.toggle('nfc-theme-light', isLight);
  }

  function isAdminAuthenticated() {
    try {
      return sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  }

  function setAdminAuthenticated(authenticated) {
    try {
      if (authenticated) {
        sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
      } else {
        sessionStorage.removeItem(ADMIN_AUTH_KEY);
      }
    } catch {
      // Ignora bloqueio de storage
    }
    syncAdminVisibility();
  }

  function syncAdminVisibility() {
    const panel = document.getElementById('nfcAdminPanel');
    const loginBtn = document.getElementById('nfcOpenAdminLoginBtn');
    const loggedIn = isAdminAuthenticated();

    if (panel) {
      panel.style.display = loggedIn ? 'block' : 'none';
    }
    if (loginBtn) {
      loginBtn.textContent = loggedIn ? 'Admin Logado' : 'Acesso Admin';
    }
  }

  function openAdminLoginModal() {
    if (isAdminAuthenticated()) {
      syncAdminVisibility();
      document.getElementById('nfcAdminPanel')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const modal = document.getElementById('nfcAdminLoginModal');
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('nfcAdminUser')?.focus();
  }

  function closeAdminLoginModal() {
    const modal = document.getElementById('nfcAdminLoginModal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (!currentModalProduct) {
      document.body.style.overflow = '';
    }
    document.getElementById('nfcAdminLoginForm')?.reset();
  }

  function slugify(text) {
    return String(text || 'produto')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') + '-' + Math.random().toString(36).slice(2, 6);
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function saveToLocalStorage(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (err) {
      console.warn('Não foi possível salvar no localStorage:', err);
    }
  }

  function loadFromLocalStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
    } catch {
      return null;
    }
  }

  async function loadProducts() {
    syncAdminVisibility();

    const localData = loadFromLocalStorage();
    if (localData) {
      products = localData;
      renderFilters();
      renderGrid();
      renderAdminList();
      return;
    }

    try {
      const response = await fetch('./products.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('Falha ao carregar products.json');
      const jsonData = await response.json();
      products = Array.isArray(jsonData) && jsonData.length > 0 ? jsonData : FALLBACK_PRODUCTS;
    } catch {
      products = FALLBACK_PRODUCTS;
    }

    saveToLocalStorage(products);
    renderFilters();
    renderGrid();
    renderAdminList();
  }

  function getCategories() {
    const set = new Set(['Todos']);
    products.forEach((item) => {
      if (item.category && item.category.trim()) {
        set.add(item.category.trim());
      }
    });
    return Array.from(set);
  }

  function renderFilters() {
    const filtersContainer = document.getElementById('nfcShopFilters');
    if (!filtersContainer) return;

    const categories = getCategories();
    filtersContainer.innerHTML = categories
      .map((cat) => {
        const isActive = cat === activeCategory ? 'is-active' : '';
        return `<button type="button" class="nfc-shop-filter-btn ${isActive}" data-nfc-filter="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`;
      })
      .join('');
  }

  function renderGrid() {
    const gridEl = document.getElementById('nfcShopGrid');
    if (!gridEl) return;

    const filtered =
      activeCategory === 'Todos'
        ? products
        : products.filter((p) => (p.category || '').toLowerCase() === activeCategory.toLowerCase());

    if (filtered.length === 0) {
      gridEl.innerHTML = '<p class="nfc-shop-ux-summary">Nenhum produto encontrado nesta categoria.</p>';
      return;
    }

    gridEl.innerHTML = filtered
      .map((item) => {
        const mainImg = (Array.isArray(item.images) && item.images[0]) || '';
        const photoCount = Array.isArray(item.images) ? item.images.length : 1;

        return `
          <article class="nfc-shop-card" data-product-id="${escapeHtml(item.id)}">
            <div class="nfc-shop-media">
              <img
                src="${escapeHtml(mainImg)}"
                alt="${escapeHtml(item.name)}"
                loading="lazy"
                decoding="async"
              />
              <span class="nfc-shop-chip">${escapeHtml(item.category || 'NFC')} • ${photoCount} foto(s)</span>
            </div>
            <div class="nfc-shop-body">
              <h3 class="nfc-shop-title">${escapeHtml(item.name)}</h3>
              <div class="nfc-shop-ux-meta">
                ${item.uxTag ? `<span class="nfc-shop-ux-pill">${escapeHtml(item.uxTag)}</span>` : ''}
                ${item.material ? `<span class="nfc-shop-ux-pill">${escapeHtml(item.material.split('+')[0].trim())}</span>` : ''}
              </div>
              <p class="nfc-shop-ux-summary">${escapeHtml(item.uxSummary || '')}</p>
            </div>
            <div class="nfc-shop-card-footer">
              <button
                type="button"
                class="nfc-shop-btn-primary"
                data-nfc-open-modal="${escapeHtml(item.id)}"
              >
                Ver mais informações
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function setModalMainImage(src, thumbEl) {
    const mainImg = document.getElementById('nfcModalMainImg');
    if (mainImg && src) {
      mainImg.src = src;
    }
    const thumbs = document.querySelectorAll('#nfcModalThumbs .nfc-modal-thumb');
    thumbs.forEach((t) => t.classList.remove('is-active'));
    if (thumbEl) thumbEl.classList.add('is-active');
  }

  function openProductModal(productId) {
    const product = products.find((p) => p.id === productId);
    const backdrop = document.getElementById('nfcProductModal');
    if (!product || !backdrop) return;

    currentModalProduct = product;
    const imgs = Array.isArray(product.images) && product.images.length > 0 ? product.images : [''];

    const mainImg = document.getElementById('nfcModalMainImg');
    const thumbsEl = document.getElementById('nfcModalThumbs');
    const titleEl = document.getElementById('nfcModalTitle');
    const categoryEl = document.getElementById('nfcModalCategory');
    const materialEl = document.getElementById('nfcModalMaterial');
    const sizeEl = document.getElementById('nfcModalSize');
    const specsEl = document.getElementById('nfcModalSpecs');
    const detailsEl = document.getElementById('nfcModalDetails');
    const waLinkEl = document.getElementById('nfcModalWhatsapp');

    if (mainImg) {
      mainImg.src = imgs[0];
      mainImg.alt = product.name;
    }

    if (thumbsEl) {
      thumbsEl.innerHTML = imgs
        .map(
          (url, idx) => `
            <img
              src="${escapeHtml(url)}"
              alt="${escapeHtml(product.name)} — foto ${idx + 1}"
              class="nfc-modal-thumb ${idx === 0 ? 'is-active' : ''}"
              data-nfc-thumb-src="${escapeHtml(url)}"
            />
          `
        )
        .join('');
    }

    if (titleEl) titleEl.textContent = product.name;
    if (categoryEl) categoryEl.textContent = product.category || 'Produto NFC';
    if (materialEl) materialEl.textContent = product.material || 'Não informado';
    if (sizeEl) sizeEl.textContent = product.size || 'Sob medida';
    if (specsEl) specsEl.textContent = product.specs || 'Chip NFC compatível com smartphones modernos';
    if (detailsEl) detailsEl.textContent = product.details || product.uxSummary || '';

    if (waLinkEl) {
      const msg = encodeURIComponent(
        product.whatsappMessage || `Olá! Gostaria de mais informações sobre: ${product.name}`
      );
      waLinkEl.href = `https://wa.me/${DEFAULT_WHATSAPP}?text=${msg}`;
    }

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (typeof window.nfcTrackEvent === 'function') {
      window.nfcTrackEvent('view_product_details', {
        event_category: 'catalog',
        event_label: product.name,
        product_id: product.id
      });
    }
  }

  function closeProductModal() {
    const backdrop = document.getElementById('nfcProductModal');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    currentModalProduct = null;
  }

  function parseImagesInput(rawValue) {
    if (!rawValue) return [];
    return rawValue
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function readFilesAsDataUrls(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (files.length === 0) return Promise.resolve([]);

    return Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
            reader.onerror = () => resolve('');
            reader.readAsDataURL(file);
          })
      )
    ).then((results) => results.filter(Boolean));
  }

  function renderUploadedPreviews() {
    const previewEl = document.getElementById('nfcAdminFilePreview');
    if (!previewEl) return;
    previewEl.innerHTML = uploadedFileImages
      .map(
        (src, i) => `
          <img
            src="${escapeHtml(src)}"
            alt="Prévia ${i + 1}"
            class="nfc-modal-thumb is-active"
          />
        `
      )
      .join('');
  }

  function renderAdminList() {
    const listEl = document.getElementById('nfcAdminProductList');
    if (!listEl) return;

    listEl.innerHTML = products
      .map(
        (p) => `
          <div class="nfc-spec-box" style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;">
            <div>
              <strong class="nfc-spec-value">${escapeHtml(p.name)}</strong>
              <span class="nfc-spec-label">${escapeHtml(p.category)} • ${(p.images || []).length} foto(s)</span>
            </div>
            <button type="button" class="nfc-shop-btn-secondary" data-nfc-delete-product="${escapeHtml(p.id)}">
              Remover
            </button>
          </div>
        `
      )
      .join('');
  }

  function handleAdminSubmit(form) {
    if (!isAdminAuthenticated()) {
      openAdminLoginModal();
      return;
    }

    const name = form.querySelector('[name="name"]')?.value.trim();
    const category = form.querySelector('[name="category"]')?.value.trim() || 'Cartões';
    const uxTag = form.querySelector('[name="uxTag"]')?.value.trim() || '';
    const uxSummary = form.querySelector('[name="uxSummary"]')?.value.trim() || '';
    const material = form.querySelector('[name="material"]')?.value.trim() || '';
    const size = form.querySelector('[name="size"]')?.value.trim() || '';
    const specs = form.querySelector('[name="specs"]')?.value.trim() || '';
    const details = form.querySelector('[name="details"]')?.value.trim() || '';
    const imagesRaw = form.querySelector('[name="images"]')?.value || '';
    const urlImages = parseImagesInput(imagesRaw);
    const images = [...uploadedFileImages, ...urlImages];

    if (!name || images.length === 0) {
      alert('Preencha o Nome do Produto e envie ao menos 1 imagem do dispositivo ou 1 link/URL.');
      return;
    }

    const newProduct = {
      id: slugify(name),
      name,
      category,
      uxTag,
      uxSummary,
      material,
      size,
      specs,
      details,
      whatsappMessage: `Olá! Tenho interesse no produto ${name}.`,
      images
    };

    products.unshift(newProduct);
    saveToLocalStorage(products);
    renderFilters();
    renderGrid();
    renderAdminList();

    uploadedFileImages = [];
    renderUploadedPreviews();
    form.reset();

    alert('Produto adicionado na grade! Use "Baixar products.json" ou "Publicar no GitHub" para publicar para todos os visitantes.');
  }

  function downloadProductsJson() {
    const blob = new Blob([JSON.stringify(products, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'products.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function publishToGitHub() {
    const tokenInput = document.getElementById('nfcGithubToken');
    const statusEl = document.getElementById('nfcAdminStatus');
    const token = tokenInput ? tokenInput.value.trim() : '';

    if (!token) {
      alert('Informe um GitHub Personal Access Token (com permissão Contents: Read & Write no repositório Nfcbussines) ou use "Baixar products.json".');
      return;
    }

    if (statusEl) statusEl.textContent = 'Publicando products.json no GitHub...';

    const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${GITHUB_FILE_PATH}`;
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json'
    };

    try {
      let sha = undefined;
      const getRes = await fetch(`${apiUrl}?ref=${GITHUB_BRANCH}`, { headers });
      if (getRes.ok) {
        const getData = await getRes.json();
        sha = getData.sha;
      }

      const jsonStr = JSON.stringify(products, null, 2);
      const base64Content = btoa(unescape(encodeURIComponent(jsonStr)));

      const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          message: 'chore(catalog): atualiza products.json via Painel Admin NFC Bussines',
          content: base64Content,
          branch: GITHUB_BRANCH,
          ...(sha ? { sha } : {})
        })
      });

      if (!putRes.ok) {
        const errBody = await putRes.text();
        throw new Error(errBody || `HTTP ${putRes.status}`);
      }

      if (statusEl) {
        statusEl.textContent = 'Publicado com sucesso no GitHub! O GitHub Pages atualizará o site em instantes.';
      }
    } catch (err) {
      console.error(err);
      if (statusEl) {
        statusEl.textContent = 'Falha ao publicar via API. Você pode baixar o products.json e enviar manualmente no repositório.';
      }
      alert('Não foi possível publicar direto pela API. Verifique o token ou baixe o products.json.');
    }
  }

  document.addEventListener('change', async (event) => {
    const fileInput = event.target.closest('#nfcProdFiles');
    if (fileInput) {
      uploadedFileImages = await readFilesAsDataUrls(fileInput.files);
      renderUploadedPreviews();
    }
  });

  // Event Delegation Global
  document.addEventListener('click', (event) => {
    if (event.target.closest('#nfcOpenAdminLoginBtn')) {
      openAdminLoginModal();
      return;
    }

    if (event.target.closest('[data-nfc-close-admin-login]') || event.target.id === 'nfcAdminLoginModal') {
      closeAdminLoginModal();
      return;
    }

    if (event.target.closest('#nfcAdminLogoutBtn')) {
      setAdminAuthenticated(false);
      return;
    }

    const filterBtn = event.target.closest('[data-nfc-filter]');
    if (filterBtn) {
      activeCategory = filterBtn.getAttribute('data-nfc-filter') || 'Todos';
      renderFilters();
      renderGrid();
      return;
    }

    const openModalBtn = event.target.closest('[data-nfc-open-modal]');
    if (openModalBtn) {
      const id = openModalBtn.getAttribute('data-nfc-open-modal');
      openProductModal(id);
      return;
    }

    const thumbEl = event.target.closest('[data-nfc-thumb-src]');
    if (thumbEl) {
      setModalMainImage(thumbEl.getAttribute('data-nfc-thumb-src'), thumbEl);
      return;
    }

    if (event.target.closest('[data-nfc-close-modal]') || event.target.id === 'nfcProductModal') {
      closeProductModal();
      return;
    }

    const deleteBtn = event.target.closest('[data-nfc-delete-product]');
    if (deleteBtn) {
      if (!isAdminAuthenticated()) {
        openAdminLoginModal();
        return;
      }
      const id = deleteBtn.getAttribute('data-nfc-delete-product');
      products = products.filter((p) => p.id !== id);
      saveToLocalStorage(products);
      renderFilters();
      renderGrid();
      renderAdminList();
      return;
    }

    if (event.target.closest('#nfcDownloadJsonBtn')) {
      downloadProductsJson();
      return;
    }

    if (event.target.closest('#nfcPublishGithubBtn')) {
      publishToGitHub();
      return;
    }

    if (event.target.closest('#nfcResetCatalogBtn')) {
      localStorage.removeItem(STORAGE_KEY);
      loadProducts();
    }
  });

  document.addEventListener('submit', (event) => {
    const loginForm = event.target.closest('#nfcAdminLoginForm');
    if (loginForm) {
      event.preventDefault();
      const user = loginForm.querySelector('[name="username"]')?.value.trim();
      const pass = loginForm.querySelector('[name="password"]')?.value || '';
      if (user === ADMIN_USER && pass === ADMIN_PASS) {
        setAdminAuthenticated(true);
        closeAdminLoginModal();
        document.getElementById('nfcAdminPanel')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        alert('Usuário ou senha inválidos.');
      }
      return;
    }

    const adminForm = event.target.closest('#nfcAdminForm');
    if (adminForm) {
      event.preventDefault();
      handleAdminSubmit(adminForm);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (currentModalProduct) closeProductModal();
      closeAdminLoginModal();
    }
  });
  
    if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadProducts);
  } else {
    loadProducts();
    
    syncPageTheme();
  const themeObserver = new MutationObserver(syncPageTheme);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });
  themeObserver.observe(document.body, { attributes: true, attributeFilter: ['class', 'data-theme'] });

  }
})();
