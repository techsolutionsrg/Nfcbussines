import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '../../config/site';
import { useCart } from '../../context/CartContext';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { Logo } from '../ui/Logo';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { to: '/', label: 'Início', index: '01', end: true },
  { to: '/produtos', label: 'Produtos', index: '02', end: false },
  { to: '/para-empresas', label: 'Para empresas', index: '03', end: false },
  { to: '/login', label: 'Login', index: '04', end: false },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { totalItems, openCart, isOpen: cartOpen } = useCart();
  const drawerRef = useRef<HTMLDivElement | null>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useLockBodyScroll(menuOpen);
  useFocusTrap(drawerRef, menuOpen, closeMenu);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleOpenCart = () => {
    setMenuOpen(false);
    openCart();
  };

  const itemWord = totalItems === 1 ? 'item' : 'itens';

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.inner}`}>
          <Logo compact className={styles.logo} />

          <nav className={styles.desktopNav} aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`.trim()
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cartButton}
              onClick={openCart}
              aria-label={`Abrir sacola: ${totalItems} ${itemWord}`}
              aria-haspopup="dialog"
              aria-expanded={cartOpen}
            >
              <ShoppingBag aria-hidden="true" />
              <span className={styles.cartLabel}>Sacola</span>
              {totalItems > 0 ? (
                <span className={styles.cartCount} aria-hidden="true">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              className={styles.menuButton}
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className={styles.menuLayer}>
          <button
            type="button"
            className={styles.menuBackdrop}
            aria-label="Fechar menu"
            tabIndex={-1}
            onClick={closeMenu}
          />
          <div
            id="mobile-menu"
            ref={drawerRef}
            className={styles.drawer}
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            tabIndex={-1}
          >
            <div className={styles.drawerTop}>
              <Logo compact />
              <button
                type="button"
                className={styles.drawerClose}
                onClick={closeMenu}
                aria-label="Fechar menu"
              >
                <X aria-hidden="true" />
              </button>
            </div>

            <nav className={styles.drawerNav} aria-label="Navegação mobile">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `${styles.drawerLink} ${isActive ? styles.drawerLinkActive : ''}`.trim()
                  }
                >
                  <span className={styles.drawerIndex} aria-hidden="true">
                    {item.index}
                  </span>
                  {item.label}
                  <ArrowUpRight className={styles.drawerLinkArrow} aria-hidden="true" />
                </NavLink>
              ))}
            </nav>

            <div className={styles.drawerFooter}>
              <button type="button" className="btn btn--secondary btn--block" onClick={handleOpenCart}>
                <ShoppingBag aria-hidden="true" />
                Ver sacola
                {totalItems > 0 ? ` (${totalItems})` : ''}
              </button>
              <a
                className="btn btn--whatsapp btn--block"
                href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" />
                Falar no WhatsApp
              </a>
              <p className={styles.drawerNote}>
                Atendimento e fechamento de pedidos pelo WhatsApp.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
