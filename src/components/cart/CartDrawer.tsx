import { MessageSquareText, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '../../config/site';
import { useCart } from '../../context/CartContext';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { formatBRL, formatPrice, pluralize } from '../../lib/format';
import { SmartImage } from '../ui/SmartImage';
import styles from './CartDrawer.module.css';

export function CartDrawer() {
  const {
    isOpen,
    closeCart,
    items,
    totalItems,
    totalLines,
    subtotal,
    hasQuoteItems,
    quoteItemsCount,
    orderNote,
    checkoutUrl,
    removeItem,
    updateQuantity,
    updateItemNote,
    setOrderNote,
    clearCart,
  } = useCart();

  const panelRef = useRef<HTMLDivElement | null>(null);
  const [confirmingClear, setConfirmingClear] = useState(false);

  useLockBodyScroll(isOpen);
  useFocusTrap(panelRef, isOpen, closeCart);

  useEffect(() => {
    if (!isOpen) setConfirmingClear(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const itemWord = pluralize(totalItems, 'item', 'itens');
  const lineWord = pluralize(totalLines, 'produto', 'produtos');

  return (
    <div className={styles.layer}>
      <button
        type="button"
        className={styles.backdrop}
        aria-label="Fechar sacola"
        tabIndex={-1}
        onClick={closeCart}
      />

      <aside
        ref={panelRef}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        tabIndex={-1}
      >
        <header className={styles.header}>
          <div className={styles.headerTitle}>
            <span className={styles.headerIcon} aria-hidden="true">
              <ShoppingBag size={20} />
            </span>
            <div>
              <h2 id="cart-title">Sua sacola</h2>
              <p aria-live="polite">
                {totalItems === 0
                  ? 'Nenhum item por aqui ainda'
                  : `${totalItems} ${itemWord} • ${totalLines} ${lineWord}`}
              </p>
            </div>
          </div>
          <button
            type="button"
            className={styles.closeButton}
            onClick={closeCart}
            aria-label="Fechar sacola"
          >
            <X aria-hidden="true" />
          </button>
        </header>

        <div className={styles.body}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyIcon} aria-hidden="true">
                <ShoppingBag size={34} />
              </span>
              <h3>Sua sacola está vazia</h3>
              <p>
                Escolha um kit oficial ou uma placa e monte seu pedido. O fechamento é
                simples e rápido pelo WhatsApp.
              </p>
              <div className={styles.emptyActions}>
                <Link to="/produtos" className="btn btn--primary btn--block" onClick={closeCart}>
                  Explorar produtos
                </Link>
                <a
                  className="btn btn--secondary btn--block"
                  href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Tirar dúvidas no WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className={styles.listHeader}>
                <span className={styles.listCount}>Itens selecionados</span>
                <div className={styles.clearArea}>
                  {confirmingClear ? (
                    <>
                      <span>Limpar tudo?</span>
                      <button
                        type="button"
                        className={`${styles.textButton} ${styles.textButtonDanger}`}
                        onClick={() => {
                          clearCart();
                          setConfirmingClear(false);
                        }}
                      >
                        Sim, limpar
                      </button>
                      <button
                        type="button"
                        className={styles.textButton}
                        onClick={() => setConfirmingClear(false)}
                      >
                        Cancelar
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className={styles.textButton}
                      onClick={() => setConfirmingClear(true)}
                    >
                      <Trash2 size={13} aria-hidden="true" />
                      Limpar sacola
                    </button>
                  )}
                </div>
              </div>

              <ul className={styles.items}>
                {items.map((item) => {
                  const variantEntries = Object.entries(item.variants);
                  const noteFieldId = `cart-note-${item.id.replace(/[^a-zA-Z0-9-_]/g, '_')}`;
                  return (
                    <li key={item.id} className={styles.item}>
                      <Link
                        to={`/produto/${item.slug}`}
                        className={styles.thumb}
                        onClick={closeCart}
                        aria-label={`Ver detalhes de ${item.name}`}
                      >
                        <SmartImage
                          imageKey={item.image}
                          alt={item.name}
                          width={78}
                          height={78}
                        />
                      </Link>

                      <div className={styles.itemInfo}>
                        <Link
                          to={`/produto/${item.slug}`}
                          className={styles.itemName}
                          onClick={closeCart}
                        >
                          {item.name}
                        </Link>

                        <div className={styles.itemMeta}>
                          <span className={styles.itemPrice}>
                            {formatPrice(item.unitPrice)} / un.
                          </span>
                          {item.unitPrice === null ? (
                            <span>Orçamento pelo WhatsApp</span>
                          ) : null}
                        </div>

                        {variantEntries.length > 0 ? (
                          <div className={styles.itemMeta}>
                            {variantEntries.map(([variantId, value]) => (
                              <span key={variantId} className={styles.variantChip}>
                                {variantId === 'cor-google' ? 'Google' : variantId}:{' '}
                                <strong>{value}</strong>
                              </span>
                            ))}
                          </div>
                        ) : null}

                        <div className={styles.itemControls}>
                          <div
                            className={styles.stepper}
                            role="group"
                            aria-label={`Quantidade de ${item.name}`}
                          >
                            <button
                              type="button"
                              className={styles.stepperButton}
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              aria-label={`Diminuir quantidade de ${item.name}`}
                            >
                              <Minus size={15} aria-hidden="true" />
                            </button>
                            <span className={styles.stepperValue} aria-live="polite">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              className={styles.stepperButton}
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              disabled={item.quantity >= 99}
                              aria-label={`Aumentar quantidade de ${item.name}`}
                            >
                              <Plus size={15} aria-hidden="true" />
                            </button>
                          </div>

                          {item.unitPrice !== null ? (
                            <span className={styles.itemSubtotal}>
                              {formatBRL(item.unitPrice * item.quantity)}
                            </span>
                          ) : null}

                          <button
                            type="button"
                            className={styles.removeButton}
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remover ${item.name} da sacola`}
                            title="Remover item"
                          >
                            <Trash2 size={17} aria-hidden="true" />
                          </button>
                        </div>

                        <details className={styles.noteDetails} open={Boolean(item.note)}>
                          <summary className={styles.noteSummary}>
                            <MessageSquareText size={14} aria-hidden="true" />
                            {item.note
                              ? 'Personalização / observação'
                              : 'Adicionar personalização ou observação'}
                          </summary>
                          <label className={styles.noteField} htmlFor={noteFieldId}>
                            <span className="sr-only">
                              Personalização ou observação para {item.name}
                            </span>
                            <textarea
                              id={noteFieldId}
                              value={item.note}
                              onChange={(event) => updateItemNote(item.id, event.target.value)}
                              maxLength={400}
                              placeholder="Ex.: nome do negócio, cores, dados do link..."
                            />
                          </label>
                        </details>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <label className={styles.orderNote} htmlFor="order-note">
                <span className={styles.orderNoteLabel}>Observações do pedido (opcional)</span>
                <textarea
                  id="order-note"
                  value={orderNote}
                  onChange={(event) => setOrderNote(event.target.value)}
                  maxLength={600}
                  placeholder="Ex.: prazo desejado, cidade de entrega, dúvidas sobre personalização..."
                />
              </label>
            </>
          )}
        </div>

        {items.length > 0 ? (
          <footer className={styles.footer}>
            <div className={styles.totals}>
              <span className={styles.totalsLabel}>Subtotal</span>
              <span className={styles.totalsValue}>{formatBRL(subtotal)}</span>
            </div>
            {hasQuoteItems ? (
              <p className={styles.quoteNotice}>
                {quoteItemsCount === 1
                  ? '1 item sob consulta será orçado pela nossa equipe.'
                  : `${quoteItemsCount} itens sob consulta serão orçados pela nossa equipe.`}{' '}
                O subtotal acima considera apenas os itens com preço fechado.
              </p>
            ) : null}

            <a
              className="btn btn--primary btn--lg btn--block"
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Finalizar pedido no WhatsApp
            </a>
            <p className={styles.checkoutHint}>
              Sem pagamento no site: a mensagem abre no WhatsApp com itens, quantidades,
              cores e observações. Pagamento e entrega são combinados com a equipe.
            </p>
          </footer>
        ) : null}
      </aside>
    </div>
  );
}
