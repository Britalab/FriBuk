import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { canonicalUrl } from "../utils/canonical";

// Mantiene <link rel="canonical"> al día con la página que se está viendo.
// En historias, capítulos, perfiles y consejos ya viene puesto desde el
// servidor con el mismo valor; aquí solo se actualiza al navegar.
export default function CanonicalLink() {
  const { pathname } = useLocation();

  useEffect(() => {
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonicalUrl(pathname));
  }, [pathname]);

  return null;
}
