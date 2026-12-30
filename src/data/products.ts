import type { ImageKey } from './imageManifest';
import { normalizeText } from '../lib/text';

/* -------------------------------------------------------------------------- */
/*  Tipos                                                                     */
/* -------------------------------------------------------------------------- */

export type ComponentKey =
  | 'google-azul'
  | 'google-preto'
  | 'whatsapp'
  | 'instagram'
  | 'pix'
  | 'wifi';

export type ProductKind = 'placa' | 'kit' | 'personalizado';
export type KitSize = 2 | 3 | 4 | 5;

export interface ComponentInfo {
  key: ComponentKey;
  /** Nome curto usado em chips e nomes de kits 2, 4 e 5. */
  label: string;
  /** Nome completo (Google Azul / Google Preto). */
  longLabel: string;
  color: string;
  /** Gradiente CSS opcional para o ponto de cor. */
  gradient?: string;
  image: ImageKey;
  description: string;
}

export interface ProductVariantOption {
  id: string;
  label: string;
  values: readonly string[];
}

export interface Product {
  slug: string;
  name: string;
  kind: ProductKind;
  kitSize?: KitSize;
  components: ComponentKey[];
  /** Preço em reais. null = sob consulta. */
  price: number | null;
  image: ImageKey;
  gallery: ImageKey[];
  shortDescription: string;
  description: string;
  highlights: string[];
  specs: string[];
  variantOptions: ProductVariantOption[];
  badge?: string;
  keywords: string[];
}

export interface KitTier {
  size: KitSize;
  label: string;
  price: number;
  combinationsCount: number;
  pricePerPlate: number;
  tagline: string;
  highlight?: string;
}

/* -------------------------------------------------------------------------- */
/*  Constantes oficiais                                                       */
/* -------------------------------------------------------------------------- */

export const KIT_PRICES: Record<KitSize, number> = {
  2: 59.9,
  3: 79.9,
  4: 109.9,
  5: 129.9,
};

export const KIT_COMBINATION_COUNTS: Record<KitSize, number> = {
  2: 10,
  3: 20,
  4: 5,
  5: 1,
};

/** Especificação técnica padrão de todas as placas em kit. */
export const KIT_TECHNICAL_SPEC_SUMMARY =
  'Cartão NFC 10x10 cm, acrílico premium reforçado, tecnologia NFC integrada sem toque e sem contato, aproximação de até 5 cm.';

export const KIT_TECHNICAL_SPECS: readonly string[] = [
  'Cartão NFC 10x10 cm',
  'Acrílico premium reforçado',
  'Tecnologia NFC integrada sem toque e sem contato',
  'Aproximação de até 5 cm',
  'Funciona em Android e iPhone, sem baixar aplicativo',
];

export const KIT_TIERS: readonly KitTier[] = [
  {
    size: 2,
    label: 'Kit 2 placas',
    price: KIT_PRICES[2],
    combinationsCount: KIT_COMBINATION_COUNTS[2],
    pricePerPlate: KIT_PRICES[2] / 2,
    tagline: 'O essencial para começar a usar o NFC no balcão.',
  },
  {
    size: 3,
    label: 'Kit 3 placas',
    price: KIT_PRICES[3],
    combinationsCount: KIT_COMBINATION_COUNTS[3],
    pricePerPlate: KIT_PRICES[3] / 3,
    tagline: 'Até 20 combinações, com Google Azul ou Google Preto.',
  },
  {
    size: 4,
    label: 'Kit 4 placas',
    price: KIT_PRICES[4],
    combinationsCount: KIT_COMBINATION_COUNTS[4],
    pricePerPlate: KIT_PRICES[4] / 4,
    tagline: 'Quatro destinos diferentes em um único combo.',
  },
  {
    size: 5,
    label: 'Kit Completo',
    price: KIT_PRICES[5],
    combinationsCount: KIT_COMBINATION_COUNTS[5],
    pricePerPlate: KIT_PRICES[5] / 5,
    tagline: 'Todas as funções: Google, WhatsApp, Instagram, Pix e Wi-Fi.',
    highlight: 'Melhor custo por placa',
  },
];

