// O serviço de imagens da loja lê a galeria privada e entrega apenas fotos de produtos.
const photoOrigin = "https://major-cell-catalogo.lovable.app";

export function productPhotoUrl(path: string) {
  return `${photoOrigin}/api/public/product-image/${encodeURIComponent(path)}`;
}
