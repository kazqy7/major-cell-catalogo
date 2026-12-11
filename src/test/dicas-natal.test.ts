import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DICAS, dicaMessage } from "@/lib/dicas";
import { showNatal } from "@/components/NatalBar";

describe("dicas", () => {
  it("cada dica tem vídeo e capa em public/dicas e slug único", () => {
    for (const d of DICAS) {
      expect(existsSync(`public/dicas/${d.slug}.mp4`), d.slug).toBe(true);
      expect(existsSync(`public/dicas/${d.slug}.webp`), d.slug).toBe(true);
    }
    expect(new Set(DICAS.map((d) => d.slug)).size).toBe(DICAS.length);
    expect(dicaMessage({ topic: "bateria inchada" })).toContain("bateria inchada");
  });
});

describe("faixa de Natal", () => {
  it("aparece até 24/12 e some no dia 25 (Brasília)", () => {
    expect(showNatal(new Date("2026-12-24T23:59:00-03:00"))).toBe(true);
    expect(showNatal(new Date("2026-12-25T00:00:00-03:00"))).toBe(false);
  });
});
