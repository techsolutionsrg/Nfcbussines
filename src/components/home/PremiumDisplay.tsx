import { ArrowRight, BadgeCheck, Gem, Layers, Nfc, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../ui/Reveal';
import { SmartImage } from '../ui/SmartImage';
import styles from './PremiumDisplay.module.css';

const DISPLAY_FEATURES = [
  {
    icon: Gem,
    title: 'Acabamento em resina',
    text: 'Peça premium, com brilho e profundidade que valorizam a sua marca.',
  },
  {
    icon: Nfc,
    title: 'Chip NFC embutido',
    text: 'Aproximação de até 5 cm, sem aplicativo, em Android e iPhone.',
  },
  {
    icon: Layers,
    title: 'Perfil completo',
    text: 'Redes sociais, Pix, catálogo, WhatsApp e o que mais precisar em um só destino.',
  },
  {
    icon: PenTool,
    title: 'Arte aprovada por você',
    text: 'Os designers enviam uma prévia e só produzem depois do seu “ok”.',
  },
] as const;

export function PremiumDisplay() {
  return (
    <section className={styles.section} aria-labelledby="display-title">
      <div className={`container ${styles.layout}`}>
        <Reveal>
          <div className={styles.visual}>
            <span className={styles.visualGlow} aria-hidden="true" />
            <div className={styles.mainFrame}>
              <SmartImage
                imageKey="combo"
                alt="Display 100% Personalizado NFC Bussines com placas em resina de Google, Instagram e Pix"
                width={1200}
                height={900}
              />
              <span className={styles.mainTag}>
                <BadgeCheck size={13} aria-hidden="true" />
                Display 100% Personalizado
              </span>
            </div>
            <div className={styles.floatCard} aria-hidden="true">
              <span className={styles.floatIcon}>
                <Gem size={19} />
              </span>
              <div>
                <strong>Resina premium</strong>
                <span>Feito sob medida para o seu negócio</span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className={styles.copy}>
            <span className="eyebrow">Display 100% Personalizado</span>
            <h2 id="display-title" className="sectionTitle">
              Um display que parece <span className="textAccent">feito para você</span> — porque
              foi.
            </h2>
            <p className={styles.lead}>
              O Display 100% Personalizado é para marcas que querem sair do comum: acabamento
              premium em resina, chip NFC embutido e conexão a um perfil completo com redes
              sociais, Pix, catálogo e muito mais.
            </p>

            <div className={styles.featureGrid}>
              {DISPLAY_FEATURES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className={styles.feature}>
                    <span className={styles.featureIcon} aria-hidden="true">
                      <Icon size={17} />
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.text}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className={styles.actions}>
              <Link
                to="/produto/display-resina-personalizado"
                className="btn btn--primary btn--lg"
              >
                Conhecer o display
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link
                to="/produtos?categoria=personalizados"
                className="btn btn--secondary btn--lg"
              >
                Ver todos os personalizados
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
