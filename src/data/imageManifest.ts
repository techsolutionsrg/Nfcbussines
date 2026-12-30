/**
 * Manifesto tipado de imagens locais (pasta /img na raiz do projeto).
 *
 * O Vite processa os arquivos via import.meta.glob e gera URLs com hash.
 * Caso um arquivo esperado não exista, getImage() retorna undefined e o
 * componente SmartImage exibe uma arte de fallback segura.
 */

export type ImageKey = 'logo' | 'combo' | 'google' | 'instagram' | 'pix' | 'whatsapp' | 'wifi';

export const IMAGE_FILES: Record<ImageKey, string> = {
  logo: 'logo_nfcbussines.jpg',
  combo: 'placas_combo_whats_insta_pix_google.jpg',
  google: 'placa_google.jpg',
  instagram: 'placa_instagram.jpg',
  pix: 'placa_pix.jpg',
  whatsapp: 'placa_whatsapp.jpg',
  wifi: 'placa_wifi.jpg',
};

const imageModules = import.meta.glob<string>('../../img/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const resolvedImages: Partial<Record<ImageKey, string>> = {};

for (const key of Object.keys(IMAGE_FILES) as ImageKey[]) {
  const file = IMAGE_FILES[key];
  const url = imageModules[`../../img/${file}`];
  if (url) {
    resolvedImages[key] = url;
  }
}

export function getImage(key: ImageKey): string | undefined {
  return resolvedImages[key];
}

export const IMAGE_INVENTORY: ReadonlyArray<{ key: ImageKey; file: string; available: boolean }> =
  (Object.keys(IMAGE_FILES) as ImageKey[]).map((key) => ({
    key,
    file: IMAGE_FILES[key],
    available: Boolean(resolvedImages[key]),
  }));

const fallbackSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2a3443"/>
      <stop offset="1" stop-color="#171d26"/>
    </linearGradient>
    <linearGradient id="wave" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#ff6a00"/>
      <stop offset="1" stop-color="#ffb06b"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="900" fill="url(#bg)"/>
  <circle cx="600" cy="400" r="210" fill="none" stroke="#ff6a00" stroke-opacity=".25" stroke-width="2"/>
  <circle cx="600" cy="400" r="260" fill="none" stroke="#ff6a00" stroke-opacity=".12" stroke-width="2"/>
  <text x="600" y="415" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="120" font-weight="800" fill="#f4f6f9" letter-spacing="-4">NFC</text>
  <path d="M705 505c45-12 78-46 84-94" fill="none" stroke="url(#wave)" stroke-width="16" stroke-linecap="round"/>
  <circle cx="790" cy="396" r="14" fill="#ff6a00"/>
  <text x="600" y="598" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="600" fill="#9aa8bb" letter-spacing="6">BUSSINES • IMAGEM EM BREVE</text>
</svg>`.trim();

/** Arte de fallback (data URI) usada quando a imagem não carrega. */
export const FALLBACK_IMAGE = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(fallbackSvg)}`;
