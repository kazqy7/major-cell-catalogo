import { describe, expect, it } from "vitest";
import { comingSoonMessage, isComingSoon, restockMessage, giftMessage } from "@/lib/products";

describe("lançamentos em breve", () => {
  it("status em_breve é identificado como lançamento", () => {
    expect(isComingSoon({ status: "em_breve" })).toBe(true);
    expect(isComingSoon({ status: "disponivel" })).toBe(false);
  });
  it("mensagem inclui modelo e cor e não promete preço nem estoque", () => {
    const m = comingSoonMessage({ name: "iPhone 18 Pro" }, "Burgundy");
    expect(m).toContain("iPhone 18 Pro");
    expect(m).toContain("Burgundy");
    expect(m).not.toMatch(/R\$|disponível\?/);
  });

  it("aviso de esgotado leva modelo, armazenamento e cor", () => {
    expect(restockMessage({ name: "iPhone 15", storage: "128 GB" }, "Rosa")).toBe(
      "Olá! Quero ser avisado(a) quando o iPhone 15 128 GB na cor Rosa chegar na Major Cell.",
    );
    expect(restockMessage({ name: "iPhone 15", storage: null })).not.toContain("null");
  });

  it("mensagem de presente leva modelo e cor", () => {
    expect(giftMessage({ name: "iPhone 16", storage: "128 GB" }, "Preto")).toBe("Olá! Quero comprar o iPhone 16 128 GB na cor Preto de presente de Natal.");
  });
});
