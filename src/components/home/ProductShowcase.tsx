import { ArrowDown, ArrowRight, Nfc } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  HOME_FEATURED_PRODUCTS,
  KIT_TECHNICAL_SPEC_SUMMARY,
  type Product,
} from '../../data/products';
import { ProductCard } from '../catalog/ProductCard';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import styles from './ProductShowcase.module.css';

const mainProducts: Product[] = HOME_FEATURED_PRODUCTS.filter((product) => product.kind === 'placa');
const highlightKits: Product[] = HOME_FEATURED_PRODUCTS.filter((product) => product.kind === 'kit');

export function ProductShowcase() {
  return (
    <section className={styles.section} aria-labelledby="products-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Escolha seu produto"
            titleId="products-title"
            title={
              <>
                Cinco placas. <span className="textAccent">Infinitas possibilidades.</span>
              </>
            }
            lead="Cada placa resolve uma necessidade do seu negócio. Escolha uma função ou combine várias nos kits oficiais e economize."
            action={
              <Link to="/produtos" className="btn btn--secondary btn--sm">
                Ver catálogo completo
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            }
          />
        </Reveal>

        <div className={styles.mainGrid}>
          {mainProducts.map((product, index) => (
            <Reveal key={product.slug} delay={index * 70}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <div className={styles.kitBlock}>
          <Reveal>
            <div className={styles.kitHeader}>
              <div>
                <span className={styles.kitKicker}>Kits oficiais NFC Bussines</span>
                <h3 className={styles.kitTitle}>Mais funções. Menos custo por placa.</h3>
                <p className={styles.kitLead}>
                  Os kits reúnem as placas que mais vendem em combinações prontas, com
                  preço fechado e a mesma qualidade premium.
                </p>
              </div>
              <a href="#combos" className={`btn btn--primary btn--sm ${styles.kitAction}`}>
                Montar meu kit
                <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className={styles.specBar}>
              <span className={styles.specIcon} aria-hidden="true">
                <Nfc size={20} />
              </span>
              <p>
                <strong>Especificação padrão das placas em kit:</strong>{' '}
                {KIT_TECHNICAL_SPEC_SUMMARY}
              </p>
            </div>
          </Reveal>

          <div className={styles.kitGrid}>
            {highlightKits.map((product, index) => (
              <Reveal key={product.slug} delay={index * 80}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
