import { ArrowRight, Check, Images, Palette, Plus, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { CUSTOM_GALLERY, CUSTOM_STEPS } from '../../data/content';
import { PRODUCTS, type Product } from '../../data/products';
import { SmartImage } from '../ui/SmartImage';
import { Reveal } from '../ui/Reveal';
import styles from './CustomSection.module.css';

const CUSTOM_PRODUCTS_LIST: Product[] = PRODUCTS.filter(
  (product) => product.kind === 'personalizado',
);

export function CustomSection() {
  const { addItem, openCart } = useCart();

  const handleQuote = (product: Product) => {
    addItem({ productSlug: product.slug, quantity: 1 });
    openCart();
  };

  return (
    <section className={styles.section} aria-labelledby="custom-title">
      <div className="container">
        <div className={styles.topGrid}>
          <Reveal>
            <span className="eyebrow">Personalizados</span>
            <h2 id="custom-title" className="sectionTitle">
              Sua marca, seu estilo,{' '}
              <span className="textAccent">do seu jeito.</span>
            </h2>
            <p className={styles.lead}>
              Vai além da placa padrão? Criamos displays em resina e cartões NFC com a identidade
              do seu negócio. Você acompanha cada etapa e aprova a arte antes da produção.
            </p>
            <div className={styles.actions}>
              <Link to="/produtos?categoria=personalizados" className="btn btn--primary btn--sm">
                Ver personalizados
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a href="#combos" className="btn btn--secondary btn--sm">
                <Palette size={16} aria-hidden="true" />
                Prefiro montar um kit
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <ol className={styles.steps} aria-label="Como funciona a personalização">
              {CUSTOM_STEPS.map((step) => (
                <li key={step.number} className={styles.step}>
                  <span className={styles.stepNumber} aria-hidden="true">
                    {step.number}
                  </span>
                  <div>
                    <strong>{step.title}</strong>
                    <span>{step.description}</span>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <div className={styles.products}>
          {CUSTOM_PRODUCTS_LIST.map((product, index) => (
            <Reveal key={product.slug} delay={index * 90}>
              <article className={styles.product}>
                <Link
                  to={`/produto/${product.slug}`}
                  className={styles.productMedia}
                  aria-label={`Ver detalhes de ${product.name}`}
                >
                  <SmartImage
                    imageKey={product.image}
                    alt={`${product.name} — personalizado NFC Bussines`}
                    width={1200}
                    height={750}
                  />
                  <span className={styles.productTag}>
                    <Sparkles size={12} aria-hidden="true" />
                    {product.badge ?? 'Sob medida'}
                  </span>
                </Link>

                <div className={styles.productBody}>
                  <h3 className={styles.productName}>
                    <Link to={`/produto/${product.slug}`}>{product.name}</Link>
                  </h3>
                  <p className={styles.productText}>{product.shortDescription}</p>

                  <ul className={styles.productHighlights}>
                    {product.highlights.slice(0, 3).map((highlight) => (
                      <li key={highlight}>
                        <Check size={14} aria-hidden="true" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className={styles.productFooter}>
                    <div>
                      <span className={styles.quoteLabel}>Valor</span>
                      <span className={styles.quoteValue}>Sob consulta</span>
                    </div>
                    <div className={styles.productActions}>
                      <Link
                        to={`/produto/${product.slug}`}
                        className="btn btn--secondary btn--sm"
                      >
                        Detalhes
                      </Link>
                      <button
                        type="button"
                        className="btn btn--primary btn--sm"
                        onClick={() => handleQuote(product)}
                      >
                        <Plus size={15} aria-hidden="true" />
                        Pedir orçamento
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.galleryBlock}>
          <h3 className={styles.galleryTitle}>
            <Images size={18} aria-hidden="true" />
            Galeria de inspiração
          </h3>
          <ul className={styles.gallery}>
            {CUSTOM_GALLERY.map((item) => (
              <li key={item.caption} className={styles.galleryItem}>
                <SmartImage
                  imageKey={item.image}
                  alt={item.alt}
                  width={600}
                  height={450}
                />
                <span className={styles.galleryCaption}>{item.caption}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