export const COMPONENTS: Record<ComponentKey, ComponentInfo> = {
  'google-azul': {
    key: 'google-azul',
    label: 'Google',
    longLabel: 'Google Azul',
    color: '#4285F4',
    image: 'google',
    description: 'Avaliações no Google com um toque ou QR Code.',
  },
  'google-preto': {
    key: 'google-preto',
    label: 'Google Preto',
    longLabel: 'Google Preto',
    color: '#2b313b',
    image: 'google',
    description: 'Versão com identidade escura para avaliações no Google.',
  },
  whatsapp: {
    key: 'whatsapp',
    label: 'WhatsApp',
    longLabel: 'WhatsApp Verde',
    color: '#25D366',
    image: 'whatsapp',
    description: 'Conversa aberta no WhatsApp sem precisar salvar o número.',
  },
  instagram: {
    key: 'instagram',
    label: 'Instagram',
    longLabel: 'Instagram Degradê',
    color: '#E1306C',
    gradient: 'linear-gradient(135deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)',
    image: 'instagram',
    description: 'Perfil e redes sociais a um toque de distância.',
  },
  pix: {
    key: 'pix',
    label: 'Pix',
    longLabel: 'Pix Verde-Azulado',
    color: '#32BCAD',
    image: 'pix',
    description: 'Pagamento via Pix de forma rápida e sem fricção.',
  },
  wifi: {
    key: 'wifi',
    label: 'Wi-Fi',
    longLabel: 'Wi-Fi Azul',
    color: '#2F9BE8',
    image: 'wifi',
    description: 'Conexão automática à rede Wi-Fi do estabelecimento.',
  },
};

/** Ordem de exibição nas opções de cada kit. */
const KIT_COMPONENT_OPTIONS: Record<KitSize, readonly ComponentKey[]> = {
  2: ['google-azul', 'whatsapp', 'instagram', 'pix', 'wifi'],
  3: ['google-azul', 'google-preto', 'whatsapp', 'instagram', 'pix', 'wifi'],
  4: ['google-azul', 'whatsapp', 'instagram', 'pix', 'wifi'],
  5: ['google-azul', 'whatsapp', 'instagram', 'pix', 'wifi'],
};

/* -------------------------------------------------------------------------- */
/*  Combinações oficiais                                                      */
/* -------------------------------------------------------------------------- */

const KIT_COMBINATIONS: Record<KitSize, readonly (readonly ComponentKey[])[]> = {
  2: [
    ['google-azul', 'whatsapp'],
    ['google-azul', 'instagram'],
    ['google-azul', 'pix'],
    ['google-azul', 'wifi'],
    ['whatsapp', 'instagram'],
    ['whatsapp', 'pix'],
    ['whatsapp', 'wifi'],
    ['instagram', 'pix'],
    ['instagram', 'wifi'],
    ['pix', 'wifi'],
  ],
  3: [
    ['google-azul', 'google-preto', 'whatsapp'],
    ['google-azul', 'google-preto', 'instagram'],
    ['google-azul', 'google-preto', 'pix'],
    ['google-azul', 'google-preto', 'wifi'],
    ['google-azul', 'whatsapp', 'instagram'],
    ['google-azul', 'whatsapp', 'pix'],
    ['google-azul', 'whatsapp', 'wifi'],
    ['google-azul', 'instagram', 'pix'],
    ['google-azul', 'instagram', 'wifi'],
    ['google-azul', 'pix', 'wifi'],
    ['google-preto', 'whatsapp', 'instagram'],
    ['google-preto', 'whatsapp', 'pix'],
    ['google-preto', 'whatsapp', 'wifi'],
    ['google-preto', 'instagram', 'pix'],
    ['google-preto', 'instagram', 'wifi'],
    ['google-preto', 'pix', 'wifi'],
    ['whatsapp', 'instagram', 'pix'],
    ['whatsapp', 'instagram', 'wifi'],
    ['whatsapp', 'pix', 'wifi'],
    ['instagram', 'pix', 'wifi'],
  ],
  4: [
    ['google-azul', 'whatsapp', 'instagram', 'pix'],
    ['google-azul', 'whatsapp', 'instagram', 'wifi'],
    ['google-azul', 'whatsapp', 'pix', 'wifi'],
    ['google-azul', 'instagram', 'pix', 'wifi'],
    ['whatsapp', 'instagram', 'pix', 'wifi'],
  ],
  5: [['google-azul', 'whatsapp', 'instagram', 'pix', 'wifi']],
};

