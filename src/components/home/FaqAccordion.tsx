import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { Reveal } from '../ui/Reveal';
import styles from './FaqAccordion.module.css';

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: readonly FaqEntry[];
  whatsappUrl: string;
  whatsappNumberLabel: string;
}

export function FaqAccordion({ items, whatsappUrl, whatsappNumberLabel }: FaqAccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(() =>
    items[0] ? [items[0].id] : [],
  );

  const toggle = (id: string) => {
    setOpenIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.side}>
          <Reveal>
            <span className="eyebrow">Perguntas frequentes</span>
            <h2 id="faq-title" className="sectionTitle">
              Tudo o que você precisa saber <span className="textAccent">antes de aproximar.</span>
            </h2>
            <p className={styles.lead}>
              Reunimos as dúvidas mais comuns sobre as placas NFC, os kits, a personalização e o
              pedido. Se ficar alguma pergunta, fale com a gente pelo WhatsApp.
            </p>

            <div className={styles.helpCard}>
              <strong className={styles.helpTitle}>
                <FaWhatsapp size={19} aria-hidden="true" />
                Ainda com dúvida?
              </strong>
              <p className={styles.helpText}>
                Fale direto com a equipe da NFC Bussines pelo WhatsApp {whatsappNumberLabel} e
                receba orientação para escolher a placa ideal.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp btn--sm"
              >
                <FaWhatsapp size={17} aria-hidden="true" />
                Falar no WhatsApp
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className={styles.list}>
            {items.map((item) => {
              const isOpen = openIds.includes(item.id);
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;
              return (
                <div
                  key={item.id}
                  className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`.trim()}
                >
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      className={styles.questionButton}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(item.id)}
                    >
                      <span>{item.question}</span>
                      <span className={styles.questionIcon} aria-hidden="true">
                        <ChevronDown size={17} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={styles.answerWrap}
                  >
                    <div className={styles.answerInner}>
                      <p className={styles.answer}>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
