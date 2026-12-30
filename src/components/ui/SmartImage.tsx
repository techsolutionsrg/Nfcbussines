import { useEffect, useState, type ImgHTMLAttributes } from 'react';
import { FALLBACK_IMAGE, getImage, type ImageKey } from '../../data/imageManifest';

interface SmartImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  /** Chave do manifesto de imagens local. */
  imageKey?: ImageKey;
  /** URL explícita (opcional, tem prioridade sobre imageKey). */
  src?: string;
  /** Texto alternativo obrigatório e descritivo. */
  alt: string;
}

/**
 * Imagem com fallback seguro: se o arquivo não existir no manifesto ou falhar
 * ao carregar, exibe uma arte de marca em data URI em vez de um ícone quebrado.
 */
export function SmartImage({
  imageKey,
  src,
  alt,
  loading = 'lazy',
  decoding = 'async',
  onError,
  ...rest
}: SmartImageProps) {
  const candidate = src ?? (imageKey ? getImage(imageKey) : undefined);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [candidate]);

  const isFallback = failed || !candidate;

  return (
    <img
      {...rest}
      src={isFallback ? FALLBACK_IMAGE : candidate}
      alt={alt}
      loading={loading}
      decoding={decoding}
      draggable={false}
      data-fallback={isFallback ? 'true' : undefined}
      onError={(event) => {
        if (!failed) setFailed(true);
        onError?.(event);
      }}
    />
  );
}
