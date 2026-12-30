import { ArrowRight, CheckCircle2, Nfc, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '../../config/site';
import { useParallax } from '../../hooks/useParallax';
import { SmartImage } from '../ui/SmartImage';
import styles from './Hero.module.css';

const HERO_STATS = [
  { value: '+100 mil', label: 'clientes atendidos em todo o Brasil' },
  { value: '5 cm', label: 'de aproximação NFC, sem encostar' },
  { value: '0 apps', label: 'para baixar no Android ou iPhone' },
  { value: '36 kits', label: 'combinações oficiais para escolher' },
] as const;

export function Hero() {
  const visualRef = useParallax<HTMLDivElement>(22);

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.backdrop} aria-hidden="true">
        <span className={styles.orbOne} />
        <span className={styles.orbTwo} />
        <span className={styles.gridLines} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <p className={styles.badge}>
            <span className={styles.pulse} aria-hidden="true" />
            Tecnologia NFC • +100.000 clientes no Brasil
          </p>

          <h1 id="hero-title" className={styles.title}>
            Um toque. <span className={styles.highlight}>Mais de 100 mil clientes</span>{' '}
            atendidos no Brasil.
          </h1>

          <p className={styles.lead}>
            Placas NFC que aproximam, vendem e fidelizam. Leve seu cliente direto ao
            WhatsApp, Instagram, Pix, Wi-Fi ou à avaliação no Google — sem aplicativo e
            sem complicação.
          </p>

          <div className={styles.ctas}>
            <Link to="/produtos" className="btn btn--primary btn--lg">
              Ver modelos de produtos
              <ArrowRight aria-hidden="true" />
            </Link>
            <a
              className="btn btn--secondary btn--lg"
              href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp aria-hidden="true" size={20} style={{ color: '#25D366' }} />
              Falar no WhatsApp
            </a>
          </div>

          <ul className={styles.proofList} aria-label="Diferenciais">
            <li>
              <CheckCircle2 aria-hidden="true" />
              Sem baixar aplicativo
            </li>
            <li>
              <CheckCircle2 aria-hidden="true" />
              Android e iPhone
            </li>
            <li>
              <CheckCircle2 aria-hidden="true" />
              Personalize com a sua marca
            </li>
          </ul>
        </div>

        <div className={styles.visual} ref={visualRef}>
          <span className={styles.visualGlow} aria-hidden="true" />
          <div className={styles.imageFrame}>
            <SmartImage
              imageKey="combo"
              alt="Placas NFC Bussines de Google, Instagram e Pix em um combo com acabamento premium"
              className={styles.heroImage}
              loading="eager"
              fetchPriority="high"
              width={1200}
              height={896}
            />
            <span className={styles.imageTag}>
              <Nfc aria-hidden="true" />
              Google • Instagram • Pix e muito mais
            </span>
          </div>

          <div className={`${styles.floatCard} ${styles.floatTop}`} aria-hidden="true">
            <span className={styles.floatIcon}>
              <Nfc size={19} />
            </span>
            <div>
              <strong>Aproximação de até 5 cm</strong>
              <span>Android e iPhone, sem aplicativo</span>
            </div>
          </div>

          <div className={`${styles.floatCard} ${styles.floatBottom}`} aria-hidden="true">
            <span className={styles.floatIconStars}>
              <Star size={18} fill="currentColor" />
            </span>
            <div>
              <strong>Avaliação no Google</strong>
              <span>O cliente avalia em segundos</span>
            </div>
          </div>
        </div>
      </div>

      <div className={`container ${styles.statsWrap}`}>
        <ul className={styles.stats} aria-label="Números da NFC Bussines">
          {HERO_STATS.map((stat) => (
            <li key={stat.label} className={styles.stat}>
              <strong className={styles.statValue}>{stat.value}</strong>
              <span className={styles.statLabel}>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
