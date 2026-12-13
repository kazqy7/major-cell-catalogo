// Gera versões leves (800 px, WebP) das fotos oficiais em public/fotos e a lista em src/lib/photo-small.json.
// Rodar de novo quando o admin cadastrar fotos novas: `node --env-file=.env scripts/fotos-pequenas.mjs`.
// Precisa do cwebp instalado (brew install webp). Foto que não estiver na lista continua vindo do endereço original.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const ORIGIN = "https://major-cell-catalogo.lovable.app/api/public/product-image/";
const EXTRA = ["official/g-17pm-cosmicorange-1.jpg", "official/mfr-redmi-note-15-pro-5g.jpg", "official/g-iphone18pro-burgundy.jpg"];
const OUT = "public/fotos";
// Algumas fotos tiveram o fundo trocado por branco puro à mão (recorte do macOS): o script não refaz arquivo que já existe, não apagar.

const res = await fetch(`${process.env.SUPABASE_URL}/rest/v1/products?select=images,photo_colors,colors`, {
  headers: { apikey: process.env.SUPABASE_PUBLISHABLE_KEY },
});
if (!res.ok) throw new Error(`Não consegui ler os produtos: ${res.status}`);
const paths = new Set(EXTRA);
for (const p of await res.json()) {
  for (const i of p.images ?? []) paths.add(i);
  for (const c of p.photo_colors ?? []) for (const i of c.images ?? []) paths.add(i);
  for (const c of p.colors ?? []) if (c.image) paths.add(c.image); // fotos das cores em estoque
}

mkdirSync(OUT, { recursive: true });
const done = [];
for (const path of [...paths].filter((p) => /^official\/[A-Za-z0-9._-]+\.(jpe?g|png|webp)$/i.test(p)).sort()) {
  const name = path.slice("official/".length).replace(/\.\w+$/, ".webp");
  const dest = `${OUT}/${name}`;
  if (!existsSync(dest)) {
    const img = await fetch(ORIGIN + encodeURIComponent(path));
    if (!img.ok) { console.warn("pulei", path, img.status); continue; }
    const tmp = `${OUT}/.tmp`;
    writeFileSync(tmp, Buffer.from(await img.arrayBuffer()));
    execFileSync("cwebp", ["-quiet", "-q", "80", "-resize", "800", "0", tmp, "-o", dest]);
  }
  done.push(path);
}
execFileSync("rm", ["-f", `${OUT}/.tmp`]);
writeFileSync("src/lib/photo-small.json", JSON.stringify(done, null, 1) + "\n");
console.log(`${done.length} fotos leves em ${OUT}`);
