import { describe, expect, it } from "vitest";
import { pickIphones } from "@/lib/qual-iphone";
import type { ProductWithUrls } from "@/lib/products";

const p = (id: string, name: string, price: number, category = "iphone_novo") =>
  ({ id, name, price, category, imageUrls: [] }) as unknown as ProductWithUrls;
const all = [
  p("a", "iPhone 13", 2500, "iphone_seminovo"),
  p("b", "iPhone 15 Pro Max", 4800, "iphone_seminovo"),
  p("c", "iPhone 16", 4500),
  p("d", "iPhone 17 Pro", 8000),
  p("x", "Redmi A5", 900, "xiaomi"),
];

describe("pickIphones", () => {
  it("respeita o orçamento e deixa Xiaomi de fora", () => {
    expect(pickIphones(all, { budget: "3000", priority: "camera", seminovo: true }).items.map((i) => i.id)).toEqual(["a"]);
  });
  it("tira seminovos quando a pessoa não aceita", () => {
    expect(pickIphones(all, { budget: "5000", priority: "bateria", seminovo: false }).items.map((i) => i.id)).toEqual(["c"]);
  });
  it("põe Pro na frente quando a câmera importa", () => {
    expect(pickIphones(all, { budget: "top", priority: "camera", seminovo: true }).items.map((i) => i.id)).toEqual(["d", "b", "c"]);
  });
  it("põe os menores na frente quando quer compacto", () => {
    expect(pickIphones(all, { budget: "5000", priority: "compacto", seminovo: true }).items[0]!.id).toBe("c");
  });
  it("mostra os mais baratos acima do orçamento quando nada cabe", () => {
    const r = pickIphones(all, { budget: "3000", priority: "camera", seminovo: false });
    expect(r.overBudget).toBe(true);
    expect(r.items.map((i) => i.id)).toEqual(["c", "d"]);
  });
});
