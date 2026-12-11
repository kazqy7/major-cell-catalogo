import small from "./photo-small.json";

// O serviço de imagens da loja lê a galeria privada e entrega apenas fotos de produtos.
const photoOrigin = "https://major-cell-catalogo.lovable.app";
const SMALL = new Set(small);

/** Foto original (1200 px), para prévias de link e para o próprio serviço de imagens. */
export function productPhotoUrl(path: string) {
  return `${photoOrigin}/api/public/product-image/${encodeURIComponent(path)}`;
}

/** Foto para mostrar no site: a versão leve de public/fotos quando existe (scripts/fotos-pequenas.mjs), senão a original. */
export function photoUrl(path: string) {
  return SMALL.has(path) ? `/fotos/${path.slice("official/".length).replace(/\.\w+$/, ".webp")}` : productPhotoUrl(path);
}
