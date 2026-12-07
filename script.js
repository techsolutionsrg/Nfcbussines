/**
 * Lógica Comportamental Desacoplada & Event Delegation
 * Projeto: Cartões NFC & QR Code
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. DADOS DA TABELA PROGRESSIVA DE COMBOS
  const COMBO_TIERS = [
    { qty: 10, unitPrice: 24.00, total: 240.00 },
    { qty: 15, unitPrice: 22.88, total: 343.20 },
    { qty: 20, unitPrice: 21.75, total: 435.00 },
    { qty: 25, unitPrice: 20.63, total: 515.75 },
    { qty: 30, unitPrice: 19.50, total: 585.00 },
    { qty: 35, unitPrice: 18.38, total: 643.30 },
    { qty: 40, unitPrice: 17.25, total: 690.00 },
    { qty: 45, unitPrice: 16.13, total: 725.85 },
    { qty: 50, unitPrice: 15.00, total: 750.00 }
  ];

  // 2. DADOS DOS MODELOS DE CARTÃO (HERO PREVIEW)
  const CARD_PREVIEWS = {
    google: {
      headline: 'AGRADECERÍAMOS SUA AVALIAÇÃO NO GOOGLE!',
      icon: 'G',
      iconColor: '#1a73e8',
      cta: 'Aproxime avaliar sua experiência'
    },
    whatsapp: {
      headline: 'FALE CONOSCO NO WHATSAPP!',
      icon: 'W',
      iconColor: '#25d366',
      cta: 'Aproxime seu celular ou escaneie'
    },
    instagram: {
      headline: 'SIGA-NOS NO INSTAGRAM!',
      icon: 'IG',
      iconColor: '#e1306c',
      cta: 'Aproxime ou escaneie o QR Code'
    },
    pix: {
      headline: 'PAGUE COM PIX!',
      icon: 'PIX',
      iconColor: '#00bda5',
      cta: 'Aproxime ou escaneie para pagar'
    }
  };

  // Estado da Aplicação
  const state = {
    tierIndex: 0,
    selectedModel: 'Kit Misto (Google + Insta + Whats + Pix)',
    whatsappStoreNumber: '5551999999999' // Substitua pelo seu número real com DDI + DDD
  };

  // Formatador BRL
  const formatBRL = (value) =>
    value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  // Elementos do DOM
  const rangeInput = document.getElementById('combo-range');
  const tableBody = document.getElementById('pricing-table-body');
  const checkoutModal = document.getElementById('checkout-modal');
  const orderForm = document.getElementById('order-form');

  // Renderiza a tabela e atualiza o card de resumo
  function updateSimulatorUI() {
    const current = COMBO_TIERS[state.tierIndex];
    const discountPct = Math.round(((24 - current.unitPrice) / 24) * 100);

    document.getElementById('selected-qty-label').textContent = `${current.qty} unidades`;
    document.getElementById('summary-combo-name').textContent = `Combo ${current.qty}`;
    document.getElementById('summary-model-name').textContent = state.selectedModel;
    document.getElementById('summary-unit-price').textContent = formatBRL(current.unitPrice);
    document.getElementById('summary-total-price').textContent = formatBRL(current.total);

    const badge = document.getElementById('discount-badge');
    badge.textContent = discountPct > 0
      ? `Economia de ${discountPct}% por unidade`
      : 'Pacote Inicial';

    // Atualiza linhas da tabela
    tableBody.innerHTML = COMBO_TIERS.map((tier, idx) => `
      <tr class="${idx === state.tierIndex ? 'active-row' : ''}" data-action="select-tier" data-index="${idx}" style="cursor:pointer;">
        <td>Combo ${tier.qty} un.</td>
        <td>${formatBRL(tier.unitPrice)}</td>
        <td>${formatBRL(tier.total)}</td>
      </tr>
    `).join('');
  }

  // Atualiza a visualização do cartão 3D no Hero
  function updateHeroCard(type) {
    const data = CARD_PREVIEWS[type];
    if (!data) return;

    const cardEl = document.getElementById('hero-card-preview');
    const iconEl = document.getElementById('preview-icon');

    cardEl.setAttribute('data-active-type', type);
    document.getElementById('preview-headline').textContent = data.headline;
    document.getElementById('preview-cta').textContent = data.cta;
    iconEl.textContent = data.icon;
    iconEl.style.color = data.iconColor;

    document.querySelectorAll('.switch-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.type === type);
    });
  }

  // Sincroniza chips de modelo no simulador
  function setOrderModel(modelName) {
    state.selectedModel = modelName;
    document.querySelectorAll('.model-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.value === modelName);
    });
    updateSimulatorUI();
  }

  // Escuta alteração no slider de quantidade
  if (rangeInput) {
    rangeInput.addEventListener('input', (e) => {
      state.tierIndex = Number(e.target.value);
      updateSimulatorUI();
    });
  }

  // ========================================================================
  // EVENT DELEGATION GLOBAL
  // ========================================================================
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;

    const action = target.dataset.action;

    switch (action) {
      case 'toggle-theme': {
        const html = document.documentElement;
        const nextTheme = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', nextTheme);
        break;
      }

      case 'preview-card': {
        updateHeroCard(target.dataset.type);
        break;
      }

      case 'select-model': {
        const model = target.dataset.model;
        setOrderModel(model);
        document.getElementById('simulador').scrollIntoView({ behavior: 'smooth' });
        break;
      }

      case 'choose-order-model': {
        setOrderModel(target.dataset.value);
        break;
      }

      case 'select-tier': {
        state.tierIndex = Number(target.dataset.index);
        rangeInput.value = state.tierIndex;
        updateSimulatorUI();
        break;
      }

      case 'open-checkout': {
        const current = COMBO_TIERS[state.tierIndex];
        document.getElementById('modal-order-summary').textContent =
          `Combo ${current.qty} un. • ${state.selectedModel} • Total: ${formatBRL(current.total)}`;
        checkoutModal.hidden = false;
        document.getElementById('client-name').focus();
        break;
      }

      case 'close-checkout': {
        checkoutModal.hidden = true;
        break;
      }
    }
  });

  // Fechar modal ao clicar fora da caixa ou pressionar ESC
  checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) checkoutModal.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !checkoutModal.hidden) {
      checkoutModal.hidden = true;
    }
  });

  // Envio do Pedido para o WhatsApp
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const current = COMBO_TIERS[state.tierIndex];
    const name = document.getElementById('client-name').value.trim();
    const phone = document.getElementById('client-whatsapp').value.trim();
    const links = document.getElementById('client-link').value.trim() || 'A definir no atendimento';

    const message = [
      `Olá! Gostaria de fazer um pedido de *Cartões NFC + QR Code*:`,
      ``,
      `*Empresa:* ${name}`,
      `*Contato:* ${phone}`,
      `*Pacote:* Combo ${current.qty} unidades (${formatBRL(current.unitPrice)}/un)`,
      `*Modelo:* ${state.selectedModel}`,
      `*Total:* ${formatBRL(current.total)}`,
      `*Links/Chave para gravação:* ${links}`
    ].join('\n');

    const waUrl = `https://wa.me/${state.whatsappStoreNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    checkoutModal.hidden = true;
  });

  // ========================================================================
  // INTERSECTION OBSERVER (SCROLL REVEAL)
  // ========================================================================
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // Inicializa UI
  updateSimulatorUI();
});
