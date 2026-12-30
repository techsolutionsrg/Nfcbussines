/** Normaliza texto para busca: minúsculas, sem acentos e com espaços simples. */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Divide a busca em tokens e verifica se todos aparecem no texto normalizado. */
export function matchesSearchTokens(haystack: string, query: string): boolean {
  const tokens = normalizeText(query).split(' ').filter(Boolean);
  if (tokens.length === 0) return true;
  const normalizedHaystack = normalizeText(haystack);
  return tokens.every((token) => normalizedHaystack.includes(token));
}
