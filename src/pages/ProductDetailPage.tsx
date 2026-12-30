import {
  ArrowRight,
  Check,
  ChevronRight,
  CircleCheck,
  FileText,
  Info,
  Layers,
  Minus,
  Nfc,
  PackageSearch,
  Plus,
  RotateCcw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import { ProductCard } from '../components/catalog/ProductCard';
import { ComponentIcon } from '../components/ui/BrandIcon';
import { Reveal } from '../components/ui/Reveal';
import { Seo } from '../components/ui/Seo';
import { SmartImage } from '../components/ui/SmartImage';
import { buildWhatsAppUrl, SITE_NAME, SITE_URL, WHATSAPP_DISPLAY } from '../config/site';
import { useCart } from '../context/CartContext';
import type { ImageKey } from '../data/imageManifest';
import {
  COMPONENTS,
  KIT_TECHNICAL_SPEC_SUMMARY,
  getDefaultVariantSelection,
  getProductBySlug,
  getRelatedProducts,
  type Product,
} from '../data/products';
import { formatBRL, formatPrice, pluralize } from '../lib/format';
import { buildProductInquiryMessage } from '../lib/whatsapp';
import styles from './ProductDetailPage.module.css';

const IMAGE_ALT: Record<ImageKey, string> = {
  logo: 'Logo da NFC Bussines',
  combo: 'Combo de placas NFC Bussines de Google, Instagram, WhatsApp e Pix',
  google: 'Placa NFC Google com cinco estrelas e QR Code para avaliação',
  instagram: 'Placa NFC Instagram com QR Code e visual em degradê',
  pix: 'Placa NFC Pix com QR Code para pagamento instantâneo',
  whatsapp: 'Placa NFC WhatsApp com QR Code e chamada para conversa',
  wifi: 'Placa NFC Wi-Fi com QR Code para conexão à rede',
};

const VARIANT_DOT: Record<string, string> = {
  Azul: '#4285F4',
  Preto: '#2b313b',
};

function productKindLabel(product: Product): string {
  if (product.kind === 'kit') {
    return product.kitSize === 5 ? 'Kit Completo • 5 placas' : `Kit ${product.kitSize} placas`;
  }
  if (product.kind === 'placa') return 'Placa NFC avulsa';
  return 'Personalizado sob medida';
}

function galleryAlt(product: Product, image: ImageKey, index: number, total: number): string {
  return `${product.name} — ${IMAGE_ALT[image]} (imagem ${index + 1} de ${total})`;
}

export function ProductDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);

  if (!product) {
    return <ProductNotFound slug={slug} />;
  }

  return <ProductDetail key={product.slug} product={product} />;
}

