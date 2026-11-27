// Logos de temporada, en la hora de quien mira:
// - Navidad (gorrito rojo): hasta el 30 de diciembre de 2026 incluido.
// - Año Nuevo (gorrito de fiesta): del 31 de diciembre al 6 de enero de 2027.
// Después vuelve solo el logo de siempre.
const NEW_YEAR_FROM = new Date(2026, 11, 31);
const NEW_YEAR_UNTIL = new Date(2027, 0, 7);

const SEASONS = {
  navidad: { logo: "/logo-fribuk-navidad.webp", icons: "/icons/navidad/" },
  anonuevo: { logo: "/logo-fribuk-anonuevo.webp", icons: "/icons/anonuevo/" },
};

export function currentSeason(now = new Date()) {
  if (now < NEW_YEAR_FROM) return "navidad";
  if (now < NEW_YEAR_UNTIL) return "anonuevo";
  return null;
}

export function isChristmasSeason(now = new Date()) {
  return currentSeason(now) === "navidad";
}

export function logoSrc(now = new Date()) {
  const season = SEASONS[currentSeason(now)];
  return season ? season.logo : "/logo-fribuk.jpg";
}

// Ícono de la pestaña y de "Agregar a inicio" en iPhone.
export function applySeasonalIcons(now = new Date()) {
  const season = SEASONS[currentSeason(now)];
  if (!season) return;
  document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (/^\/icons\/[^/]+\.png$/.test(href)) {
      link.setAttribute("href", href.replace("/icons/", season.icons));
    }
  });
}