/** Rótulo do componente dentro do kit (Google Azul só aparece no kit 3). */
export function componentLabel(key: ComponentKey, size?: KitSize): string {
  if (key === 'google-azul' && size === 3) return 'Google Azul';
  return COMPONENTS[key].label;
}

function componentSlugToken(key: ComponentKey, size: KitSize): string {
  if (key === 'google-azul') return size === 3 ? 'google-azul' : 'google';
  return key;
}

export function buildKitSlug(size: KitSize, components: readonly ComponentKey[]): string {
  if (size === 5) return 'kit-5-completo';
  return `kit-${size}-${components.map((key) => componentSlugToken(key, size)).join('-')}`;
}

export function getComponentOptionsForKit(size: KitSize): readonly ComponentKey[] {
  return KIT_COMPONENT_OPTIONS[size];
}

export function getKitCombinations(size: KitSize): readonly (readonly ComponentKey[])[] {
  return KIT_COMBINATIONS[size];
}

/* -------------------------------------------------------------------------- */
/*  Construtores de produto                                                   */
/* -------------------------------------------------------------------------- */

function uniqueGallery(images: readonly ImageKey[]): ImageKey[] {
  return Array.from(new Set(images));
}

function googleColorVariant(components: readonly ComponentKey[]): ProductVariantOption[] {
  const hasBlue = components.includes('google-azul');
  const hasBlack = components.includes('google-preto');
  if (!hasBlue || hasBlack) return [];
  return [{ id: 'cor-google', label: 'Cor da placa Google', values: ['Azul', 'Preto'] }];
}

function createKitProduct(size: KitSize, components: readonly ComponentKey[]): Product {
  const labels = components.map((key) => componentLabel(key, size));
  const readableCombo = labels.join(' + ');
  const slug = buildKitSlug(size, components);
  const price = KIT_PRICES[size];
  const photoGallery = uniqueGallery(['combo', ...components.map((key) => COMPONENTS[key].image)]);

  const badgeBySlug: Partial<Record<string, string>> = {
    'kit-2-google-whatsapp': 'Para começar',
    'kit-5-completo': 'Melhor custo por placa',
  };

  const colorNote =
    size === 2
      ? 'O modelo de referência é Google azul (ou preto, se solicitado), WhatsApp verde, Instagram degradê, Pix verde-azulado e Wi-Fi azul.'
      : size === 5
        ? 'Inclui Google azul, WhatsApp verde, Instagram degradê, Pix verde-azulado e Wi-Fi azul.'
        : 'As cores e modelos seguem o catálogo oficial, com opção de escolher a cor da placa Google quando aplicável.';

  const name =
    size === 5
      ? `Kit Completo 5 placas — ${readableCombo}`
      : `Kit ${size} placas — ${readableCombo}`;

  const description =
    size === 2
      ? `O Kit 2 placas reúne ${readableCombo} em um combo prático para quem quer começar a usar a Tecnologia NFC no negócio. São duas placas com acabamento premium, chip NFC integrado e QR Code, prontas para aproximar clientes das suas principais ações.`
      : size === 3
        ? `O Kit 3 placas combina ${readableCombo} em uma seleção versátil para diferentes pontos do seu negócio. Cada placa tem chip NFC integrado, QR Code e acabamento em acrílico premium, com aproximação de até 5 cm.`
        : size === 4
          ? `O Kit 4 placas coloca ${readableCombo} trabalhando juntos no seu balcão. Quatro placas NFC com QR Code para cobrir avaliações, atendimento, redes sociais e pagamentos ou Wi-Fi em um só pedido.`
          : 'O Kit Completo 5 placas reúne todas as funções da NFC Bussines: Google azul, WhatsApp verde, Instagram degradê, Pix verde-azulado e Wi-Fi azul. É a forma mais completa de conectar seu negócio ao celular de cada cliente.';

  return {
    slug,
    name,
    kind: 'kit',
    kitSize: size,
    components: [...components],
    price,
    image: 'combo',
    gallery: photoGallery,
    shortDescription:
      size === 5
        ? 'Todas as funções NFC Bussines em um único kit: Google, WhatsApp, Instagram, Pix e Wi-Fi.'
        : `${size} placas NFC com QR Code: ${readableCombo}.`,
    description,
    highlights: [
      `${size} placas NFC com QR Code integrado`,
      'Modelos e cores oficiais NFC Bussines',
      'Tecnologia NFC para Android e iPhone, sem aplicativo',
      googleColorVariant(components).length > 0
        ? 'Placa Google disponível em azul ou preto (informe a preferência)'
        : 'Acabamento em acrílico premium reforçado',
    ],
    specs: [...KIT_TECHNICAL_SPECS, `Conteúdo do kit: ${size} placas NFC`],
    variantOptions: googleColorVariant(components),
    ...(badgeBySlug[slug] ? { badge: badgeBySlug[slug] } : {}),
    keywords: [
      'kit',
      `kit ${size}`,
      `${size} placas`,
      'combo',
      'nfc',
      ...labels,
      ...components,
      colorNote,
    ],
  };
}

