import {
  ArrowUpDown,
  ChevronRight,
  Layers,
  RotateCcw,
  Search,
  SearchX,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import { ComboSelector } from '../components/catalog/ComboSelector';
import { ProductCard } from '../components/catalog/ProductCard';
import { Reveal } from '../components/ui/Reveal';
import { Seo } from '../components/ui/Seo';
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE, SITE_NAME, SITE_URL } from '../config/site';
import {
  PRODUCTS,
  PRODUCT_COUNTS,
  productMatchesQuery,
  type KitSize,
  type Product,
} from '../data/products';
import { pluralize } from '../lib/format';
import { normalizeText } from '../lib/text';
import styles from './ProductsPage.module.css';

type CategoryId =
  | 'todos'
  | 'principais'
  | 'kit-2'
  | 'kit-3'
  | 'kit-4'
  | 'kit-5'
  | 'personalizados';

type SortId = 'relevancia' | 'menor-preco' | 'maior-preco' | 'nome';

interface CategoryOption {
  id: CategoryId;
  label: string;
  matches: (product: Product) => boolean;
}

const CATEGORIES: readonly CategoryOption[] = [
  { id: 'todos', label: 'Todos', matches: () => true },
  { id: 'principais', label: '5 principais', matches: (product) => product.kind === 'placa' },
  {
    id: 'kit-2',
    label: 'Kit 2',
    matches: (product) => product.kind === 'kit' && product.kitSize === 2,
  },
  {
    id: 'kit-3',
    label: 'Kit 3',
    matches: (product) => product.kind === 'kit' && product.kitSize === 3,
  },
  {
    id: 'kit-4',
    label: 'Kit 4',
    matches: (product) => product.kind === 'kit' && product.kitSize === 4,
  },
  {
    id: 'kit-5',
    label: 'Kit 5',
    matches: (product) => product.kind === 'kit' && product.kitSize === 5,
  },
  {
    id: 'personalizados',
    label: 'Personalizados',
    matches: (product) => product.kind === 'personalizado',
  },
];

const CATEGORY_ALIASES: Record<string, CategoryId> = {
  todos: 'todos',
  principais: 'principais',
  placas: 'principais',
  'kit-2': 'kit-2',
  kit2: 'kit-2',
  'kit-3': 'kit-3',
  kit3: 'kit-3',
  'kit-4': 'kit-4',
  kit4: 'kit-4',
  'kit-5': 'kit-5',
  kit5: 'kit-5',
  completo: 'kit-5',
  personalizados: 'personalizados',
  personalizado: 'personalizados',
};

const SORT_OPTIONS: readonly { id: SortId; label: string }[] = [
  { id: 'relevancia', label: 'Mais relevantes' },
  { id: 'menor-preco', label: 'Menor preço' },
  { id: 'maior-preco', label: 'Maior preço' },
  { id: 'nome', label: 'Nome (A–Z)' },
];

function resolveCategory(raw: string | null): CategoryId {
  if (!raw) return 'todos';
  return CATEGORY_ALIASES[normalizeText(raw).replace(/\s+/g, '-')] ?? 'todos';
}

function resolveSort(raw: string | null): SortId {
  const found = SORT_OPTIONS.find((option) => option.id === raw);
  return found?.id ?? 'relevancia';
}

function relevanceRank(product: Product): number {
  if (product.kind === 'placa') return 0;
  if (product.kind === 'kit') return 10 + (product.kitSize ?? 0);
  return 50;
}

function sortProducts(list: readonly Product[], sort: SortId): Product[] {
  const copy = [...list];
  switch (sort) {
    case 'menor-preco':
      copy.sort((a, b) => {
        if (a.price === null && b.price === null) return relevanceRank(a) - relevanceRank(b);
        if (a.price === null) return 1;
        if (b.price === null) return -1;
        return a.price - b.price || relevanceRank(a) - relevanceRank(b);
      });
      break;
    case 'maior-preco':
      copy.sort((a, b) => {
        if (a.price === null && b.price === null) return relevanceRank(a) - relevanceRank(b);
        if (a.price === null) return 1;
        if (b.price === null) return -1;
        return b.price - a.price || relevanceRank(a) - relevanceRank(b);
      });
      break;
    case 'nome':
      copy.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
      break;
    default:
      copy.sort((a, b) => relevanceRank(a) - relevanceRank(b));
  }
  return copy;
}

