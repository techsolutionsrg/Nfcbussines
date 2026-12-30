import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { CartDrawer } from './components/cart/CartDrawer';
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { EnterprisePage } from './pages/EnterprisePage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';

/**
 * Gerencia rolagem entre rotas e âncoras (#combos, #faq, #montar-kit).
 * Mudanças apenas de query string (filtros do catálogo) não rolam a página.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    let attempts = 0;
    let timer = 0;

    const tryScroll = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ block: 'start' });
        return;
      }
      if (attempts < 10) {
        attempts += 1;
        timer = window.setTimeout(tryScroll, 70);
      }
    };

    timer = window.setTimeout(tryScroll, 60);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <>
      <a className="skipLink" href="#conteudo">
        Pular para o conteúdo
      </a>

      <ScrollManager />
      <Header />

      <main id="conteudo" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/produtos" element={<ProductsPage />} />
          <Route path="/para-empresas" element={<EnterprisePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/produto/:slug" element={<ProductDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <CartDrawer />
      <FloatingWhatsApp />
    </>
  );
}
