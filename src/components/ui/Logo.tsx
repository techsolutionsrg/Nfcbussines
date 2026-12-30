import { Link } from 'react-router-dom';
import styles from './Logo.module.css';
import { SmartImage } from './SmartImage';

interface LogoProps {
  /** Exibe apenas a marca textual, sem o slogan. */
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className = '' }: LogoProps) {
  return (
    <Link
      to="/"
      className={`${styles.logo} ${compact ? styles.compact : ''} ${className}`.trim()}
      aria-label="NFC Bussines — ir para a página inicial"
    >
      <span className={styles.mark} aria-hidden="true">
        <SmartImage imageKey="logo" alt="" loading="eager" fetchPriority="high" />
      </span>
      <span className={styles.wordmark}>
        <span>
          NFC <strong>Bussines</strong>
        </span>
        {!compact ? <span className={styles.tagline}>Tecnologia NFC</span> : null}
      </span>
    </Link>
  );
}