function ProductNotFound({ slug }: { slug: string }) {
  return (
    <div className={`container ${styles.page}`}>
      <Seo
        title={`Produto não encontrado | ${SITE_NAME}`}
        description="O produto que você procura não está mais disponível no catálogo da NFC Bussines."
        path={`/produto/${slug}`}
        noindex
      />
      <div className={styles.missing}>
        <span className={styles.missingIcon} aria-hidden="true">
          <PackageSearch size={30} />
        </span>
        <h1 className={styles.missingTitle}>Produto não encontrado</h1>
        <p className={styles.missingText}>
          O endereço <strong>/produto/{slug || '...'}</strong> não corresponde a nenhum item do
          catálogo. Ele pode ter sido movido ou o link pode estar incompleto.
        </p>
        <div className={styles.missingActions}>
          <Link to="/produtos" className="btn btn--primary">
            Ver catálogo completo
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to="/" className="btn btn--secondary">
            Voltar para o início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ProductDetail({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() =>
    getDefaultVariantSelection(product),
  );
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 4000);
    return () => window.clearTimeout(timer);
  }, [added]);

  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const activeImage = gallery[selectedImage] ?? gallery[0] ?? product.image;
  const isQuote = product.price === null;
  const isKit = product.kind === 'kit';

  const related = useMemo(() => getRelatedProducts(product, 4), [product]);

  const inquiryUrl = useMemo(
    () => buildWhatsAppUrl(buildProductInquiryMessage(product, selectedVariants, quantity)),
    [product, selectedVariants, quantity],
  );

  const seoTitle = `${product.name} — ${
    isQuote ? 'Sob consulta' : formatBRL(product.price ?? 0)
  } | ${SITE_NAME}`;
  const seoDescription = `${product.shortDescription} ${KIT_TECHNICAL_SPEC_SUMMARY}`;

  const productJsonLd = useMemo(() => {
    const base = {
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: [`${SITE_URL}/og-cover.jpg`],
      sku: product.slug,
      brand: { '@type': 'Brand', name: SITE_NAME },
      category:
        product.kind === 'kit'
          ? 'Kits NFC'
          : product.kind === 'placa'
            ? 'Placas NFC'
            : 'Personalizados NFC',
    };
    const offers =
      product.price !== null
        ? {
            offers: {
              '@type': 'Offer',
              url: `${SITE_URL}/produto/${product.slug}`,
              priceCurrency: 'BRL',
              price: product.price.toFixed(2),
              availability: 'https://schema.org/InStock',
              itemCondition: 'https://schema.org/NewCondition',
              seller: { '@type': 'Organization', name: SITE_NAME },
            },
          }
        : {};
    return { '@context': 'https://schema.org', ...base, ...offers };
  }, [product]);

  const breadcrumbJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Produtos', item: `${SITE_URL}/produtos` },
        {
          '@type': 'ListItem',
          position: 3,
          name: product.name,
          item: `${SITE_URL}/produto/${product.slug}`,
        },
      ],
    }),
    [product],
  );

  const handleAdd = () => {
    addItem({
      productSlug: product.slug,
      quantity,
      variants: selectedVariants,
      note,
    });
    setAdded(true);
    openCart();
  };

  const quantityLabel = `${quantity} ${pluralize(quantity, 'unidade', 'unidades')}`;

  return (
    <div className={`container ${styles.page}`}>
      <Seo
        title={seoTitle}
        description={seoDescription}
        path={`/produto/${product.slug}`}
        type="product"
        jsonLd={[productJsonLd, breadcrumbJsonLd]}
      />

      <nav className={styles.crumbs} aria-label="Trilha de navegação">
        <Link to="/">Início</Link>
        <ChevronRight size={13} aria-hidden="true" />
        <Link to="/produtos">Produtos</Link>
        <ChevronRight size={13} aria-hidden="true" />
        <span className={styles.crumbCurrent} aria-current="page">
          {product.name}
        </span>
      </nav>

      <div className={styles.top}>
        <div className={styles.gallery}>
          <div className={styles.mainFrame}>
            {product.badge ? (
              <span className={styles.badge}>
                <Sparkles size={12} aria-hidden="true" />
                {product.badge}
              </span>
            ) : null}
            <SmartImage
              imageKey={activeImage}
              alt={galleryAlt(product, activeImage, selectedImage, gallery.length)}
              className={styles.mainImage}
              loading="eager"
              fetchPriority="high"
              width={1200}
              height={900}
            />
            <span className={styles.imageCount} aria-hidden="true">
              {selectedImage + 1} / {gallery.length}
            </span>
          </div>

          {gallery.length > 1 ? (
            <div className={styles.thumbs} role="group" aria-label="Miniaturas do produto">
              {gallery.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  className={`${styles.thumb} ${index === selectedImage ? styles.thumbActive : ''}`.trim()}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`Ver imagem ${index + 1} de ${gallery.length}: ${IMAGE_ALT[image]}`}
                  aria-pressed={index === selectedImage}
                >
                  <SmartImage
                    imageKey={image}
                    alt=""
                    width={300}
                    height={225}
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className={styles.info}>
          <div className={styles.kindRow}>
            <span className={styles.kind}>{productKindLabel(product)}</span>
            {isKit ? (
              <Link to="/produtos#montar-kit" className={styles.kitLink}>
                <Layers size={14} aria-hidden="true" />
                Montar outra combinação
              </Link>
            ) : null}
          </div>

          <h1 className={styles.title}>{product.name}</h1>
          <p className={styles.shortDescription}>{product.shortDescription}</p>

          <div className={styles.pricePanel}>
            <div className={styles.priceBlock}>
              <span className={styles.priceHint}>{isQuote ? 'Valor' : 'Preço do kit'}</span>
              <strong className={`${styles.price} ${isQuote ? styles.priceQuote : ''}`.trim()}>
                {formatPrice(product.price, 'Sob consulta')}
              </strong>
            </div>
            <div className={styles.perPlate}>
              {isKit && product.price !== null && product.kitSize ? (
                <>
                  <strong>{formatBRL(product.price / product.kitSize)} por placa</strong>
                  {product.kitSize} placas NFC com QR Code
                </>
              ) : isQuote ? (
                <>
                  <strong>Orçamento personalizado</strong>
                  Finalize pelo WhatsApp
                </>
              ) : null}
            </div>
          </div>

          <div className={styles.purchase}>
            {product.variantOptions.map((option) => (
              <div key={option.id} className={styles.optionGroup}>
                <span className={styles.optionLabel} id={`variant-label-${option.id}`}>
                  {option.label} <span>• escolha uma opção</span>
                </span>
                <div
                  className={styles.variantRow}
                  role="group"
                  aria-labelledby={`variant-label-${option.id}`}
                >
                  {option.values.map((value) => {
                    const isActive = selectedVariants[option.id] === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        className={`${styles.variant} ${isActive ? styles.variantActive : ''}`.trim()}
                        onClick={() =>
                          setSelectedVariants((current) => ({ ...current, [option.id]: value }))
                        }
                        aria-pressed={isActive}
                      >
                        <span
                          className={styles.variantDot}
                          style={{ background: VARIANT_DOT[value] ?? '#9ba9bc' } as CSSProperties}
                          aria-hidden="true"
                        />
                        {value}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className={styles.optionGroup}>
              <span className={styles.optionLabel} id="quantity-label">
                Quantidade
              </span>
              <div className={styles.quantityRow}>
                <div
                  className={styles.stepper}
                  role="group"
                  aria-labelledby="quantity-label"
                >
                  <button
                    type="button"
                    className={styles.stepperButton}
                    onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                    disabled={quantity <= 1}
                    aria-label="Diminuir quantidade"
                  >
                    <Minus size={16} aria-hidden="true" />
                  </button>
                  <span className={styles.stepperValue} aria-live="polite">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    className={styles.stepperButton}
                    onClick={() => setQuantity((current) => Math.min(99, current + 1))}
                    disabled={quantity >= 99}
                    aria-label="Aumentar quantidade"
                  >
                    <Plus size={16} aria-hidden="true" />
                  </button>
                </div>
                <span className={styles.quantityHint}>
                  {quantityLabel} • máximo de 99 por item
                </span>
              </div>
            </div>

            <label className={styles.noteField}>
              <span className={styles.noteHead}>
                <span className={styles.optionLabel} style={{ marginBottom: 0 }}>
                  Personalização ou observação <span>(opcional)</span>
                </span>
                <span className={styles.noteCount}>{note.length}/400</span>
              </span>
              <textarea
                className={styles.noteInput}
                value={note}
                onChange={(event) => setNote(event.target.value.slice(0, 400))}
                maxLength={400}
                placeholder={
                  isQuote
                    ? 'Ex.: quero um display com as cores da minha marca e link para o Instagram...'
                    : 'Ex.: placa Google na cor preta; link do Instagram @minhanegocio...'
                }
              />
              <span className={styles.noteHint}>
                Essa observação vai junto no pedido enviado pelo WhatsApp.
              </span>
            </label>

            <div className={styles.actions}>
              <button type="button" className="btn btn--primary btn--lg" onClick={handleAdd}>
                <ShoppingBag size={19} aria-hidden="true" />
                {isQuote ? 'Adicionar orçamento à sacola' : 'Adicionar à sacola'}
              </button>
              <a
                href={inquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--lg"
              >
                <FaWhatsapp size={19} aria-hidden="true" style={{ color: '#25D366' }} />
                Tirar dúvidas no WhatsApp
              </a>
            </div>

            {added ? (
              <p className={styles.addedNote} role="status">
                <CircleCheck size={16} aria-hidden="true" />
                Item adicionado à sacola. Finalize o pedido pelo WhatsApp quando quiser.
              </p>
            ) : null}
          </div>

          <ul className={styles.trustList} aria-label="Informações importantes">
            <li>
              <ShieldCheck size={16} aria-hidden="true" />
              Fechamento exclusivo pelo WhatsApp {WHATSAPP_DISPLAY}, com atendimento humano.
            </li>
            <li>
              <RotateCcw size={16} aria-hidden="true" />
              {isQuote
                ? 'Projetos personalizados têm prévia de arte enviada para aprovação antes da produção.'
                : 'A arte é confirmada com você pelo WhatsApp antes de seguir para produção.'}
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.content}>
        <Reveal>
          <section className={styles.block} aria-labelledby="about-title">
            <h2 id="about-title" className={styles.blockTitle}>
              <FileText size={19} aria-hidden="true" />
              Sobre este produto
            </h2>
            <p className={styles.blockText}>{product.description}</p>
            <ul className={styles.highlights}>
              {product.highlights.map((highlight) => (
                <li key={highlight}>
                  <Check size={16} aria-hidden="true" />
                  {highlight}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal delay={90}>
          <section className={styles.block} aria-labelledby="specs-title">
            <h2 id="specs-title" className={styles.blockTitle}>
              <Ruler size={19} aria-hidden="true" />
              Especificações técnicas
            </h2>
            <ul className={styles.specList}>
              {product.specs.map((spec) => (
                <li key={spec}>
                  <Check size={15} aria-hidden="true" />
                  {spec}
                </li>
              ))}
            </ul>
            <div className={styles.specSummary}>
              <Nfc size={17} aria-hidden="true" />
              <p>
                <strong>Especificação padrão NFC Bussines:</strong> {KIT_TECHNICAL_SPEC_SUMMARY}
              </p>
            </div>
          </section>
        </Reveal>

        {product.components.length > 0 ? (
          <Reveal delay={140}>
            <section className={styles.block} aria-labelledby="components-title">
              <h2 id="components-title" className={styles.blockTitle}>
                <Layers size={19} aria-hidden="true" />
                {isKit ? 'Placas incluídas neste kit' : 'Função desta placa'}
              </h2>
              <div className={styles.components}>
                {product.components.map((component) => {
                  const info = COMPONENTS[component];
                  const componentSlug =
                    component === 'google-azul' || component === 'google-preto'
                      ? 'placa-google'
                      : `placa-${component}`;
                  return (
                    <div key={component} className={styles.componentRow}>
                      <span className={styles.componentIcon} aria-hidden="true">
                        <ComponentIcon component={component} size={22} />
                      </span>
                      <div>
                        <strong>{info.longLabel}</strong>
                        <span>{info.description}</span>
                      </div>
                      <Link
                        to={`/produto/${componentSlug}`}
                        aria-label={`Ver ${info.longLabel}`}
                      >
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  );
                })}
              </div>
              <div className={styles.specSummary}>
                <Info size={17} aria-hidden="true" />
                <p>
                  {isKit
                    ? 'Cada placa do kit vem com chip NFC integrado, QR Code e acabamento em acrílico premium reforçado. A cor da placa Google pode ser anotada na sacola.'
                    : 'Todas as placas NFC Bussines são compatíveis com Android e iPhone e não exigem baixar aplicativo.'}
                </p>
              </div>
            </section>
          </Reveal>
        ) : (
          <Reveal delay={140}>
            <section className={styles.block} aria-labelledby="custom-title">
              <h2 id="custom-title" className={styles.blockTitle}>
                <Sparkles size={19} aria-hidden="true" />
                Como funciona o personalizado
              </h2>
              <p className={styles.blockText}>
                Você adiciona o projeto à sacola e finaliza pelo WhatsApp. Nossa equipe entende a
                sua ideia, envia uma prévia da arte para aprovação e só depois do seu “ok” a
                produção começa. O valor é definido sob consulta, de acordo com o projeto.
              </p>
              <ul className={styles.specList}>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Briefing e alinhamento do visual pelo WhatsApp
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Prévia da arte enviada para aprovação antes da produção
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Ajustes até o resultado ficar com a sua cara
                </li>
              </ul>
            </section>
          </Reveal>
        )}
      </div>

      {related.length > 0 ? (
        <section className={styles.related} aria-labelledby="related-title">
          <Reveal>
            <span className="eyebrow">Você também pode gostar</span>
            <h2
              id="related-title"
              className="sectionTitle"
              style={{ fontSize: 'clamp(1.5rem, 1.2rem + 1.4vw, 2.2rem)' }}
            >
              Complete seu <span className="textAccent">arsenal NFC.</span>
            </h2>
          </Reveal>
          <div className={styles.relatedGrid}>
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 70}>
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
