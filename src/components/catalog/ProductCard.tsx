import { ArrowUpRight, Plus, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import type { Product } from '../../data/products';
import { formatBRL } from '../../lib/format';
import { ComponentIcon } from '../ui/BrandIcon';
import { SmartImage } from '../ui/SmartImage';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

function getKindLabel(product: Product): string {
  if (product.kind === 'kit') return `Kit ${product.kitSize ?? ''} placas`.replace(/\s+/g, ' ').trim();
  if (product.kind === 'placa') return 'Placa NFC';
  return 'Personalizado';
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, openCart } = useCart();
  const productUrl = `/produto/${product.slug}`;
  const isQuote = product.price === null;

  const handleAdd = () => {
    addItem({ productSlug: product.slug, quantity: 1 });
    openCart();
  };

  return (
    <article className={styles.card}>
      <Link
        to={productUrl}
        className={styles.media}
        aria-label={`Ver detalhes de ${product.name}`}
      >
        <SmartImage
          imageKey={product.image}
          alt={`${product.name} — placa NFC Bussines`}
          className={styles.image}
          width={1200}
          height={900}
        />
        {product.badge ? (
          <span className={styles.badge}>
            <Sparkles size={12} aria-hidden="true" />
            {product.badge}
          </span>
        ) : null}
        <span className={styles.viewChip} aria-hidden="true">
          Ver detalhes
          <ArrowUpRight size={13} />
        </span>
      </Link>

      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.kind}>{getKindLabel(product)}</span>
          <span className={styles.icons} aria-hidden="true">
            {product.components.length > 0 ? (
              product.components.slice(0, 5).map((component) => (
                <span key={component} className={styles.iconDot}>
                  <ComponentIcon component={component} size={14} />
                </span>
              ))
            ) : (
              <span className={styles.iconDot}>
                <Sparkles size={13} color="#ff6a00" />
              </span>
            )}
          </span>
        </div>

        <h3 className={styles.title}>
          <Link to={productUrl}>{product.name}</Link>
        </h3>

        <p className={styles.description}>{product.shortDescription}</p>

        <div className={styles.footer}>
          <div className={styles.priceBlock}>
            <span className={styles.priceHint}>
              {isQuote ? 'Valor' : product.kind === 'kit' ? 'Kit completo' : 'Preço'}
            </span>
            <span className={`${styles.price} ${isQuote ? styles.priceQuote : ''}`.trim()}>
              {isQuote ? 'Sob consulta' : formatBRL(product.price ?? 0)}
            </span>
          </div>

          <button
            type="button"
            className={styles.addButton}
            onClick={handleAdd}
            aria-label={
              isQuote
                ? `Adicionar ${product.name} à sacola para orçamento`
                : `Adicionar ${product.name} à sacola`
            }
          >
            <Plus size={15} aria-hidden="true" />
            {isQuote ? 'Orçamento' : 'Adicionar'}
          </button>
        </div>
      </div>
    </article>
  );
}
