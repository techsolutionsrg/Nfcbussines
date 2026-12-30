import { Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { PARTNER_BRANDS } from '../../data/content';
import { PartnerBrandIcon } from '../ui/BrandIcon';
import styles from './PartnerMarquee.module.css';

export function PartnerMarquee() {
  const [userPaused, setUserPaused] = useState(false);

  return (
    <section className={styles.section} aria-labelledby="partners-title">
      <div className="container">
        <div className={styles.header}>
          <h2 id="partners-title" className={styles.title}>
            Marcas parceiras &amp; integrações
          </h2>
          <button
            type="button"
            className={styles.pauseButton}
            onClick={() => setUserPaused((paused) => !paused)}
            aria-pressed={userPaused}
          >
            {userPaused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
            {userPaused ? 'Retomar movimento' : 'Pausar movimento'}
          </button>
        </div>
      </div>

      <div className={styles.marquee} data-paused={userPaused ? 'true' : undefined}>
        <div className={styles.track}>
          {[0, 1].map((copyIndex) => (
            <ul
              key={copyIndex}
              className={styles.group}
              aria-hidden={copyIndex === 1 ? 'true' : undefined}
              aria-label={copyIndex === 0 ? 'Marcas parceiras e integrações' : undefined}
            >
              {PARTNER_BRANDS.map((brand) => (
                <li key={brand.id} className={styles.item}>
                  <PartnerBrandIcon brand={brand.id} size={23} />
                  <span>{brand.name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
