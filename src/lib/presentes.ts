import type { ProductWithUrls } from "@/lib/products";

/** Faixas do guia de presentes de Natal. `max` é o teto da faixa (inclusive). */
export const GIFT_BANDS = [
  { id: "ate-1500", title: "Até R$ 1.500", blurb: "Ótimo para o primeiro celular ou para quem só quer o básico bem feito.", max: 1500 },
  { id: "ate-3000", title: "R$ 1.500 a 3.000", blurb: "iPhone seminovo revisado e os Xiaomi mais completos.", max: 3000 },
  { id: "ate-5000", title: "R$ 3.000 a 5.000", blurb: "iPhone novo lacrado e Pro Max seminovo.", max: 5000 },
  { id: "top", title: "Acima de R$ 5.000", blurb: "Os modelos mais novos, para quem merece o melhor.", max: Infinity },
] as const;

/** Separa os aparelhos com preço nas faixas, do mais barato ao mais caro. Sem preço não entra. */
export function giftBands(products: ProductWithUrls[]) {
  const priced = products.filter((p) => p.price != null).sort((a, b) => a.price! - b.price!);
  let min = 0;
  return GIFT_BANDS.map((b) => {
    const items = priced.filter((p) => p.price! > min && p.price! <= b.max);
    min = b.max;
    return { ...b, items };
  });
}
