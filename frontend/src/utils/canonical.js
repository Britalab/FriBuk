export const SITE_ORIGIN = "https://www.fribuk.com";

// Dirección oficial de una página: siempre con www, sin parámetros ni
// barra final. Así fribuk.com, fribuk.pages.dev o "?ref=..." no cuentan
// como copias distintas para Google.
export function canonicalUrl(pathname) {
  const path = (pathname || "/").replace(/\/+$/, "") || "/";
  return `${SITE_ORIGIN}${path}`;
}