interface MainPlateSeed {
  key: ComponentKey;
  name: string;
  image: ImageKey;
  shortDescription: string;
  description: string;
  highlights: string[];
  variantOptions: ProductVariantOption[];
}

const MAIN_PLATE_SEEDS: readonly MainPlateSeed[] = [
  {
    key: 'google-azul',
    name: 'Placa Google',
    image: 'google',
    shortDescription: 'Mais avaliações no Google com um simples toque ou QR Code.',
    description:
      'A Placa Google transforma cada cliente satisfeito em uma nova avaliação. Com um toque do celular — ou leitura do QR Code — ele vai direto para a página de avaliação da sua empresa no Google. O modelo de referência é a Google azul, com opção de Google preto sob solicitação.',
    highlights: [
      'Avaliação no Google por NFC ou QR Code',
      'Disponível em Google azul ou Google preto',
      'Ideal para balcões, mesas, recepções e consultórios',
      'Aproximação de até 5 cm, sem baixar aplicativo',
    ],
    variantOptions: [{ id: 'cor-google', label: 'Cor da placa Google', values: ['Azul', 'Preto'] }],
  },
  {
    key: 'whatsapp',
    name: 'Placa WhatsApp',
    image: 'whatsapp',
    shortDescription: 'Abra uma conversa no WhatsApp sem salvar número.',
    description:
      'A Placa WhatsApp deixa o contato com o seu negócio a um toque. O cliente aproxima o celular, abre a conversa com uma mensagem pronta e fala com você na hora, sem precisar salvar o número na agenda. Também inclui QR Code para leitura pela câmera.',
    highlights: [
      'Conversa aberta no WhatsApp com mensagem pronta',
      'Cliente não precisa salvar o seu número',
      'Perfeita para pedidos, reservas e atendimento',
      'Ideal para recepções, mesas, vitrines e eventos',
    ],
    variantOptions: [],
  },
  {
    key: 'instagram',
    name: 'Placa Instagram',
    image: 'instagram',
    shortDescription: 'Leve seguidores direto para o seu perfil ou link da bio.',
    description:
      'A Placa Instagram aproxima quem passa pelo seu negócio do seu perfil nas redes sociais. Um toque leva o cliente ao Instagram, ao link da bio ou ao conteúdo que você quiser destacar — sem precisar digitar @ ou procurar o perfil.',
    highlights: [
      'Acesso ao perfil ou link da bio em um toque',
      'Também funciona com QR Code',
      'Ajuda a converter visitantes em seguidores e clientes',
      'Visual em degradê Instagram, com acabamento premium',
    ],
    variantOptions: [],
  },
  {
    key: 'pix',
    name: 'Placa Pix',
    image: 'pix',
    shortDescription: 'Pagamentos via Pix rápidos, sem pedir chave e sem atrito.',
    description:
      'A Placa Pix agiliza o momento de pagar. O cliente aproxima o celular ou escaneia o QR Code e segue para o pagamento via Pix, sem digitar chave e sem complicação. Uma experiência moderna para restaurantes, lojas, prestadores de serviço e eventos.',
    highlights: [
      'Pagamento via Pix por NFC ou QR Code',
      'Sem pedir chave ou copiar e colar',
      'Ideal para caixas, mesas, delivery e feiras',
      'Aproximação de até 5 cm',
    ],
    variantOptions: [],
  },
  {
    key: 'wifi',
    name: 'Placa Wi-Fi',
    image: 'wifi',
    shortDescription: 'Conecte seus clientes ao Wi-Fi sem ditar senha.',
    description:
      'A Placa Wi-Fi conecta seus clientes à rede do estabelecimento com um toque ou leitura de QR Code. Ninguém precisa perguntar a senha ou digitar letras e números: aproximou, conectou. Perfeita para cafés, restaurantes, clínicas, salões, hotéis e espaços de espera.',
    highlights: [
      'Conexão ao Wi-Fi por NFC ou QR Code',
      'Sem ditar senha ou digitar dados manualmente',
      'Mais conforto para clientes e menos interrupções no atendimento',
      'Ideal para cafés, bares, clínicas, salões e hotéis',
    ],
    variantOptions: [],
  },
];

