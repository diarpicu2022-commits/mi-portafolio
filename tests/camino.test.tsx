import { describe, expect, it } from "vitest";

import { partir } from "@/components/camino/testimonios";
import { textosCamino } from "@/data/camino";
import { getPortfolio, type Locale } from "@/data/portfolio";
import { cajas, otros } from "@/data/tecnologias";

const locales: Locale[] = ["es", "en"];

describe("portada nueva", () => {
  it("shows each testimonial complete and in order", () => {
    for (const l of locales)
      for (const { quote } of getPortfolio(l).testimonials) {
        const [antes, final] = partir(quote);
        expect(antes.length).toBeGreaterThan(20);
        expect(`${antes} ${final}`).toBe(quote);
      }
  });

  it("links every technology to a known project and reaches the eleven case studies", () => {
    const ids = getPortfolio("es").projects.map((p) => p.id);
    const usados = cajas.flatMap((c) => c.items.flatMap((i) => i.en));
    for (const id of usados) expect(ids.includes(id) || id in otros).toBe(true);
    for (const id of ids) expect(usados).toContain(id);
  });

  it("keeps the same keys in both languages", () => {
    expect(Object.keys(textosCamino.en)).toEqual(Object.keys(textosCamino.es));
  });
});
