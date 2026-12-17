import { photoUrl as imageUrl } from "./product-photo";
import { queryOptions } from "@tanstack/react-query";
import type { Database } from "@/integrations/supabase/types";

export type Product = Database["public"]["Tables"]["products"]["Row"];
export type Category = Database["public"]["Enums"]["product_category"];
export type ProductWithUrls = Product & { imageUrls: string[] };

export type DeviceCategory = Exclude<Category, "acessorio">;
export const CATEGORIES: { value: DeviceCategory; label: string; slug: string; blurb: string }[] = [
  { value: "iphone_novo", label: "iPhones novos", slug: "/iphones-novos", blurb: "Lacrados, com garantia e procedência." },
  { value: "iphone_seminovo", label: "iPhones seminovos", slug: "/iphones-seminovos", blurb: "Selecionados e revisados um a um." },
  { value: "xiaomi", label: "Xiaomi", slug: "/xiaomi", blurb: "Tecnologia de ponta: um investimento que vale cada real." },
];

/** Acessórios ficam fora de CATEGORIES (vitrine, filtros, menu) até a loja cadastrar os primeiros; o painel usa esta lista. */
export const ACCESSORY = { value: "acessorio" as Category, label: "Acessórios", slug: "/acessorios", blurb: "Capas, películas, carregadores e fones." };
export const ALL_CATEGORIES = [...CATEGORIES, ACCESSORY];
export const isAccessory = (p: Pick<Product, "category">) => p.category === "acessorio";

export const categoryLabel = (c: Category) => ALL_CATEGORIES.find((x) => x.value === c)?.label ?? c;
export const conditionLabel = (c: Category) =>
  c === "iphone_seminovo" ? "Seminovo" : c === "acessorio" ? "Acessório" : "Novo";

/** Acessórios têm um preço para vários modelos: o site mostra "a partir de". */
export const priceText = (p: Pick<Product, "category" | "price">) => {
  const v = formatPrice(p.price);
  return v && p.category === "acessorio" ? `a partir de ${v}` : v;
};

/** Mensagem do WhatsApp de um acessório, com o modelo de iPhone que o cliente escolheu. */
export const accessoryMessage = (p: Pick<Product, "name" | "price" | "category">, iphone: string) =>
  `Olá, Major Cell! Quero a ${p.name} para o ${iphone}${p.price != null ? ` (${priceText(p)})` : ""}. Tem disponível?`;

export const formatPrice = (p: number | null) =>
  p == null ? null : p.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const BUCKET = "product-images";

// O cliente do banco é pesado e os dados da primeira tela já vêm do servidor, então ele só baixa quando for usado.
const db = () => import("@/integrations/supabase/client").then((m) => m.supabase);

function withUrls(products: Product[]): ProductWithUrls[] {
  return products.map((p) => ({
    ...p,
    imageUrls: p.images.filter(Boolean).map(imageUrl),
  }));
}

export const isComingSoon = (p: Pick<Product, "status">) => p.status === "em_breve";

/** WhatsApp text for a launch that the store has not priced or stocked yet. */
export const comingSoonMessage = (p: Pick<Product, "name">, color?: string | null) =>
  `Olá! Gostaria de saber sobre o lançamento ${p.name}${color ? ` na cor ${color}` : ""}. Vocês terão esse modelo? Qual será o preço?`;

/** Esgotado: a pessoa pede para ser avisada; a loja guarda a conversa no WhatsApp com a etiqueta que quiser. */
export const restockMessage = (p: Pick<Product, "name" | "storage">, color?: string | null) =>
  `Olá! Quero ser avisado(a) quando o ${p.name}${p.storage ? ` ${p.storage}` : ""}${color ? ` na cor ${color}` : ""} chegar na Major Cell.`;

/** Natal: a pessoa avisa que é presente, para a loja já tratar como tal. */
export const giftMessage = (p: Pick<Product, "name" | "storage">, color?: string | null) =>
  `Olá! Quero comprar o ${p.name}${p.storage ? ` ${p.storage}` : ""}${color ? ` na cor ${color}` : ""} de presente de Natal.`;

/** Coming-soon launches: shown separately, never counted as stock. */
export const comingSoonQuery = () =>
  queryOptions({
    queryKey: ["products", "em_breve"],
    queryFn: async () => {
      const supabase = await db();
      const { data, error } = await supabase
        .from("products").select("*").eq("status", "em_breve")
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return withUrls((data ?? []).filter((p) => p.category !== "acessorio"));
    },
  });

