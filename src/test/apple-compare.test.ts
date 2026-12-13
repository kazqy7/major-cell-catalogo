import { describe, expect, it } from "vitest";
import { appleSpec, inches, lensCount, videoHours } from "@/lib/apple-compare";

describe("ficha da Apple", () => {
  it("acha o modelo pelo nome do catálogo", () => {
    expect(appleSpec("iPhone 17 Pro Max 256 GB")?.chip[0]).toBe("Chip A19 Pro");
    expect(appleSpec("iPhone XR")?.chip[0]).toBe("Chip A12 Bionic");
    expect(appleSpec("Redmi A5")).toBeNull();
  });
  it("tira lentes, polegadas e horas da ficha", () => {
    expect(lensCount(appleSpec("iPhone 16 Pro Max")!)).toBe(3);
    expect(lensCount(appleSpec("iPhone 13")!)).toBe(2);
    expect(lensCount(appleSpec("iPhone XR")!)).toBe(1);
    expect(inches(appleSpec("iPhone 18 Pro Max")!)).toBe(6.9);
    expect(videoHours(appleSpec("iPhone 14")!)).toBe(20);
  });
});
