import { ArrowRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { USE_CASES } from '../../data/content';
import { COMPONENTS } from '../../data/products';
import { ComponentIcon } from '../ui/BrandIcon';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import styles from './UseCases.module.css';

const CASE_COLORS: Record<string, { color: string; text: string; border: string }> = {
  google: {
    color: '#4285F4',
    text: '#8db8ff',
    border: 'rgba(66, 133, 244, 0.42)',
  },
  whatsapp: {
    color: '#25D366',
    text: '#5fe393',
    border: 'rgba(37, 211, 102, 0.42)',
  },
  instagram: {
    color: '#E1306C',
    text: '#f08bb0',
    border: 'rgba(225, 48, 108, 0.42)',
  },
  pix: {
    color: '#32BCAD',
    text: '#6fdccf',
    border: 'rgba(50, 188, 173, 0.42)',
  },
  wifi: {
    color: '#2F9BE8',
    text: '#7cc4f4',
    border: 'rgba(47, 155, 232, 0.42)',
  },
};

export function UseCases() {
  return (
    <section className={styles.section} aria-labelledby="usecases-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Casos de uso"
            titleId="usecases-title"
            title={
              <>
                Uma placa para cada <span className="textAccent">momento do seu negócio.</span>
              </>
            }
            lead="Do balcão à mesa, do caixa à recepção: veja como Google, WhatsApp, Instagram, Pix e Wi-Fi trabalham juntos no dia a dia."
          />
        </Reveal>

        <div className={styles.bento}>
          {USE_CASES.map((useCase, index) => {
            const palette = CASE_COLORS[useCase.id] ?? CASE_COLORS.google;
            const component = COMPONENTS[useCase.componentKey];
            if (!palette || !component) return null;
            return (
              <Reveal
                key={useCase.id}
                delay={index * 70}
                className={useCase.size === 'wide' ? styles.wide : styles.regular}
              >
                <article
                  className={styles.card}
                  style={
                    {
                      '--case-color': palette.color,
                      '--case-text': palette.text,
                      '--case-border': palette.border,
                    } as CSSProperties
                  }
                >
                  <div className={styles.cardTop}>
                    <span className={styles.iconBadge} aria-hidden="true">
                      <ComponentIcon component={useCase.componentKey} size={24} />
                    </span>
                    <span className={styles.eyebrow}>{useCase.eyebrow}</span>
                  </div>
                  <h3 className={styles.title}>{useCase.title}</h3>
                  <p className={styles.scenario}>{useCase.scenario}</p>
                  <p className={styles.idealFor}>
                    <strong>Ideal para:</strong> {useCase.idealFor}
                  </p>
                  <div className={styles.cardFooter}>
                    <span className={styles.hint}>{component.longLabel}</span>
                    <Link to={`/produto/${useCase.productSlug}`} className={styles.link}>
                      Ver placa
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
