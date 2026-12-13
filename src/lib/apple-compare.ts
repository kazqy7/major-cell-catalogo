import data from "./apple-compare.json";

/** Ficha "Resumo" da página de comparar da Apple (apple.com/br/iphone/compare), por modelo. */
export type AppleSpec = Record<"tela" | "design" | "resistencia" | "chip" | "bateria" | "frontal" | "cameras" | "abertura" | "ai" | "seguranca" | "conector" | "magsafe", string[]>;

const SPECS = data as Record<string, AppleSpec>;

export function appleSpec(name: string): AppleSpec | null {
  const m = name.toLowerCase().match(/iphone\s+(?:\d+|xr)(\s+pro)?(\s+max)?/);
  return m ? SPECS[m[0].replace(/\s+/g, " ").trim()] ?? null : null;
}

/** Quantas lentes traseiras, pela descrição do sistema de câmera. */
export const lensCount = (s: AppleSpec) => {
  const t = s.cameras[0] ?? "";
  return /pro|teleobjetiva/i.test(t) ? 3 : /dupla/i.test(t) ? 2 : 1;
};
export const inches = (s: AppleSpec) => Number((s.tela[0]?.match(/[\d,]+/)?.[0] ?? "6,1").replace(",", ".")) || 6.1;
export const videoHours = (s: AppleSpec) => Number(s.bateria[0]?.match(/\d+/)?.[0] ?? 0);
