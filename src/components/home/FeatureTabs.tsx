import {
  ArrowRight,
  Check,
  Download,
  FileText,
  Link2,
  Mail,
  Nfc,
  Phone,
  QrCode,
  Send,
  Share2,
  UserPlus,
  WifiOff,
} from 'lucide-react';
import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import { FEATURES, type FeatureId } from '../../data/features';
import { PartnerBrandIcon } from '../ui/BrandIcon';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import styles from './FeatureTabs.module.css';

function TabIcon({ id }: { id: FeatureId }) {
  switch (id) {
    case 'aproximacao':
      return <Nfc size={18} aria-hidden="true" />;
    case 'qrcode':
      return <QrCode size={18} aria-hidden="true" />;
    case 'offline':
      return <WifiOff size={18} aria-hidden="true" />;
    case 'link':
      return <Link2 size={18} aria-hidden="true" />;
    case 'whatsdirect':
      return <Send size={18} aria-hidden="true" />;
    case 'pdf':
      return <FileText size={18} aria-hidden="true" />;
  }
}

/* -------------------------------------------------------------------------- */
/*  QR Code ilustrativo (decorativo, não escaneável)                          */
/* -------------------------------------------------------------------------- */

const QR_GRID = 21;
const FINDER_ZONES = [
  { row: 0, col: 0 },
  { row: 0, col: 14 },
  { row: 14, col: 0 },
] as const;

type QrCellState = 'dark' | 'light' | 'empty';

function qrCellState(row: number, col: number): QrCellState {
  for (const zone of FINDER_ZONES) {
    const localRow = row - zone.row;
    const localCol = col - zone.col;
    if (localRow >= -1 && localRow <= 7 && localCol >= -1 && localCol <= 7) {
      if (localRow < 0 || localRow > 6 || localCol < 0 || localCol > 6) return 'empty';
      const onBorder =
        localRow === 0 || localRow === 6 || localCol === 0 || localCol === 6;
      const inCenter =
        localRow >= 2 && localRow <= 4 && localCol >= 2 && localCol <= 4;
      return onBorder || inCenter ? 'dark' : 'light';
    }
  }

  // Padrões de temporização (linhas 6 e 6 invertidas) para dar leitura de QR.
  if (row === 6 || col === 6) return (row + col) % 2 === 0 ? 'dark' : 'light';

  const seed = Math.abs(Math.sin(row * 12.9898 + col * 78.233 + 1.7) * 43758.5453);
  return seed % 1 > 0.52 ? 'dark' : 'light';
}

