/**
 * Configurações centrais da NFC Bussines.
 * Altere aqui o número do WhatsApp, links sociais, vídeo e créditos.
 */

export const SITE_NAME = 'NFC Bussines';
export const SITE_URL = 'https://www.nfcbussines.com.br';
export const REPOSITORY_URL = 'https://github.com/techsolutionsrg/Nfcbussines';

/** DDI 55 (Brasil) + DDD 51 + número 9591-3358 */
export const WHATSAPP_NUMBER = '5551995913358';
export const WHATSAPP_DISPLAY = '(51) 9591-3358';

export const DEFAULT_WHATSAPP_MESSAGE =
  'Olá! Vim pelo site da NFC Bussines e quero saber mais sobre as placas NFC.';

export const VIDEO_SHORT = {
  youtubeId: 'xnipqJf5xL4',
  watchUrl: 'https://www.youtube.com/shorts/xnipqJf5xL4',
  embedUrl:
    'https://www.youtube-nocookie.com/embed/xnipqJf5xL4?autoplay=1&rel=0&modestbranding=1&playsinline=1',
} as const;

/**
 * Perfis sociais exibidos no rodapé.
 * Por enquanto apenas o Instagram oficial da marca.
 */
export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/orbynfcbusiness/',
} as const;

export const DESIGN_CREDIT = 'Design criado por Alisson X';

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
