import { ArrowRight, Check, CheckCircle2, Layers, Plus, ShoppingBag } from 'lucide-react';
import { useEffect, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import {
  COMPONENTS,
  KIT_TIERS,
  componentLabel,
  getComponentOptionsForKit,
  getKitByComponents,
  type ComponentKey,
  type KitSize,
} from '../../data/products';
import { formatBRL, pluralize } from '../../lib/format';
import { ComponentIcon } from '../ui/BrandIcon';
import { SmartImage } from '../ui/SmartImage';
import styles from './ComboSelector.module.css';

interface ComboSelectorProps {
  size: KitSize;
  onSizeChange: (size: KitSize) => void;
  className?: string;
}

/**
 * Seletor de combinação exata dos kits oficiais.
 * As opções e a ordem canônica vêm de products.ts, garantindo que qualquer
 * seleção válida encontre o produto correspondente (10 / 20 / 5 / 1 combos).
 */
export function ComboSelector({ size, onSizeChange, className = '' }: ComboSelectorProps) {
  const { addItem, openCart } = useCart();
  const [selected, setSelected] = useState<ComponentKey[]>(() =>
    size === 5 ? [...getComponentOptionsForKit(5)] : [],
  );
  const [limitWarning, setLimitWarning] = useState(false);

  useEffect(() => {
    setSelected(size === 5 ? [...getComponentOptionsForKit(5)] : []);
    setLimitWarning(false);
  }, [size]);

  const options = getComponentOptionsForKit(size);
  const activeKeys: ComponentKey[] =
    size === 5 ? [...options] : options.filter((key) => selected.includes(key));
  const isComplete = activeKeys.length === size;
  const missing = size - activeKeys.length;
  const match = isComplete ? getKitByComponents(size, activeKeys) : undefined;

  const toggleOption = (key: ComponentKey) => {
    if (size === 5) return;

    if (activeKeys.includes(key)) {
      setSelected(activeKeys.filter((item) => item !== key));
      setLimitWarning(false);
      return;
    }

    if (activeKeys.length >= size) {
      setLimitWarning(true);
      return;
    }

    const nextKeys = options.filter((item) => activeKeys.includes(item) || item === key);
    setSelected(nextKeys);
    setLimitWarning(false);
  };

  const handleAdd = () => {
    if (!match) return;
    addItem({ productSlug: match.slug, quantity: 1 });
    openCart();
  };

  const helperText = limitWarning
    ? `Você já escolheu ${size} placas. Toque em uma opção selecionada para removê-la e trocar.`
    : isComplete
      ? size === 5
        ? 'O Kit Completo já inclui as cinco placas oficiais.'
        : 'Combinação completa! Confira o resultado abaixo.'
      : `Escolha mais ${missing} ${pluralize(missing, 'placa', 'placas')} para montar seu Kit ${size}.`;

  return (
    <div className={`${styles.selector} ${className}`.trim()}>
      <div className={styles.sizeTabs} role="group" aria-label="Tamanho do kit">
        {KIT_TIERS.map((tier) => {
          const isActive = tier.size === size;
          return (
            <button
              key={tier.size}
              type="button"
              className={`${styles.sizeTab} ${isActive ? styles.sizeTabActive : ''}`.trim()}
              onClick={() => onSizeChange(tier.size)}
              aria-pressed={isActive}
            >
              <strong>Kit {tier.size}</strong>
              <small>
                {tier.combinationsCount} {tier.combinationsCount === 1 ? 'combo' : 'combos'}
              </small>
            </button>
          );
        })}
      </div>

      <div className={styles.optionsHead}>
        <h4 className={styles.optionsTitle}>Monte seu Kit {size} placas</h4>
        <span
          className={`${styles.selectionCounter} ${isComplete ? styles.selectionCounterFull : ''}`.trim()}
          aria-label={`${activeKeys.length} de ${size} placas selecionadas`}
        >
          {activeKeys.length}/{size}
        </span>
      </div>

      <div className={styles.options} role="group" aria-label={`Placas disponíveis para o Kit ${size}`}>
        {options.map((key) => {
          const isSelected = activeKeys.includes(key);
          const info = COMPONENTS[key];
          const label = componentLabel(key, size);
          return (
            <button
              key={key}
              type="button"
              className={`${styles.option} ${isSelected ? styles.optionSelected : ''}`.trim()}
              onClick={() => toggleOption(key)}
              aria-pressed={isSelected}
              disabled={size === 5}
              title={
                key === 'google-azul' && size === 2
                  ? 'Google azul ou preto: você define a cor no pedido'
                  : info.description
              }
            >
              <span className={styles.optionIcon} aria-hidden="true">
                <ComponentIcon component={key} size={19} />
              </span>
              <span className={styles.optionLabel}>{label}</span>
              <span
                className={styles.optionDot}
                style={{
                  background: info.gradient ?? info.color,
                  ...(key === 'google-preto' ? { borderColor: 'rgba(255,255,255,0.45)' } : {}),
                } as CSSProperties}
                aria-hidden="true"
              />
              <span className={styles.optionCheck} aria-hidden="true">
                {isSelected ? <Check size={13} strokeWidth={3} /> : <Plus size={13} />}
              </span>
            </button>
          );
        })}
      </div>

      <p
        className={`${styles.helper} ${limitWarning ? styles.helperWarning : ''}`.trim()}
        aria-live="polite"
      >
        {helperText}
      </p>

      <div
        className={`${styles.result} ${match ? styles.resultMatched : ''}`.trim()}
        aria-live="polite"
      >
        {match ? (
          <>
            <div className={styles.resultMedia}>
              <SmartImage
                imageKey={match.image}
                alt={`${match.name} — combo oficial NFC Bussines`}
                width={252}
                height={189}
              />
            </div>
            <div className={styles.resultInfo}>
              <span className={styles.resultKicker}>
                <CheckCircle2 size={13} aria-hidden="true" />
                Combinação encontrada
              </span>
              <h5 className={styles.resultName}>{match.name}</h5>
              <div className={styles.resultMeta}>
                <span className={styles.resultPrice}>{formatBRL(match.price ?? 0)}</span>
                <span className={styles.resultPerPlate}>
                  {formatBRL((match.price ?? 0) / size)} por placa
                </span>
              </div>
              <div className={styles.resultActions}>
                <Link to={`/produto/${match.slug}`} className="btn btn--primary btn--sm">
                  Ver detalhes
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <button type="button" className="btn btn--secondary btn--sm" onClick={handleAdd}>
                  <ShoppingBag size={14} aria-hidden="true" />
                  Adicionar
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className={styles.placeholder}>
            <span className={styles.placeholderIcon} aria-hidden="true">
              <Layers size={22} />
            </span>
            <div className={styles.placeholderText}>
              <strong>Seu combo aparece aqui</strong>
              <span>
                Faltam {missing} {pluralize(missing, 'placa', 'placas')}. O Kit {size} custa{' '}
                {formatBRL(KIT_TIERS.find((tier) => tier.size === size)?.price ?? 0)}.
              </span>
            </div>
            <div className={styles.progress} aria-hidden="true">
              {Array.from({ length: size }, (_, index) => (
                <span
                  key={index}
                  className={index < activeKeys.length ? styles.progressOn : undefined}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