function QrArt({ className = '' }: { className?: string }) {
  const cells: ReactNode[] = [];
  const cellSize = 100 / QR_GRID;

  for (let row = 0; row < QR_GRID; row += 1) {
    for (let col = 0; col < QR_GRID; col += 1) {
      if (qrCellState(row, col) === 'dark') {
        cells.push(
          <rect
            key={`${row}-${col}`}
            x={col * cellSize}
            y={row * cellSize}
            width={cellSize + 0.15}
            height={cellSize + 0.15}
            fill="#111821"
          />,
        );
      }
    }
  }

  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      role="img"
      aria-label="Ilustração de QR Code"
    >
      <rect width="100" height="100" fill="#ffffff" />
      {cells}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Visuais de cada recurso                                                   */
/* -------------------------------------------------------------------------- */

function FeatureVisual({ id }: { id: FeatureId }) {
  if (id === 'aproximacao') {
    return (
      <div className={`${styles.visualMock} ${styles.mockAprox}`} aria-hidden="true">
        <div className={styles.chipCard}>
          <span className={styles.chipIcon}>
            <Nfc size={30} />
          </span>
          <strong>NFC</strong>
          <span>chip integrado</span>
        </div>
        <div className={styles.waveField}>
          <span />
          <span />
          <span />
        </div>
        <div className={styles.phoneMock}>
          <span className={styles.phoneNotch} />
          <div className={styles.phoneScreen}>
            <span className={styles.phoneStatus}>
              <Check size={13} /> NFC detectado
            </span>
            <span className={styles.phoneBrand}>
              <PartnerBrandIcon brand="google" size={24} />
            </span>
            <strong>Placa Google</strong>
            <span className={styles.phoneMuted}>Abrindo avaliação...</span>
            <span className={styles.phoneProgress}>
              <i />
            </span>
          </div>
        </div>
        <span className={styles.mockCaption}>Aproxime a até 5 cm</span>
      </div>
    );
  }

  if (id === 'qrcode') {
    return (
      <div className={`${styles.visualMock} ${styles.mockQr}`} aria-hidden="true">
        <div className={styles.qrCard}>
          <div className={styles.qrFrame}>
            <QrArt className={styles.qrSvg} />
            <span className={styles.qrLogo}>N</span>
          </div>
          <span className={styles.qrLabel}>
            <QrCode size={13} /> QR Code exclusivo
          </span>
        </div>
        <div className={styles.linkPreview}>
          <span className={styles.linkPreviewLabel}>Seu perfil</span>
          <span className={styles.linkPreviewUrl}>nfcbussines.com/seu-negocio</span>
          <span className={styles.linkPreviewRow}>
            <PartnerBrandIcon brand="instagram" size={17} />
            <PartnerBrandIcon brand="whatsapp" size={17} />
            <PartnerBrandIcon brand="pix" size={17} />
            <PartnerBrandIcon brand="wifi" size={17} />
          </span>
        </div>
      </div>
    );
  }

  if (id === 'offline') {
    return (
      <div className={`${styles.visualMock} ${styles.mockOffline}`} aria-hidden="true">
        <div className={styles.contactCard}>
          <div className={styles.contactTop}>
            <span className={styles.avatar}>NB</span>
            <div>
              <strong>Seu Nome</strong>
              <span>Seu Negócio</span>
            </div>
            <span className={styles.offlinePill}>
              <WifiOff size={12} /> Offline
            </span>
          </div>
          <ul className={styles.contactLines}>
            <li>
              <Mail size={15} /> contato@seunegocio.com.br
            </li>
            <li>
              <Phone size={15} /> (51) 9 9999-0000
            </li>
            <li>
              <Link2 size={15} /> nfcbussines.com/seu-negocio
            </li>
          </ul>
          <span className={styles.savedToast}>
            <Check size={14} /> Contato salvo na agenda
          </span>
        </div>
        <span className={styles.mockCaption}>
          Funciona sem internet, em qualquer lugar
        </span>
      </div>
    );
  }

  if (id === 'link') {
    return (
      <div className={`${styles.visualMock} ${styles.mockLink}`} aria-hidden="true">
        <div className={styles.browserBar}>
          <span className={styles.browserDots}>
            <i />
            <i />
            <i />
          </span>
          <span className={styles.browserUrl}>
            <Link2 size={13} /> nfcbussines.com/seu-negocio
          </span>
        </div>
        <div className={styles.profileMock}>
          <span className={styles.avatar}>NB</span>
          <strong>@seunegocio</strong>
          <span className={styles.profileBio}>Sua marca em um só link.</span>
          <div className={styles.profileChips}>
            <span>
              <PartnerBrandIcon brand="instagram" size={15} /> Instagram
            </span>
            <span>
              <FaWhatsapp size={15} color="#25D366" /> WhatsApp
            </span>
            <span>
              <PartnerBrandIcon brand="pix" size={15} /> Pix
            </span>
          </div>
        </div>
        <span className={styles.shareBadge}>
          <Share2 size={14} /> Link na bio
        </span>
      </div>
    );
  }

  if (id === 'whatsdirect') {
    return (
      <div className={`${styles.visualMock} ${styles.mockChat}`} aria-hidden="true">
        <div className={styles.chatBubbleOut}>
          <span>Olá! Aqui está meu cartão NFC 👋</span>
          <small>enviado agora</small>
        </div>
        <div className={styles.chatCard}>
          <span className={styles.avatar}>NB</span>
          <div>
            <strong>Seu Nome</strong>
            <span>Seu Negócio • NFC Bussines</span>
          </div>
          <span className={styles.chatSave}>
            <UserPlus size={14} /> Salvar
          </span>
        </div>
        <div className={styles.chatBubbleIn}>
          <span>Recebido! Já salvei seu contato.</span>
        </div>
        <span className={styles.mockCaption}>Seu cliente fica com seu contato</span>
      </div>
    );
  }

  return (
    <div className={`${styles.visualMock} ${styles.mockPdf}`} aria-hidden="true">
      <div className={styles.pdfSheet}>
        <div className={styles.pdfHeader}>
          <span className={styles.pdfBadge}>PDF</span>
          <div>
            <strong>Cartão NFC Bussines</strong>
            <span>perfil-seu-negocio.pdf</span>
          </div>
        </div>
        <div className={styles.pdfBody}>
          <span className={styles.avatar}>NB</span>
          <div className={styles.pdfLines}>
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className={styles.pdfFooter}>
          <PartnerBrandIcon brand="whatsapp" size={16} />
          <PartnerBrandIcon brand="instagram" size={16} />
          <PartnerBrandIcon brand="pix" size={16} />
          <span className={styles.pdfSize}>1 página • pronto para enviar</span>
        </div>
      </div>
      <div className={styles.downloadPill}>
        <Download size={15} /> Baixar PDF
      </div>
      <span className={styles.mockCaption}>Compartilhe o arquivo mesmo off-line</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Componente principal                                                      */
/* -------------------------------------------------------------------------- */

export function FeatureTabs() {
  const [activeId, setActiveId] = useState<FeatureId>(FEATURES[0]?.id ?? 'aproximacao');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIndex = FEATURES.findIndex((feature) => feature.id === activeId);
  const activeFeature = FEATURES[activeIndex] ?? FEATURES[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % FEATURES.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + FEATURES.length) % FEATURES.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = FEATURES.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    const nextFeature = FEATURES[nextIndex];
    if (!nextFeature) return;
    setActiveId(nextFeature.id);
    tabRefs.current[nextIndex]?.focus();
  };

  if (!activeFeature) return null;

  return (
    <section className={styles.section} aria-labelledby="features-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Seis recursos inteligentes"
            titleId="features-title"
            title={
              <>
                Muito além de um cartão.{' '}
                <span className="textAccent">Uma conexão completa.</span>
              </>
            }
            lead="Toque em cada recurso e descubra o que a Tecnologia NFC da NFC Bussines coloca nas suas mãos — e no celular dos seus clientes."
          />
        </Reveal>

        <Reveal delay={100}>
          <div
            className={`${styles.tabList} noScrollbar`}
            role="tablist"
            aria-label="Recursos das placas NFC"
          >
            {FEATURES.map((feature, index) => {
              const selected = feature.id === activeId;
              return (
                <button
                  key={feature.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`feature-tab-${feature.id}`}
                  aria-selected={selected}
                  aria-controls={`feature-panel-${feature.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={`${styles.tab} ${selected ? styles.tabActive : ''}`.trim()}
                  onClick={() => setActiveId(feature.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <TabIcon id={feature.id} />
                  {feature.tabLabel}
                </button>
              );
            })}
          </div>

          <div
            key={activeFeature.id}
            className={styles.panel}
            id={`feature-panel-${activeFeature.id}`}
            role="tabpanel"
            aria-labelledby={`feature-tab-${activeFeature.id}`}
            tabIndex={0}
            style={{ '--feature-accent': activeFeature.accent } as CSSProperties}
          >
            <div className={styles.panelCopy}>
              <span className={styles.featureIcon}>
                <TabIcon id={activeFeature.id} />
              </span>
              <span className={styles.featureStep}>
                Recurso 0{activeIndex + 1} / 0{FEATURES.length}
              </span>
              <h3 className={styles.panelTitle}>{activeFeature.title}</h3>
              <p className={styles.panelDescription}>{activeFeature.description}</p>

              <ul className={styles.pointList}>
                {activeFeature.points.map((point) => (
                  <li key={point}>
                    <span className={styles.pointCheck} aria-hidden="true">
                      <Check size={13} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <Link to="/produtos" className={styles.panelLink}>
                Escolher minha placa
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className={styles.visualArea}>
              <FeatureVisual id={activeFeature.id} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
