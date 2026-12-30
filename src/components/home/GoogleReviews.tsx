import { ArrowRight, Info, Nfc, QrCode, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../ui/Reveal';
import { SmartImage } from '../ui/SmartImage';
import styles from './GoogleReviews.module.css';

const REVIEW_STEPS = ['Cliente aproxima o celular', 'Avaliação abre no Google', 'Ele dá as estrelas'];

export function GoogleReviews() {
  return (
    <section className={styles.section} aria-labelledby="reviews-title">
      <div className={`container ${styles.layout}`}>
        <Reveal>
          <div className={styles.intro}>
            <span className="eyebrow">Reputação no piloto automático</span>
            <h2 id="reviews-title" className="sectionTitle">
              Gere avaliações no <span className="textAccent">Google</span> sem precisar pedir.
            </h2>
            <p className={styles.lead}>
              Cliente satisfeito é o melhor vendedor do seu negócio. Com a Placa Google, basta um
              toque — ou uma leitura de QR Code — para ele abrir a página de avaliação da sua
              empresa e deixar as estrelas em segundos.
            </p>

            <span className={styles.stars} aria-label="Avaliação cinco estrelas">
              {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} size={16} fill="currentColor" aria-hidden="true" />
              ))}
              <span>Mais estrelas, mais confiança</span>
            </span>

            <div className={styles.actions}>
              <Link to="/produto/placa-google" className="btn btn--primary btn--lg">
                Quero a Placa Google
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link to="/produtos?categoria=principais" className="btn btn--secondary btn--lg">
                Ver todas as placas
              </Link>
            </div>

            <p className={styles.note}>
              <Info size={14} aria-hidden="true" />
              A Placa Google está disponível em Google Azul ou Google Preto. Você escolhe a cor na
              página do produto ou anota na sacola.
            </p>
          </div>
        </Reveal>

        <div className={styles.options}>
          <Reveal delay={80}>
            <article className={styles.option}>
              <div className={styles.optionMedia}>
                <SmartImage
                  imageKey="google"
                  alt="Placa NFC Google azul com cinco estrelas e QR Code para avaliação"
                  width={1200}
                  height={750}
                />
                <span className={styles.optionBadge}>
                  <Nfc size={13} aria-hidden="true" />
                  Opção 1 • Aproximação NFC
                </span>
              </div>
              <div className={styles.optionBody}>
                <h3 className={styles.optionTitle}>Um toque e a avaliação abre</h3>
                <p className={styles.optionText}>
                  O chip NFC integrado abre a página de avaliação do Google com o celular a até
                  5 cm da placa, sem aplicativo e sem digitar nada.
                </p>
                <ol className={styles.steps}>
                  {REVIEW_STEPS.map((step, index) => (
                    <li key={step}>
                      <span className={styles.stepDot} aria-hidden="true">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
                <Link to="/produto/placa-google" className={styles.optionLink}>
                  Ver a Placa Google
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>

          <Reveal delay={160}>
            <article className={styles.option}>
              <div className={styles.optionMedia}>
                <SmartImage
                  imageKey="combo"
                  alt="Placas NFC Google em um combo com QR Code visível para avaliação"
                  width={1200}
                  height={750}
                />
                <span className={styles.optionBadge}>
                  <QrCode size={13} aria-hidden="true" />
                  Opção 2 • QR Code
                </span>
              </div>
              <div className={styles.optionBody}>
                <h3 className={styles.optionTitle}>Aponte a câmera e avalie</h3>
                <p className={styles.optionText}>
                  Quem prefere escanear tem o QR Code impresso na própria placa. Funciona em
                  qualquer celular com câmera, inclusive em aparelhos sem leitura NFC.
                </p>
                <ol className={styles.steps}>
                  {['Cliente abre a câmera', 'Aponta para o QR Code', 'Avaliação abre no Google'].map(
                    (step, index) => (
                      <li key={step}>
                        <span className={styles.stepDot} aria-hidden="true">
                          {index + 1}
                        </span>
                        {step}
                      </li>
                    ),
                  )}
                </ol>
                <Link to="/produto/placa-google" className={styles.optionLink}>
                  Ver a Placa Google
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
