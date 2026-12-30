import { ArrowUpRight, ChevronLeft, ChevronRight as ChevronRightIcon, RotateCw } from 'lucide-react';
import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent,
} from 'react';
import { Link } from 'react-router-dom';
import type { ImageKey } from '../../data/imageManifest';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SmartImage } from '../ui/SmartImage';
import styles from './CardCarousel3D.module.css';

interface CarouselSlide {
  id: string;
  kicker: string;
  title: string;
  description: string;
  finish: string;
  image: ImageKey;
  imageAlt: string;
  accent: string;
  accentBorder: string;
  productSlug: string;
}

const SLIDES: readonly CarouselSlide[] = [
  {
    id: 'google',
    kicker: 'Reputação',
    title: 'Placa Google',
    description:
      'Um toque leva o cliente direto à avaliação da sua empresa. Mais estrelas, mais confiança e mais clientes.',
    finish: 'Google azul ou preto',
    image: 'google',
    imageAlt: 'Placa NFC Google com cinco estrelas e QR Code para avaliação',
    accent: '#4285F4',
    accentBorder: 'rgba(66, 133, 244, 0.45)',
    productSlug: 'placa-google',
  },
  {
    id: 'whatsapp',
    kicker: 'Atendimento',
    title: 'Placa WhatsApp',
    description:
      'A conversa abre com uma mensagem pronta, sem salvar número. Seu cliente fala com você na hora.',
    finish: 'WhatsApp verde',
    image: 'whatsapp',
    imageAlt: 'Placa NFC WhatsApp com QR Code e ícone de aproximação',
    accent: '#25D366',
    accentBorder: 'rgba(37, 211, 102, 0.45)',
    productSlug: 'placa-whatsapp',
  },
  {
    id: 'instagram',
    kicker: 'Vitrine',
    title: 'Placa Instagram',
    description:
      'Leve visitantes direto para o seu perfil ou link da bio. Suas redes sociais trabalhando no balcão.',
    finish: 'Instagram degradê',
    image: 'instagram',
    imageAlt: 'Placa NFC Instagram com QR Code e ícones de redes sociais',
    accent: '#E1306C',
    accentBorder: 'rgba(225, 48, 108, 0.45)',
    productSlug: 'placa-instagram',
  },
  {
    id: 'pix',
    kicker: 'Pagamento',
    title: 'Placa Pix',
    description:
      'Pagamento rápido e sem fricção: o cliente aproxima o celular ou escaneia o QR Code e pronto.',
    finish: 'Pix verde-azulado',
    image: 'pix',
    imageAlt: 'Placa NFC Pix com QR Code para pagamento instantâneo',
    accent: '#32BCAD',
    accentBorder: 'rgba(50, 188, 173, 0.45)',
    productSlug: 'placa-pix',
  },
];

function modulo(value: number, divisor: number): number {
  return ((value % divisor) + divisor) % divisor;
}

export function CardCarousel3D() {
  const [rotation, setRotation] = useState(0);
  const activeIndex = modulo(rotation, SLIDES.length);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);

  const focusIndex = (target: number) => {
    setRotation((current) => {
      const currentMod = modulo(current, SLIDES.length);
      let delta = target - currentMod;
      if (delta > SLIDES.length / 2) delta -= SLIDES.length;
      if (delta < -SLIDES.length / 2) delta += SLIDES.length;
      return current + delta;
    });
  };

  const goPrev = () => focusIndex(modulo(activeIndex - 1, SLIDES.length));
  const goNext = () => focusIndex(modulo(activeIndex + 1, SLIDES.length));

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragStart.current = { x: event.clientX, y: event.clientY };
    suppressClick.current = false;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = dragStart.current;
    dragStart.current = null;
    if (!start) return;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) > 42 && Math.abs(deltaX) > Math.abs(deltaY)) {
      suppressClick.current = true;
      if (deltaX < 0) goNext();
      else goPrev();
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 60);
    }
  };

  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (suppressClick.current) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  return (
    <section className={styles.section} aria-labelledby="carousel-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Carrossel 3D interativo"
            titleId="carousel-title"
            align="center"
            title={
              <>
                Gire. Escolha. <span className="textAccent">Aproxime.</span>
              </>
            }
            lead="As quatro placas que mais resolvem o dia a dia do seu negócio, agora em um carrossel interativo. Clique em uma placa, use as setas ou arraste para girar."
          />
        </Reveal>

        <Reveal delay={120}>
          <div className={styles.carousel}>
            <div
              className={styles.stage}
              role="region"
              aria-roledescription="carrossel"
              aria-label="Carrossel 3D de placas NFC Bussines"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={() => {
                dragStart.current = null;
              }}
              onClickCapture={handleClickCapture}
            >
              <div
                className={styles.ring}
                style={{ '--rotation': rotation } as CSSProperties}
              >
                {SLIDES.map((slide, index) => {
                  const isActive = index === activeIndex;
                  const cardStyle = {
                    '--index': index,
                    '--accent': slide.accent,
                    '--accent-border': slide.accentBorder,
                  } as CSSProperties;

                  return (
                    <article
                      key={slide.id}
                      className={`${styles.card} ${isActive ? styles.cardActive : ''}`.trim()}
                      style={cardStyle}
                      aria-current={isActive ? 'true' : undefined}
                    >
                      <div className={styles.cardMedia}>
                        <SmartImage
                          imageKey={slide.image}
                          alt={slide.imageAlt}
                          className={styles.cardImage}
                          width={1200}
                          height={896}
                          loading="lazy"
                        />
                        <span className={styles.cardIndex} aria-hidden="true">
                          0{index + 1}
                        </span>
                      </div>

                      <div className={styles.cardBody}>
                        <span className={styles.cardKicker}>{slide.kicker}</span>
                        <h3 className={styles.cardTitle}>{slide.title}</h3>
                        <p className={styles.cardText}>{slide.description}</p>
                        <div className={styles.cardFooter}>
                          <span className={styles.finish}>{slide.finish}</span>
                          {isActive ? (
                            <Link
                              to={`/produto/${slide.productSlug}`}
                              className={styles.cardLink}
                            >
                              Ver detalhes
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </Link>
                          ) : (
                            <span className={styles.cardHint} aria-hidden="true">
                              Clique para destacar
                            </span>
                          )}
                        </div>
                      </div>

                      {!isActive ? (
                        <button
                          type="button"
                          className={styles.hitArea}
                          onClick={() => focusIndex(index)}
                          aria-label={`Destacar ${slide.title} no carrossel`}
                        />
                      ) : null}
                    </article>
                  );
                })}
              </div>
            </div>

            <div className={styles.controls}>
              <button
                type="button"
                className={styles.arrow}
                onClick={goPrev}
                aria-label="Placa anterior"
              >
                <ChevronLeft aria-hidden="true" />
              </button>

              <div className={styles.dots} role="group" aria-label="Escolher placa em destaque">
                {SLIDES.map((slide, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      className={`${styles.dot} ${isActive ? styles.dotActive : ''}`.trim()}
                      onClick={() => focusIndex(index)}
                      aria-label={`Destacar ${slide.title}`}
                      aria-current={isActive ? 'true' : undefined}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                className={styles.arrow}
                onClick={goNext}
                aria-label="Próxima placa"
              >
                <ChevronRightIcon aria-hidden="true" />
              </button>

              <span className={styles.counter} aria-live="polite">
                0{activeIndex + 1} / 0{SLIDES.length}
              </span>
            </div>

            <p className={styles.hint}>
              <RotateCw size={13} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.3rem' }} />
              Arraste para os lados, use as setas do teclado ou toque em uma placa.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
