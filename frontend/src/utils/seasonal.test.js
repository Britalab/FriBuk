import { describe, expect, it } from "vitest";
import { isChristmasSeason, logoSrc } from "./seasonal";

describe("logo navideño", () => {
  it("se ve hasta el 30 de diciembre incluido", () => {
    expect(isChristmasSeason(new Date(2026, 10, 27))).toBe(true);
    expect(isChristmasSeason(new Date(2026, 11, 30, 23, 59))).toBe(true);
    expect(logoSrc(new Date(2026, 11, 30))).toBe("/logo-fribuk-navidad.webp");
  });

  it("vuelve al logo de siempre el 31 de diciembre", () => {
    expect(isChristmasSeason(new Date(2026, 11, 31))).toBe(false);
    expect(logoSrc(new Date(2027, 0, 5))).toBe("/logo-fribuk.jpg");
  });
});
