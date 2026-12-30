import type { CSSProperties } from 'react';
import type { IconType } from 'react-icons';
import { FaFacebookF, FaInstagram, FaTiktok, FaWifi, FaWhatsapp, FaYoutube } from 'react-icons/fa6';
import { FcGoogle } from 'react-icons/fc';
import { SiPix } from 'react-icons/si';
import type { PartnerBrandId } from '../../data/content';
import type { ComponentKey } from '../../data/products';

const BRAND_ICONS: Record<PartnerBrandId, IconType> = {
  google: FcGoogle,
  whatsapp: FaWhatsapp,
  instagram: FaInstagram,
  pix: SiPix,
  wifi: FaWifi,
  tiktok: FaTiktok,
  facebook: FaFacebookF,
  youtube: FaYoutube,
};

const BRAND_COLORS: Record<PartnerBrandId, string | undefined> = {
  google: undefined,
  whatsapp: '#25D366',
  instagram: '#E1306C',
  pix: '#32BCAD',
  wifi: '#38A3E8',
  tiktok: '#f4f6f9',
  facebook: '#1877F2',
  youtube: '#FF0033',
};

interface BrandIconProps {
  brand: PartnerBrandId;
  size?: number;
  className?: string;
}

/** Ícone de marca (decorativo; sempre acompanhado de rótulo textual). */
export function PartnerBrandIcon({ brand, size = 22, className }: BrandIconProps) {
  const Icon = BRAND_ICONS[brand];
  const color = BRAND_COLORS[brand];
  const style: CSSProperties = color ? { color, flex: '0 0 auto' } : { flex: '0 0 auto' };
  return <Icon aria-hidden focusable="false" size={size} className={className} style={style} />;
}

interface ComponentIconProps {
  component: ComponentKey;
  size?: number;
  className?: string;
}

/** Ícone correspondente a uma placa (Google Azul/Preto, WhatsApp, Instagram, Pix, Wi-Fi). */
export function ComponentIcon({ component, size = 22, className }: ComponentIconProps) {
  if (component === 'google-azul') {
    return <FcGoogle aria-hidden focusable="false" size={size} className={className} />;
  }
  if (component === 'google-preto') {
    return (
      <FcGoogle
        aria-hidden
        focusable="false"
        size={size}
        className={className}
        style={{ filter: 'grayscale(1) brightness(0.36) contrast(1.4)' }}
      />
    );
  }
  return <PartnerBrandIcon brand={component} size={size} className={className} />;
}
