import { FaWhatsapp } from 'react-icons/fa6';
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '../../config/site';
import styles from './FloatingWhatsApp.module.css';

/** Botão flutuante fixo "Fale Conosco" → WhatsApp oficial da NFC Bussines. */
export function FloatingWhatsApp() {
  return (
    <a
      className={styles.float}
      href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale Conosco pelo WhatsApp da NFC Bussines"
    >
      <span className={styles.iconWrap} aria-hidden="true">
        <FaWhatsapp size={24} />
      </span>
      <span className={styles.label}>Fale Conosco</span>
    </a>
  );
}
