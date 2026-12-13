import { describe, expect, it } from "vitest";
import { fitsIphone } from "@/components/AccessoryMatch";

describe("fitsIphone", () => {
  it("mostra acessório do mesmo modelo", () => expect(fitsIphone("Capa iPhone 15 Pro", "iPhone 15 Pro")).toBe(true));
  it("esconde acessório de outro modelo", () => {
    expect(fitsIphone("Película iPhone 15 Pro Max", "iPhone 15 Pro")).toBe(false);
    expect(fitsIphone("Capa iPhone 15", "iPhone 16")).toBe(false);
  });
  it("acessório sem modelo serve em todos", () => expect(fitsIphone("Fonte USB-C 20 W", "iPhone 11")).toBe(true));
});
