import { ArrowRight, ExternalLink, Info, Play, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { FaYoutube } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { VIDEO_SHORT } from '../../config/site';
import { SmartImage } from '../ui/SmartImage';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import styles from './VideoShort.module.css';

const STEPS = [
  {
    number: '01',
    title: 'Aproxime o celular',
    text: 'A até 5 cm da placa. Sem aplicativo, sem cadastro e sem complicação.',
  },
  {
    number: '02',
    title: 'O conteúdo abre na hora',
    text: 'WhatsApp, Instagram, Pix, avaliação no Google ou Wi-Fi: você escolhe o destino.',
  },
  {
    number: '03',
    title: 'Seu cliente age',
    text: 'Avalia, conversa, segue, paga ou conecta. Tudo em poucos segundos.',
  },
] as const;

const LOAD_TIMEOUT_MS = 6500;

export function VideoShort() {
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    if (!playing || loaded) return;
    const timer = window.setTimeout(() => {
      setFailed(true);
      setPlaying(false);
    }, LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [playing, loaded]);

  const handlePlay = () => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setOffline(true);
      setFailed(true);
      return;
    }
    setOffline(false);
    setFailed(false);
    setLoaded(false);
    setPlaying(true);
  };

  const handleStop = () => {
    setPlaying(false);
    setLoaded(false);
    setFailed(false);
  };

  return (
    <section className={styles.section} aria-labelledby="video-title">
      <div className={`container ${styles.layout}`}>
        <Reveal>
          <SectionHeading
            eyebrow="Veja na prática"
            titleId="video-title"
            title={
              <>
                Aproximou. Abriu. <span className="textAccent">Conectou.</span>
              </>
            }
            lead="Em poucos segundos, veja como a placa NFC da NFC Bussines transforma o celular do seu cliente em uma porta de entrada para o seu negócio."
          />

          <ol className={styles.steps}>
            {STEPS.map((step) => (
              <li key={step.number} className={styles.step}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {step.number}
                </span>
                <div>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </div>
              </li>
            ))}
          </ol>

          <div className={styles.actions}>
            <Link to="/produtos" className="btn btn--primary btn--lg">
              Quero uma placa assim
              <ArrowRight aria-hidden="true" />
            </Link>
            <a
              className="btn btn--secondary btn--lg"
              href={VIDEO_SHORT.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube aria-hidden="true" size={21} style={{ color: '#ff3b3b' }} />
              Abrir no YouTube
            </a>
          </div>

          <p className={styles.privacyNote}>
            <Info size={14} aria-hidden="true" />
            O player do YouTube só é carregado depois que você clica em assistir. Se o
            iframe for bloqueado, o link direto continua disponível.
          </p>
        </Reveal>

        <Reveal delay={140}>
          <div className={styles.playerWrap}>
            <span className={styles.playerGlow} aria-hidden="true" />
            <div className={styles.phone}>
              <div className={styles.phoneFrame}>
                {playing && !failed ? (
                  <>
                    <iframe
                      className={styles.iframe}
                      src={VIDEO_SHORT.embedUrl}
                      title="Vídeo oficial da NFC Bussines no YouTube Shorts"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      onLoad={() => setLoaded(true)}
                    />
                    {!loaded ? (
                      <div className={styles.loading} role="status">
                        <span className={styles.spinner} aria-hidden="true" />
                        Carregando vídeo...
                      </div>
                    ) : null}
                  </>
                ) : (
                  <div className={styles.poster}>
                    <SmartImage
                      imageKey="combo"
                      alt=""
                      className={styles.posterImage}
                      width={1200}
                      height={896}
                    />
                    <span className={styles.posterOverlay} aria-hidden="true" />
                    <div className={styles.posterContent}>
                      <span className={styles.shortPill}>
                        <FaYoutube aria-hidden="true" size={15} />
                        Short oficial
                      </span>
                      <p className={styles.posterTitle}>Veja a placa NFC em ação</p>
                      {failed ? (
                        <p className={styles.fallbackText} role="status">
                          {offline
                            ? 'Você parece estar sem internet. '
                            : 'O player do YouTube não carregou por aqui. '}
                          <a
                            href={VIDEO_SHORT.watchUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Assista no YouTube
                          </a>
                          .
                        </p>
                      ) : null}
                      <button
                        type="button"
                        className={styles.playButton}
                        onClick={handlePlay}
                        aria-label="Assistir ao vídeo oficial da NFC Bussines no YouTube"
                      >
                        <Play aria-hidden="true" fill="currentColor" />
                      </button>
                      <span className={styles.playHint}>
                        {failed ? 'Tentar carregar novamente' : 'Toque para assistir'}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className={styles.frameFooter}>
                <span>Vídeo oficial • YouTube Shorts</span>
                {playing && !failed ? (
                  <button type="button" onClick={handleStop}>
                    <RotateCcw size={13} aria-hidden="true" />
                    Fechar player
                  </button>
                ) : (
                  <a href={VIDEO_SHORT.watchUrl} target="_blank" rel="noopener noreferrer">
                    Abrir no YouTube
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