function categoryCount(category: CategoryOption): number {
  if (category.id === 'todos') return PRODUCT_COUNTS.total;
  return PRODUCTS.filter(category.matches).length;
}

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = resolveCategory(searchParams.get('categoria'));
  const sort = resolveSort(searchParams.get('ordem'));
  const queryParam = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(queryParam);
  const [builderSize, setBuilderSize] = useState<KitSize>(2);

  useEffect(() => {
    setQuery(queryParam);
  }, [queryParam]);

  const updateParams = (changes: Record<string, string | null>) => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        for (const [key, value] of Object.entries(changes)) {
          if (value === null || value === '' || value === 'todos') next.delete(key);
          else next.set(key, value);
        }
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  };

  const activeCategory = CATEGORIES.find((item) => item.id === category) ?? CATEGORIES[0];

  const filtered = useMemo(() => {
    const byCategory = PRODUCTS.filter((product) => activeCategory?.matches(product) ?? true);
    const trimmed = query.trim();
    const byQuery = trimmed
      ? byCategory.filter((product) => productMatchesQuery(product, trimmed))
      : byCategory;
    return sortProducts(byQuery, sort);
  }, [activeCategory, query, sort]);

  const hasActiveFilters = category !== 'todos' || query.trim() !== '' || sort !== 'relevancia';

  const clearAll = () => {
    setQuery('');
    setSearchParams(new URLSearchParams(), { replace: true, preventScrollReset: true });
  };

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `Catálogo de produtos — ${SITE_NAME}`,
      url: `${SITE_URL}/produtos`,
      inLanguage: 'pt-BR',
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: PRODUCTS.length,
        itemListElement: PRODUCTS.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: product.name,
          url: `${SITE_URL}/produto/${product.slug}`,
        })),
      },
    }),
    [],
  );

  const resultsLabel = `${filtered.length} ${pluralize(filtered.length, 'produto encontrado', 'produtos encontrados')}`;

  return (
    <div className={styles.page}>
      <Seo
        title={`Produtos e Kits NFC — Placa Google, WhatsApp, Instagram, PIX | ${SITE_NAME}`}
        description="Explore placas NFC avulsas, 36 kits oficiais de 2 a 5 placas e personalizados. Placa Google, WhatsApp, Instagram, PIX e Wi-Fi com Tecnologia NFC e pedido pelo WhatsApp."
        path="/produtos"
        jsonLd={jsonLd}
      />

      <section className={styles.hero} aria-labelledby="catalog-title">
        <span className={styles.heroGlow} aria-hidden="true" />
        <div className="container">
          <nav className={styles.crumbs} aria-label="Trilha de navegação">
            <Link to="/">Início</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page">Produtos</span>
          </nav>

          <span className="eyebrow">Catálogo completo</span>
          <h1 id="catalog-title" className={styles.heroTitle}>
            Placas, kits e personalizados <span className="textAccent">em um só lugar.</span>
          </h1>
          <p className={styles.heroLead}>
            Encontre a placa certa para cada objetivo do seu negócio: avaliações no Google,
            atendimento no WhatsApp, seguidores no Instagram, pagamentos via Pix ou Wi-Fi sem
            senha. Também dá para montar o seu kit pela combinação exata.
          </p>

          <div className={styles.stats} aria-label="Resumo do catálogo">
            <span className={styles.stat}>
              <strong>{PRODUCT_COUNTS.total}</strong> produtos
            </span>
            <span className={styles.stat}>
              <strong>{PRODUCT_COUNTS.mains}</strong> placas avulsas
            </span>
            <span className={styles.stat}>
              <strong>{PRODUCT_COUNTS.kits}</strong> kits oficiais
            </span>
            <span className={styles.stat}>
              <strong>{PRODUCT_COUNTS.custom}</strong> personalizados
            </span>
          </div>
        </div>
      </section>

      <section className="container" aria-label="Filtros e resultados do catálogo">
        <div className={styles.toolbar}>
          <div className={styles.searchRow}>
            <div className={styles.searchField}>
              <Search size={18} className={styles.searchIcon} aria-hidden="true" />
              <label htmlFor="catalog-search" className="sr-only">
                Buscar produtos por nome, função ou combinação
              </label>
              <input
                id="catalog-search"
                type="search"
                className={styles.searchInput}
                placeholder="Buscar: Google, WhatsApp, kit 3, Pix..."
                value={query}
                onChange={(event) => {
                  const value = event.target.value;
                  setQuery(value);
                  updateParams({ q: value.trim() ? value : null });
                }}
                autoComplete="off"
                enterKeyHint="search"
              />
              {query ? (
                <button
                  type="button"
                  className={styles.searchClear}
                  onClick={() => {
                    setQuery('');
                    updateParams({ q: null });
                  }}
                  aria-label="Limpar busca"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <div className={styles.sortField}>
              <ArrowUpDown size={16} aria-hidden="true" />
              <label htmlFor="catalog-sort" className={styles.sortLabel}>
                Ordenar
              </label>
              <select
                id="catalog-sort"
                className={styles.sortSelect}
                value={sort}
                onChange={(event) => {
                  const value = event.target.value as SortId;
                  updateParams({ ordem: value === 'relevancia' ? null : value });
                }}
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.filters} role="group" aria-label="Filtrar por categoria">
            {CATEGORIES.map((item) => {
              const isActive = item.id === category;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.filter} ${isActive ? styles.filterActive : ''}`.trim()}
                  onClick={() => updateParams({ categoria: item.id === 'todos' ? null : item.id })}
                  aria-pressed={isActive}
                >
                  {item.label}
                  <span className={styles.filterCount} aria-hidden="true">
                    {categoryCount(item)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.resultsHead}>
          <p className={styles.resultsCount} role="status" aria-live="polite">
            <strong>{resultsLabel}</strong>
            {query.trim() ? (
              <>
                {' '}
                para “<strong>{query.trim()}</strong>”
              </>
            ) : null}
            {category !== 'todos' && activeCategory ? (
              <>
                {' '}
                em <strong>{activeCategory.label}</strong>
              </>
            ) : null}
          </p>
          {hasActiveFilters ? (
            <button type="button" className={styles.clearAll} onClick={clearAll}>
              <RotateCcw size={13} aria-hidden="true" />
              Limpar filtros
            </button>
          ) : null}
        </div>

        {filtered.length > 0 ? (
          <div className={styles.grid}>
            {filtered.map((product, index) => (
              <Reveal key={product.slug} delay={(index % 4) * 55}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className={styles.empty} role="status">
            <span className={styles.emptyIcon} aria-hidden="true">
              <SearchX size={26} />
            </span>
            <h2 className={styles.emptyTitle}>Nenhum produto encontrado</h2>
            <p className={styles.emptyText}>
              Não encontramos nada com esses filtros. Tente buscar por “Google”, “WhatsApp”,
              “Instagram”, “Pix”, “Wi-Fi”, “kit 2” ou limpe os filtros para ver o catálogo inteiro.
            </p>
            <div className={styles.emptyActions}>
              <button type="button" className="btn btn--primary btn--sm" onClick={clearAll}>
                <RotateCcw size={15} aria-hidden="true" />
                Limpar filtros
              </button>
              <a
                href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp btn--sm"
              >
                <FaWhatsapp size={16} aria-hidden="true" />
                Perguntar no WhatsApp
              </a>
            </div>
          </div>
        )}

        <div id="montar-kit" className={styles.builder}>
          <Reveal>
            <div className={styles.builderHead}>
              <div>
                <span className="eyebrow">Monte do seu jeito</span>
                <h2 className="sectionTitle">
                  Escolha as placas e encontre a <span className="textAccent">combinação exata.</span>
                </h2>
                <p className={styles.builderLead}>
                  Selecione o tamanho do kit e marque as placas que você quer. O site localiza o
                  kit oficial correspondente entre as 36 combinações — com preço fechado e a mesma
                  especificação premium.
                </p>
              </div>
              <Link to="/produtos?categoria=kit-5" className="btn btn--secondary btn--sm">
                <Layers size={16} aria-hidden="true" />
                Ver Kit Completo
              </Link>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <ComboSelector size={builderSize} onSizeChange={setBuilderSize} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
