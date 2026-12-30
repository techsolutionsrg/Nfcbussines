import type { ComponentKey } from './products';

/* -------------------------------------------------------------------------- */
/*  Marcas parceiras / integrações                                            */
/* -------------------------------------------------------------------------- */

export type PartnerBrandId =
  | 'google'
  | 'whatsapp'
  | 'instagram'
  | 'pix'
  | 'wifi'
  | 'tiktok'
  | 'facebook'
  | 'youtube';

export interface PartnerBrand {
  id: PartnerBrandId;
  name: string;
  color: string;
}

export const PARTNER_BRANDS: readonly PartnerBrand[] = [
  { id: 'google', name: 'Google', color: '#4285F4' },
  { id: 'whatsapp', name: 'WhatsApp', color: '#25D366' },
  { id: 'instagram', name: 'Instagram', color: '#E1306C' },
  { id: 'pix', name: 'Pix', color: '#32BCAD' },
  { id: 'wifi', name: 'Wi-Fi', color: '#38A3E8' },
  { id: 'tiktok', name: 'TikTok', color: '#f4f6f9' },
  { id: 'facebook', name: 'Facebook', color: '#1877F2' },
  { id: 'youtube', name: 'YouTube', color: '#FF0033' },
];

/* -------------------------------------------------------------------------- */
/*  Casos de uso                                                              */
/* -------------------------------------------------------------------------- */

export interface UseCase {
  id: string;
  componentKey: ComponentKey;
  eyebrow: string;
  title: string;
  scenario: string;
  idealFor: string;
  productSlug: string;
  /** Classe visual do bento (tamanho no grid). */
  size: 'wide' | 'regular';
}

export const USE_CASES: readonly UseCase[] = [
  {
    id: 'google',
    componentKey: 'google-azul',
    eyebrow: 'Reputação',
    title: 'Google',
    scenario:
      'Cliente satisfeito na mesa ou no balcão? Um toque abre a página de avaliação da sua empresa. Ele avalia em segundos e sua reputação cresce sem você precisar pedir.',
    idealFor: 'Restaurantes, clínicas, salões, oficinas e lojas',
    productSlug: 'placa-google',
    size: 'wide',
  },
  {
    id: 'whatsapp',
    componentKey: 'whatsapp',
    eyebrow: 'Atendimento',
    title: 'WhatsApp',
    scenario:
      'O cliente aproxima o celular e a conversa abre com uma mensagem pronta. Sem salvar número, sem procurar o contato, sem perder a venda por demora no atendimento.',
    idealFor: 'Pedidos, reservas, orçamentos e suporte',
    productSlug: 'placa-whatsapp',
    size: 'wide',
  },
  {
    id: 'instagram',
    componentKey: 'instagram',
    eyebrow: 'Vitrine',
    title: 'Instagram',
    scenario:
      'Transforme visitantes em seguidores. Um toque leva direto ao seu perfil ou ao link da bio, sem ninguém precisar digitar o @.',
    idealFor: 'Lojas, estúdios, marcas pessoais e negócios locais',
    productSlug: 'placa-instagram',
    size: 'regular',
  },
  {
    id: 'pix',
    componentKey: 'pix',
    eyebrow: 'Pagamento',
    title: 'PIX',
    scenario:
      'Na hora de pagar, aproximou e pronto. O cliente vai direto para o Pix, sem pedir chave e sem copiar e colar código.',
    idealFor: 'Caixas, mesas, feiras, delivery e prestadores de serviço',
    productSlug: 'placa-pix',
    size: 'regular',
  },
  {
    id: 'wifi',
    componentKey: 'wifi',
    eyebrow: 'Experiência',
    title: 'Wi-Fi',
    scenario:
      'Chega de ditar senha. O cliente aproxima o celular ou lê o QR Code e se conecta à sua rede na hora.',
    idealFor: 'Cafés, bares, clínicas, salões, hotéis e espaços de espera',
    productSlug: 'placa-wifi',
    size: 'regular',
  },
];

/* -------------------------------------------------------------------------- */
/*  Personalizados                                                            */
/* -------------------------------------------------------------------------- */

export interface CustomStep {
  number: string;
  title: string;
  description: string;
}

export const CUSTOM_STEPS: readonly CustomStep[] = [
  {
    number: '01',
    title: 'Você compra',
    description: 'Escolhe o formato personalizado e adiciona à sacola.',
  },
  {
    number: '02',
    title: 'Nós criamos',
    description:
      'Após a compra, o time de designers envia uma prévia da arte para a sua aprovação.',
  },
  {
    number: '03',
    title: 'Você aprova',
    description: 'Ajustamos os detalhes até o visual ficar com a sua cara.',
  },
  {
    number: '04',
    title: 'Produção e entrega',
    description: 'Só depois do seu “ok” a produção começa. Combinamos tudo pelo WhatsApp.',
  },
];

