import { describe, expect, it } from "vitest";
import { giftBands } from "@/lib/presentes";
import type { ProductWithUrls } from "@/lib/products";

const p = (id: string, price: number | null) => ({ id, price }) as ProductWithUrls;

describe("guia de presentes", () => {
  it("põe cada aparelho em uma faixa só, do mais barato ao mais caro, e ignora sem preço", () => {
    const b = giftBands([p("c", 3000), p("a", 600), p("d", 9899.99), p("x", null), p("b", 1500)]);
    expect(b.map((x) => x.items.map((i) => i.id))).toEqual([["a", "b"], ["c"], [], ["d"]]);
  });
});
