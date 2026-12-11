import { describe, expect, it } from "vitest";
import { photoUrl, productPhotoUrl } from "@/lib/product-photo";
import small from "@/lib/photo-small.json";

describe("fotos leves", () => {
  it("usa a versão leve quando existe e a original quando não", () => {
    expect(photoUrl(small[0]!)).toMatch(/^\/fotos\/[^/]+\.webp$/);
    expect(photoUrl("official/nao-existe.jpg")).toBe(productPhotoUrl("official/nao-existe.jpg"));
  });
});