export const CUSTOM_GALLERY = [
  {
    image: 'combo' as const,
    caption: 'Kits com a sua identidade',
    alt: 'Placas NFC Bussines de Google, Instagram e Pix personalizadas lado a lado',
  },
  {
    image: 'instagram' as const,
    caption: 'Redes sociais em destaque',
    alt: 'Placa NFC Instagram com QR Code e acabamento em degradê',
  },
  {
    image: 'whatsapp' as const,
    caption: 'Atendimento a um toque',
    alt: 'Placa NFC WhatsApp com QR Code e ícone de aproximação',
  },
  {
    image: 'wifi' as const,
    caption: 'Conexão sem senha',
    alt: 'Placa NFC Wi-Fi com QR Code para conexão rápida',
  },
];

/* -------------------------------------------------------------------------- */
/*  Micro informações / carrossel automático                                  */
/* -------------------------------------------------------------------------- */

export interface MicroSlide {
  image: 'google' | 'whatsapp' | 'instagram' | 'pix' | 'wifi';
  title: string;
  caption: string;
  alt: string;
}

export const MICRO_SLIDES: readonly MicroSlide[] = [
  {
    image: 'google',
    title: 'Placa Google',
    caption: 'Mais avaliações com um toque ou QR Code.',
    alt: 'Placa NFC Google com cinco estrelas e QR Code sobre uma mesa',
  },
  {
    image: 'whatsapp',
    title: 'Placa WhatsApp',
    caption: 'Conversa aberta sem salvar número.',
    alt: 'Placa NFC WhatsApp com QR Code e chamada para atendimento',
  },
  {
    image: 'instagram',
    title: 'Placa Instagram',
    caption: 'Seu perfil em destaque no balcão.',
    alt: 'Placa NFC Instagram com QR Code e ícones de redes sociais',
  },
  {
    image: 'pix',
    title: 'Placa Pix',
    caption: 'Pagamento rápido, sem pedir chave.',
    alt: 'Placa NFC Pix com QR Code para pagamento instantâneo',
  },
  {
    image: 'wifi',
    title: 'Placa Wi-Fi',
    caption: 'Conexão automática, sem ditar senha.',
    alt: 'Placa NFC Wi-Fi com QR Code para acesso à rede',
  },
];

/* -------------------------------------------------------------------------- */
/*  Para empresas                                                             */
/* -------------------------------------------------------------------------- */

export interface EnterpriseSegment {
  id: string;
  title: string;
  description: string;
  tags: readonly string[];
  accent: string;
}

export const ENTERPRISE_SEGMENTS: readonly EnterpriseSegment[] = [
  {
    id: 'gastronomia',
    title: 'Restaurantes, bares e cafés',
    description:
      'Na mesa, na entrada ou no caixa: Wi-Fi sem senha, Pix na hora de pagar e Google para multiplicar avaliações.',
    tags: ['Wi-Fi', 'Pix', 'Google'],
    accent: '#ff6a00',
  },
  {
    id: 'saude',
    title: 'Clínicas e consultórios',
    description:
      'Facilite o contato pelo WhatsApp, incentive avaliações no Google e conecte pacientes ao Wi-Fi da recepção.',
    tags: ['Google', 'WhatsApp', 'Wi-Fi'],
    accent: '#32BCAD',
  },
  {
    id: 'beleza',
    title: 'Salões e estúdios',
    description:
      'Leve clientes ao Instagram, receba agendamentos pelo WhatsApp e cobre pelo Pix sem complicação.',
    tags: ['Instagram', 'WhatsApp', 'Pix'],
    accent: '#e879b9',
  },
  {
    id: 'varejo',
    title: 'Lojas e franquias',
    description:
      'Padronize a experiência em cada unidade com placas personalizadas com a identidade da sua marca.',
    tags: ['Personalizado', 'Pix', 'Instagram'],
    accent: '#4285F4',
  },
  {
    id: 'hotelaria',
    title: 'Hotéis e pousadas',
    description:
      'Wi-Fi nos quartos e áreas comuns, avaliações no Google e contato direto com a recepção pelo WhatsApp.',
    tags: ['Wi-Fi', 'Google', 'WhatsApp'],
    accent: '#5bd6a0',
  },
  {
    id: 'eventos',
    title: 'Eventos e corporativo',
    description:
      'Cartões NFC personalizados para networking, credenciamento e captura de contatos — funcionam até offline.',
    tags: ['Cartão NFC', 'Offline', 'Personalizado'],
    accent: '#f5b942',
  },
];

export const ENTERPRISE_STEPS: readonly CustomStep[] = [
  {
    number: '01',
    title: 'Diagnóstico',
    description: 'Entendemos o seu negócio, os pontos de contato e o objetivo de cada placa.',
  },
  {
    number: '02',
    title: 'Curadoria de kits',
    description: 'Indicamos as combinações e quantidades ideais para cada unidade ou campanha.',
  },
  {
    number: '03',
    title: 'Personalização',
    description: 'Seu time recebe a prévia da arte e aprova antes de qualquer produção.',
  },
  {
    number: '04',
    title: 'Entrega e suporte',
    description: 'Produzimos, conferimos e acompanhamos a implantação pelo WhatsApp.',
  },
];

export const ENTERPRISE_STATS: readonly { value: string; label: string }[] = [
  { value: '+100 mil', label: 'clientes atendidos no Brasil' },
  { value: '5 cm', label: 'de aproximação NFC' },
  { value: '0', label: 'aplicativos para instalar' },
  { value: '100%', label: 'personalizável com a sua marca' },
];
