import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Nfc,
  Pause,
  Play,
  QrCode,
  Ruler,
  Smartphone,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MICRO_SLIDES } from '../../data/content';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { Reveal } from '../ui/Reveal';
import { SmartImage } from '../ui/SmartImage';
import styles from './MicroCarousel.module.css';

const AUTOPLAY_MS = 4800;

const MICRO_FACTS = [
  { icon: Ruler, title: '10x10 cm', text: 'Cartão NFC em acrílico premium' },
  { icon: Nfc, title: 'Até 5 cm', text: 'Aproximação sem toque e sem contato' },
  { icon: Smartphone, title: 'Android e iPhone', text: 'Sem baixar nenhum aplicativo' },
  { icon: QrCode, title: 'NFC + QR Code', text: 'Duas formas de conectar o cliente' },
] as const;

const SLIDE_SLUGS: Record<string, string> = {
  google: 'placa-google',
  whatsapp: 'placa-whatsapp',
  instagram: 'placa-instagram',
  pix: 'placa-pix',
  wifi: 'placa-wifi',
};

export function MicroCarousel() {
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const total = MICRO_SLIDES.length;
  const autoPaused = hovered || focused || userPaused;

  useEffect(() => {
    if (reducedMotion || autoPaused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [autoPaused, reducedMotion, total]);

  const goTo = (target: number) => {
    setIndex(((target % total) + total) % total);
  };

  const activeSlide = MICRO_SLIDES[index] ?? MICRO_SLIDES[0];

  return (
    <section className={styles.section} aria-labelledby="micro-title">
      <div className={`container ${styles.layout}`}>
        <Reveal>
          <div className={styles.intro}>
            <span className="eyebrow">Micro informações</span>
            <h2 id="micro-title" className="sectionTitle">
              Pequenos detalhes. <span className="textAccent">Grande diferença.</span>
            </h2>
            <p className={styles.lead}>
              Em poucos segundos o cliente entende o que a placa faz. Por isso cada detalhe importa:
              do tamanho do cartão à forma como a conexão acontece.
            </p>

            <ul className={styles.microList} aria-label="Detalhes técnicos das placas">
              {MICRO_FACTS.map((fact) => {
                const Icon = fact.icon;
                return (
                  <li key={fact.title} className={styles.microItem}>
                    <span className={styles.microIcon} aria-hidden="true">
                      <Icon size={17} />
                    </span>
                    <div>
                      <strong>{fact.title}</strong>
                      <span>{fact.text}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div
            className={styles.carousel}
            role="region"
            aria-roledescription="carrossel"
            aria-label="Conheça as placas NFC Bussines"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocusCapture={() => setFocused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setFocused(false);
              }
            }}
          >
            <div className={styles.viewport} tabIndex={0}>
              <div
                className={styles.track}
                style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
              >
                {MICRO_SLIDES.map((slide, slideIndex) => (
                  <article
                    key={slide.image}
                    className={styles.slide}
                    aria-hidden={slideIndex !== index}
                    aria-roledescription="slide"
                    aria-label={`${slideIndex + 1} de ${total}: ${slide.title}`}
                  >
                    <div className={styles.media}>
                      <SmartImage
                        imageKey={slide.image}
                        alt={slide.alt}
                        width={1200}
                        height={750}
                      />
                      <span className={styles.counter} aria-hidden="true">
                        0{slideIndex + 1} / 0{total}
                      </span>
                    </div>
                    <div className={styles.slideBody}>
                      <span className={styles.slideKicker}>Placa NFC</span>
                      <h3 className={styles.slideTitle}>{slide.title}</h3>
                      <p className={styles.slideCaption}>{slide.caption}</p>
                      <Link
                        to={`/produto/${SLIDE_SLUGS[slide.image] ?? 'placa-google'}`}
                        className={styles.slideLink}
                        tabIndex={slideIndex === index ? 0 : -1}
                      >
                        Ver detalhes
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className={styles.controls}>
              <div className={styles.arrows}>
                <button
                  type="button"
                  className={styles.arrow}
                  onClick={() => goTo(index - 1)}
                  aria-label="Slide anterior"
                >
                  <ChevronLeft size={19} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={styles.arrow}
                  onClick={() => goTo(index + 1)}
                  aria-label="Próximo slide"
                >
                  <ChevronRight size={19} aria-hidden="true" />
                </button>
              </div>

              <div className={styles.dots} role="group" aria-label="Escolher slide">
                {MICRO_SLIDES.map((slide, slideIndex) => (
                  <button
                    key={slide.image}
                    type="button"
                    className={`${styles.dot} ${slideIndex === index ? styles.dotActive : ''}`.trim()}
                    onClick={() => goTo(slideIndex)}
                    aria-label={`Ir para ${slide.title}`}
                    aria-current={slideIndex === index ? 'true' : undefined}
                  />
                ))}
              </div>

              {!reducedMotion ? (
                <button
                  type="button"
                  className={styles.pauseButton}
                  onClick={() => setUserPaused((paused) => !paused)}
                  aria-pressed={userPaused}
                >
                  {userPaused ? (
                    <Play size={12} aria-hidden="true" />
                  ) : (
                    <Pause size={12} aria-hidden="true" />
                  )}
                  {userPaused ? 'Retomar' : 'Pausar'}
                </button>
              ) : null}
            </div>

            <p className="sr-only" aria-live="polite">
              {activeSlide ? `${activeSlide.title}: ${activeSlide.caption}` : ''}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
