import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  DESIGN_CREDIT,
  SOCIAL_LINKS,
  WHATSAPP_DISPLAY,
} from '../../config/site';
import { PartnerBrandIcon } from '../ui/BrandIcon';
import { Logo } from '../ui/Logo';
import styles from './Footer.module.css';

const SITEMAP_LINKS = [
  { label: 'Início', to: '/' },
  { label: 'Produtos', to: '/produtos' },
  { label: 'Para empresas', to: '/para-empresas' },
  { label: 'Login', to: '/login' },
  { label: 'Combos promocionais', to: '/#combos' },
  { label: 'Perguntas frequentes', to: '/#faq' },
] as const;

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brandCol}>
          <Logo />
          <p className={styles.brandText}>
            Placas e cartões com Tecnologia NFC para aproximar clientes, vender mais e
            simplificar o dia a dia do seu negócio.
          </p>
        </div>

        <nav aria-label="Mapa do site">
          <h2 className={styles.columnTitle}>Mapa do site</h2>
          <ul className={styles.linkList}>
            {SITEMAP_LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={styles.columnTitle}>Contato</h2>
          <a
            className={styles.contactCard}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Falar no WhatsApp ${WHATSAPP_DISPLAY}`}
          >
            <FaWhatsapp aria-hidden="true" size={20} />
            {WHATSAPP_DISPLAY}
          </a>
          <p className={styles.contactHint}>
            Atendimento e fechamento de pedidos exclusivamente pelo WhatsApp.
          </p>
        </div>

        <div>
          <h2 className={styles.columnTitle}>Redes sociais</h2>
          <ul className={styles.linkList}>
            <li>
              <a
                className={styles.link}
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <PartnerBrandIcon brand="instagram" size={17} />
                Instagram
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                className={styles.link}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <PartnerBrandIcon brand="whatsapp" size={17} />
                WhatsApp
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <span>© {year} NFC Bussines. Todos os direitos reservados.</span>
        <span className={styles.credit}>{DESIGN_CREDIT}</span>
      </div>
    </footer>
  );
}
