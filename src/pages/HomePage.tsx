import { ArrowRight, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import { CardCarousel3D } from '../components/home/CardCarousel3D';
import { CombosSection } from '../components/home/CombosSection';
import { CustomSection } from '../components/home/CustomSection';
import { FaqAccordion } from '../components/home/FaqAccordion';
import { FeatureTabs } from '../components/home/FeatureTabs';
import { GoogleReviews } from '../components/home/GoogleReviews';
import { Hero } from '../components/home/Hero';
import { MicroCarousel } from '../components/home/MicroCarousel';
import { PartnerMarquee } from '../components/home/PartnerMarquee';
import { PremiumDisplay } from '../components/home/PremiumDisplay';
import { ProductShowcase } from '../components/home/ProductShowcase';
import { UseCases } from '../components/home/UseCases';
import { VideoShort } from '../components/home/VideoShort';
import { Reveal } from '../components/ui/Reveal';
import { Seo } from '../components/ui/Seo';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  SITE_NAME,
  SITE_URL,
  WHATSAPP_DISPLAY,
} from '../config/site';
import { FAQ_ITEMS } from '../data/faq';
import styles from './HomePage.module.css';

const HOME_TITLE = `${SITE_NAME} — Placa Google, WhatsApp, Instagram, PIX e Wi-Fi com Tecnologia NFC`;
const HOME_DESCRIPTION =
  'Placas NFC personalizadas com Tecnologia NFC: placa Google para avaliações, placa WhatsApp, placa Instagram, placa PIX e Wi-Fi. Kits de 2 a 5 placas, aproximação de até 5 cm e pedido pelo WhatsApp.';

const HOME_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    inLanguage: 'pt-BR',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/produtos?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  },
];

export function HomePage() {
  return (
    <>
      <Seo title={HOME_TITLE} description={HOME_DESCRIPTION} path="/" jsonLd={HOME_JSON_LD} />

      <Hero />
      <PartnerMarquee />
      <CardCarousel3D />
      <VideoShort />
      <FeatureTabs />
      <ProductShowcase />
      <CustomSection />
      <CombosSection />
      <PremiumDisplay />
      <GoogleReviews />
      <MicroCarousel />
      <UseCases />
      <FaqAccordion
        items={FAQ_ITEMS}
        whatsappUrl={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
        whatsappNumberLabel={WHATSAPP_DISPLAY}
      />

      <section className={styles.ctaBand} aria-labelledby="home-cta-title">
        <div className="container">
          <Reveal>
            <div className={styles.ctaInner}>
              <span className="eyebrow">Vamos conectar?</span>
              <h2 id="home-cta-title" className={styles.ctaTitle}>
                Seu próximo cliente está a <span className="textAccent">5 cm</span> de distância.
              </h2>
              <p className={styles.ctaLead}>
                Escolha uma placa avulsa, monte o seu kit ou fale com a nossa equipe para um projeto
                personalizado ou para várias unidades da sua empresa.
              </p>
              <div className={styles.ctaActions}>
                <Link to="/produtos" className="btn btn--primary btn--lg">
                  Ver produtos
                  <ArrowRight aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--whatsapp btn--lg"
                >
                  <FaWhatsapp size={20} aria-hidden="true" />
                  Finalizar pelo WhatsApp
                </a>
                <Link to="/para-empresas" className="btn btn--secondary btn--lg">
                  <Building2 aria-hidden="true" />
                  Para empresas
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
