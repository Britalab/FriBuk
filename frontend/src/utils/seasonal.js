// Logo navideño (con gorrito) hasta el 30 de diciembre de 2026 incluido,
// en la hora de quien mira. Después vuelve solo el logo de siempre.
const CHRISTMAS_UNTIL = new Date(2026, 11, 31);

export function isChristmasSeason(now = new Date()) {
  return now < CHRISTMAS_UNTIL;
}

export function logoSrc(now = new Date()) {
  return isChristmasSeason(now) ? "/logo-fribuk-navidad.webp" : "/logo-fribuk.jpg";
}

// Ícono de la pestaña y de "Agregar a inicio" en iPhone.
export function applySeasonalIcons(now = new Date()) {
  if (!isChristmasSeason(now)) return;
  document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (href.startsWith("/icons/") && !href.startsWith("/icons/navidad/")) {
      link.setAttribute("href", href.replace("/icons/", "/icons/navidad/"));
    }
  });
}