/** accessories: inclui os acessórios; sem ele, só aparelhos (todas as páginas de celular continuam iguais). */
export const productsQuery = (opts: { includeSold?: boolean; accessories?: boolean } = {}) =>
  queryOptions({
    queryKey: ["products", opts.includeSold ? "all" : "available", opts.accessories ? "com-acessorios" : "aparelhos"],
    queryFn: async () => {
      const supabase = await db();
      let q = supabase
        .from("products")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true });
      if (!opts.includeSold) q = q.eq("status", "disponivel");
      const { data, error } = await q;
      if (error) throw error;
      // Filtro aqui e não na consulta: assim funciona mesmo antes de "acessorio" existir no banco.
      return withUrls((data ?? []).filter((p) => opts.accessories || p.category !== "acessorio"));
    },
  });

export const productQuery = (id: string) =>
  queryOptions({
    queryKey: ["product", id],
    queryFn: async () => {
      const supabase = await db();
      const { data, error } = await supabase.from("products").select("*").eq("id", id).maybeSingle();
      if (error) throw error;
      if (!data) return null;
      return withUrls([data])[0];
    },
  });

export type ProductColor = { name: string; image: string | null; available: boolean };

export function parseColors(raw: unknown): ProductColor[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((c): c is { name?: unknown; image?: unknown; available?: unknown } => !!c && typeof c === "object")
    .map((c) => ({
      name: typeof c.name === "string" ? c.name.trim() : "",
      image: typeof c.image === "string" && c.image ? c.image : null,
      available: c.available === true,
    }))
    .filter((c) => c.name);
}

export const colorImageUrl = (path: string) => imageUrl(path);

/** Official photo colors: visual only, never tied to stock. */
export type PhotoColor = { name: string; hex: string | null; images: string[] };

export function parsePhotoColors(raw: unknown): PhotoColor[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((c): c is { name?: unknown; hex?: unknown; images?: unknown } => !!c && typeof c === "object")
    .map((c) => ({
      name: typeof c.name === "string" ? c.name.trim() : "",
      hex: typeof c.hex === "string" && /^#[0-9a-f]{6}$/i.test(c.hex) ? c.hex : null,
      images: Array.isArray(c.images) ? c.images.filter((i): i is string => typeof i === "string" && !!i).map(imageUrl) : [],
    }))
    .filter((c) => c.name && c.images.length > 0);
}

/** Shared template for the WhatsApp consultation message of a device. */
export const waDeviceMessage = (d: {
  name: string;
  seminovo?: boolean;
  storage?: string | null;
  color?: string | null;
  batteryHealth?: number | null | undefined;
  price?: number | null;
}) => {
  const lines: (string | null)[] = [
    "Olá! Tudo bem? Gostaria de saber mais sobre este aparelho da Major Cell:",
    "",
    `📱 ${d.name}${d.seminovo ? " (Seminovo)" : ""}`,
    d.storage ? `💾 Armazenamento: ${d.storage}` : null,
    d.color ? `🎨 Cor: ${d.color}` : null,
    d.batteryHealth != null ? `🔋 Saúde da bateria: ${d.batteryHealth}%` : null,
    d.price != null ? `💰 Preço: ${formatPrice(d.price)}` : null,
    "",
    "Tenho interesse em comprar e gostaria de conhecer as condições de pagamento e a disponibilidade.",
    "",
    "Pode me ajudar a encontrar a melhor opção para fechar negócio?",
    "",
    "Aguardo seu retorno!",
  ];
  return lines.filter((l): l is string => l !== null).join("\n");
};

export const productMessage = (
  p: Pick<Product, "name" | "model" | "storage" | "color" | "price" | "description" | "ram"> &
    Partial<Pick<Product, "category" | "battery_health" | "offer_active" | "offer_price" | "offer_ends_at">>,
  chosenColor?: string | null,
) => {
  const offerLive =
    p.offer_active === true &&
    p.offer_price != null &&
    (!p.offer_ends_at || new Date(p.offer_ends_at).getTime() > Date.now());
  return waDeviceMessage({
    name: p.name,
    seminovo: p.category === "iphone_seminovo",
    storage: p.storage,
    color: chosenColor ?? p.color,
    batteryHealth: p.category === "iphone_seminovo" ? p.battery_health : null,
    price: offerLive && p.offer_price != null ? p.offer_price : p.price,
  });
};

/** Generation (iPhone) or family (Redmi/Xiaomi) used to group the catalog. */
export function groupKey(p: Pick<Product, "name"> & Partial<Pick<Product, "category">>): string {
  const n = p.name.trim();
  if (p.category === "acessorio") return /^capa/i.test(n) ? "Capas" : "Outros acessórios";
  const ip = n.match(/^iPhone\s+(\d+)/i);
  if (ip) return `iPhone ${ip[1]}`;
  const rd = n.match(/^(Redmi\s+(?:Note\s+\d+|[A-Z]?\d+[A-Z]?)(?:\s+Pro)?)/i);
  if (rd) return rd[1]!;
  return n;
}
