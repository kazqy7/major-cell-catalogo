import type { ProductWithUrls } from "@/lib/products";

export type Budget = "1500" | "3000" | "5000" | "top";
export type Priority = "camera" | "bateria" | "compacto";
export type Answers = { budget: Budget; priority: Priority; seminovo: boolean };

const MAX: Record<Budget, number> = { "1500": 1500, "3000": 3000, "5000": 5000, top: Infinity };
const generation = (name: string) => Number(name.match(/\d+/)?.[0] ?? 0);

/** Até 3 iPhones da loja que cabem no orçamento, ordenados pelo que a pessoa disse que importa. */
export function pickIphones(products: ProductWithUrls[], a: Answers) {
  const big = (n: string) => /max|plus/i.test(n);
  const score = (n: string) =>
    a.priority === "camera" ? (/pro/i.test(n) ? 2 : 0)
    : a.priority === "bateria" ? (big(n) ? 2 : 0)
    : (!big(n) ? 2 : 0) + (/mini/i.test(n) ? 1 : 0);
  return products
    .filter((p) => p.category !== "xiaomi" && p.price != null && p.price <= MAX[a.budget])
    .filter((p) => a.seminovo || p.category !== "iphone_seminovo")
    .sort((x, y) => score(y.name) - score(x.name) || generation(y.name) - generation(x.name) || x.price! - y.price!)
    .slice(0, 3);
}
