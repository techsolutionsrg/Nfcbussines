import type { ReactNode } from 'react';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: 'left' | 'center';
  /** Ação opcional alinhada à direita no desktop (ex.: link "Ver todos"). */
  action?: ReactNode;
  titleId?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  action,
  titleId,
  className = '',
}: SectionHeadingProps) {
  return (
    <header
      className={`${styles.head} ${align === 'center' ? styles.center : ''} ${className}`.trim()}
    >
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 id={titleId} className={`sectionTitle ${styles.title}`}>
          {title}
        </h2>
        {lead ? <p className={`sectionLead ${styles.lead}`}>{lead}</p> : null}
      </div>
      {action ? <div className={styles.action}>{action}</div> : null}
    </header>
  );
}
