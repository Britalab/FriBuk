import { describe, expect, it } from "vitest";
import { currentSeason, isChristmasSeason, logoSrc, seasonalBanner } from "./seasonal";

describe("logos de temporada", () => {
  it("Navidad hasta el 30 de diciembre incluido", () => {
    expect(currentSeason(new Date(2026, 10, 27))).toBe("navidad");
    expect(isChristmasSeason(new Date(2026, 11, 30, 23, 59))).toBe(true);
    expect(logoSrc(new Date(2026, 11, 30))).toBe("/logo-fribuk-navidad.webp");
  });

  it("Año Nuevo del 31 de diciembre al 6 de enero incluido", () => {
    expect(isChristmasSeason(new Date(2026, 11, 31))).toBe(false);
    expect(logoSrc(new Date(2026, 11, 31))).toBe("/logo-fribuk-anonuevo.webp");
    expect(logoSrc(new Date(2027, 0, 6, 23, 59))).toBe("/logo-fribuk-anonuevo.webp");
  });

  it("vuelve al logo de siempre el 7 de enero", () => {
    expect(currentSeason(new Date(2027, 0, 7))).toBe(null);
    expect(logoSrc(new Date(2027, 0, 7))).toBe("/logo-fribuk.jpg");
  });

  it("cambia el banner del inicio según la temporada", () => {
    expect(seasonalBanner(new Date(2026, 11, 30)).large).toBe("/banner-navidad.webp");
    expect(seasonalBanner(new Date(2026, 11, 31)).large).toBe("/banner-anonuevo.webp");
    expect(seasonalBanner(new Date(2027, 0, 6, 23, 59)).large).toBe("/banner-anonuevo.webp");
    expect(seasonalBanner(new Date(2027, 0, 7))).toBe(null);
  });
});
