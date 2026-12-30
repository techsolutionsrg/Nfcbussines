import { ArrowRight, Compass, Nfc } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import { Seo } from '../components/ui/Seo';
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE, SITE_NAME } from '../config/site';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  return (
    <section className={`container ${styles.page}`} aria-labelledby="notfound-title">
      <Seo
        title={`Página não encontrada (404) | ${SITE_NAME}`}
        description="A página que você procura não existe ou foi movida. Volte ao início ou explore o catálogo de placas e kits NFC da NFC Bussines."
        path="/404"
        noindex
      />
      <span className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        <p className={styles.code} aria-hidden="true">
          4<Nfc />4
        </p>
        <span className="eyebrow">Erro 404 • Sinal perdido</span>
        <h1 id="notfound-title" className={styles.title}>
          Essa página não foi encontrada. <span className="textAccent">Vamos reconectar?</span>
        </h1>
        <p className={styles.text}>
          O endereço que você tentou acessar não existe ou foi movido. Aproxime o celular de um
          dos atalhos abaixo para voltar ao mundo NFC da NFC Bussines.
        </p>

        <div className={styles.actions}>
          <Link to="/" className="btn btn--primary btn--lg">
            Voltar para o início
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link to="/produtos" className="btn btn--secondary btn--lg">
            <Compass size={18} aria-hidden="true" />
            Ver catálogo de produtos
          </Link>
          <a
            href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp btn--lg"
          >
            <FaWhatsapp size={19} aria-hidden="true" />
            Falar no WhatsApp
          </a>
        </div>

        <nav className={styles.links} aria-label="Atalhos úteis">
          <Link to="/para-empresas">Para empresas</Link>
          <Link to="/#combos">Combos promocionais</Link>
          <Link to="/#faq">Perguntas frequentes</Link>
          <Link to="/login">Minha conta</Link>
        </nav>
      </div>
    </section>
  );
}
