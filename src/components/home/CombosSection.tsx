import { Info } from 'lucide-react';
import { useState } from 'react';
import { KIT_TIERS, type KitSize } from '../../data/products';
import { formatBRL } from '../../lib/format';
import { ComboSelector } from '../catalog/ComboSelector';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import styles from './CombosSection.module.css';

export function CombosSection() {
  const [size, setSize] = useState<KitSize>(2);

  return (
    <section id="combos" className={styles.section} aria-labelledby="combos-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Combos promocionais"
            titleId="combos-title"
            align="center"
            title={
              <>
                Monte seu kit. <span className="textAccent">Encontre a combinação exata.</span>
              </>
            }
            lead="Escolha o tamanho do kit e marque as placas que você quer. O site busca a combinação oficial e mostra o preço na hora — são 36 kits disponíveis."
          />
        </Reveal>

        <Reveal delay={80}>
          <ul className={styles.tiers} aria-label="Preços dos kits oficiais">
            {KIT_TIERS.map((tier) => (
              <li
                key={tier.size}
                className={`${styles.tier} ${tier.highlight ? styles.tierFeatured : ''}`.trim()}
              >
                {tier.highlight ? <span className={styles.tierTag}>{tier.highlight}</span> : null}
                <span className={styles.tierName}>
                  {tier.size === 5 ? 'Kit Completo' : `Kit ${tier.size} placas`}
                </span>
                <strong className={styles.tierPrice}>{formatBRL(tier.price)}</strong>
                <span className={styles.tierMeta}>
                  {tier.combinationsCount}{' '}
                  {tier.combinationsCount === 1 ? 'combinação' : 'combinações'} • {tier.tagline}
                </span>
                <span className={styles.tierPerPlate}>
                  <strong>{formatBRL(tier.pricePerPlate)}</strong> por placa
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className={styles.selectorWrap}>
          <ComboSelector size={size} onSizeChange={setSize} />
        </Reveal>

        <p className={styles.note}>
          <Info size={15} aria-hidden="true" />
          <span>
            O Kit 3 usa Google Azul e Google Preto como placas distintas. Nos demais kits, a Placa
            Google pode ser escolhida em azul ou preto no momento do pedido — é só anotar na
            sacola.
          </span>
        </p>
      </div>
    </section>
  );
}
