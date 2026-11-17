import { afterEach, describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import CanonicalLink from "./CanonicalLink";
import { canonicalUrl } from "../utils/canonical";

function canonicalHref() {
  return document.head.querySelector('link[rel="canonical"]')?.getAttribute("href");
}

afterEach(() => {
  document.head.querySelectorAll('link[rel="canonical"]').forEach((link) => link.remove());
});

describe("canonicalUrl", () => {
  it("usa siempre www y quita la barra final", () => {
    expect(canonicalUrl("/")).toBe("https://www.fribuk.com/");
    expect(canonicalUrl("/forum/")).toBe("https://www.fribuk.com/forum");
    expect(canonicalUrl("/terminos")).toBe("https://www.fribuk.com/terminos");
  });
});

describe("CanonicalLink", () => {
  it("agrega el canonical de la página, sin parámetros", () => {
    render(
      <MemoryRouter initialEntries={["/forum/12?ref=correo"]}>
        <CanonicalLink />
      </MemoryRouter>
    );

    expect(canonicalHref()).toBe("https://www.fribuk.com/forum/12");
  });

  it("reutiliza el canonical que ya trae la página", () => {
    const existing = document.createElement("link");
    existing.setAttribute("rel", "canonical");
    existing.setAttribute("href", "https://www.fribuk.com/stories/abc");
    document.head.appendChild(existing);

    render(
      <MemoryRouter initialEntries={["/stories/abc"]}>
        <CanonicalLink />
      </MemoryRouter>
    );

    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    expect(canonicalHref()).toBe("https://www.fribuk.com/stories/abc");
  });
});