function createMainPlate(seed: MainPlateSeed): Product {
  const component = COMPONENTS[seed.key];
  return {
    slug: `placa-${seed.key === 'google-azul' ? 'google' : seed.key}`,
    name: seed.name,
    kind: 'placa',
    components: [seed.key],
    price: null,
    image: seed.image,
    gallery: uniqueGallery([seed.image, 'combo']),
    shortDescription: seed.shortDescription,
    description: seed.description,
    highlights: seed.highlights,
    specs: [
      ...KIT_TECHNICAL_SPECS,
      `Função principal: ${component.description}`,
    ],
    variantOptions: seed.variantOptions,
    keywords: ['placa', 'nfc', 'avulsa', 'individual', seed.name, component.label, component.longLabel],
  };
}

const CUSTOM_PRODUCTS: readonly Product[] = [
  {
    slug: 'display-resina-personalizado',
    name: 'Display 100% Personalizado',
    kind: 'personalizado',
    components: [],
    price: null,
    image: 'combo',
    gallery: ['combo', 'instagram', 'whatsapp', 'pix', 'google'],
    shortDescription:
      'Acabamento premium em resina, chip NFC embutido e perfil completo nas suas mãos.',
    description:
      'O Display 100% Personalizado é feito para marcas que querem sair do comum. Acabamento premium em resina, chip NFC embutido e conexão a um perfil completo com redes sociais, PIX, catálogo e muito mais. Após a compra, o time de designers envia uma prévia para aprovação antes da produção.',
    highlights: [
      'Acabamento premium em resina',
      'Chip NFC embutido com aproximação de até 5 cm',
      'Conexão a perfil completo: redes sociais, PIX, catálogo e mais',
      'Prévia de arte enviada pelos designers para aprovação antes da produção',
    ],
    specs: [
      'Acabamento premium em resina',
      'Chip NFC embutido',
      'Conexão a perfil completo: redes sociais, PIX, catálogo e mais',
      'Projeto personalizado com aprovação de prévia antes da produção',
      'Compatível com Android e iPhone, sem aplicativo',
    ],
    variantOptions: [],
    badge: 'Sob medida',
    keywords: [
      'display',
      'resina',
      'personalizado',
      'personalizável',
      'premium',
      'perfil completo',
      'catálogo',
      'nfc',
    ],
  },
  {
    slug: 'cartao-personalizado-nfc',
    name: 'Cartão NFC Personalizado',
    kind: 'personalizado',
    components: [],
    price: null,
    image: 'instagram',
    gallery: ['combo', 'instagram', 'wifi', 'google'],
    shortDescription:
      'Para fixar no celular ou no formato cartão, com as mesmas funções inteligentes.',
    description:
      'O Cartão NFC Personalizado é a versão portátil das nossas placas: pode ser usado para fixar no celular ou no formato cartão tradicional, com as mesmas funções inteligentes. Você escolhe o visual e o destino; nossa equipe envia uma prévia da arte para aprovação antes da produção.',
    highlights: [
      'Modelo para fixar no celular ou no formato cartão',
      'Mesmas funções inteligentes das placas NFC',
      'Design personalizado com a sua marca',
      'Prévia de arte enviada para aprovação antes da produção',
    ],
    specs: [
      'Cartão NFC personalizado em acabamento premium',
      'Chip NFC integrado com aproximação de até 5 cm',
      'Pode ser fixado no celular ou usado no formato cartão',
      'Compatível com Android e iPhone, sem aplicativo',
      'Projeto com aprovação de prévia antes da produção',
    ],
    variantOptions: [],
    keywords: [
      'cartão',
      'cartao',
      'personalizado',
      'personalizável',
      'fixar no celular',
      'adesivo',
      'nfc',
      'tecnologia nfc',
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Catálogo montado                                                          */
/* -------------------------------------------------------------------------- */

const MAIN_PRODUCTS: Product[] = MAIN_PLATE_SEEDS.map(createMainPlate);

const KIT_PRODUCTS: Product[] = ([2, 3, 4, 5] as const).flatMap((size) =>
  KIT_COMBINATIONS[size].map((components) => createKitProduct(size, components)),
);

export const PRODUCTS: readonly Product[] = [
  ...MAIN_PRODUCTS,
  ...KIT_PRODUCTS,
  ...CUSTOM_PRODUCTS,
];

const PRODUCT_MAP: ReadonlyMap<string, Product> = new Map(
  PRODUCTS.map((product) => [product.slug, product]),
);

const SEARCH_INDEX: ReadonlyMap<string, string> = new Map(
  PRODUCTS.map((product) => [
    product.slug,
    normalizeText(
      [
        product.name,
        product.slug.replace(/-/g, ' '),
        product.shortDescription,
        product.keywords.join(' '),
        ...product.components.map((key) => COMPONENTS[key].longLabel),
      ].join(' '),
    ),
  ]),
);

/* -------------------------------------------------------------------------- */
/*  Consultas                                                                 */
/* -------------------------------------------------------------------------- */

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCT_MAP.get(slug);
}

export function getKitByComponents(
  size: KitSize,
  components: readonly ComponentKey[],
): Product | undefined {
  return PRODUCT_MAP.get(buildKitSlug(size, components));
}

export function getDefaultVariantSelection(product: Product): Record<string, string> {
  const selection: Record<string, string> = {};
  for (const option of product.variantOptions) {
    const first = option.values[0];
    if (first) selection[option.id] = first;
  }
  return selection;
}

export function productMatchesQuery(product: Product, query: string): boolean {
  const haystack = SEARCH_INDEX.get(product.slug) ?? '';
  return normalizeTokens(query).every((token) => haystack.includes(token));
}

function normalizeTokens(query: string): string[] {
  return normalizeText(query).split(' ').filter(Boolean);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const others = PRODUCTS.filter((item) => item.slug !== product.slug);

  const score = (candidate: Product): number => {
    if (product.kind === 'kit' && product.kitSize) {
      const shared = candidate.components.filter((key) =>
        product.components.includes(key),
      ).length;
      if (candidate.kind === 'kit' && candidate.kitSize === product.kitSize) {
        return 100 + shared * 10;
      }
      if (candidate.kind === 'kit' && candidate.kitSize) {
        return 20 + shared * 8 - Math.abs(candidate.kitSize - product.kitSize) * 4;
      }
      if (candidate.kind === 'personalizado') return 2;
      return shared * 3;
    }

    if (product.kind === 'placa') {
      const shared = candidate.components.filter((key) =>
        product.components.includes(key),
      ).length;
      if (candidate.kind === 'kit') {
        return 60 + shared * 12 - (candidate.kitSize ?? 0) * 3;
      }
      if (candidate.kind === 'personalizado') return 1;
      return 0;
    }

    if (candidate.kind === 'placa') return 90;
    if (candidate.kind === 'kit' && candidate.kitSize === 2) return 50;
    return 10;
  };

  return [...others].sort((a, b) => score(b) - score(a)).slice(0, limit);
}

export const PRODUCT_COUNTS = {
  total: PRODUCTS.length,
  mains: MAIN_PRODUCTS.length,
  kits: KIT_PRODUCTS.length,
  custom: CUSTOM_PRODUCTS.length,
  kit2: KIT_COMBINATION_COUNTS[2],
  kit3: KIT_COMBINATION_COUNTS[3],
  kit4: KIT_COMBINATION_COUNTS[4],
  kit5: KIT_COMBINATION_COUNTS[5],
} as const;

export const HOME_FEATURED_PRODUCTS: readonly Product[] = [
  ...MAIN_PRODUCTS,
  ...(['kit-2-google-whatsapp', 'kit-3-google-whatsapp-pix', 'kit-4-google-whatsapp-instagram-pix', 'kit-5-completo']
    .map((slug) => PRODUCT_MAP.get(slug))
    .filter((product): product is Product => Boolean(product))),
];
