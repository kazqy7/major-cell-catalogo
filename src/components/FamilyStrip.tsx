import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { formatPrice, isComingSoon, productsQuery, type Category, type ProductWithUrls } from "@/lib/products";
import { specFor } from "@/lib/iphone-specs";

/** Nome do modelo sem armazenamento/cor, ex.: "iPhone 17 Pro Max". */
const modelOf = (name: string) => name.match(/iPhone\s+(?:\d+|XR)(\s+Pro)?(\s+Max)?/i)?.[0] ?? name;

/**
 * "Conheça a família": um cartão por modelo da categoria, do mais novo para o mais antigo,
 * com 3 pontos fortes e o menor preço da loja. Como a fileira de modelos da página de iPhone da Apple.
 */
export function FamilyStrip({ category }: { category: Category }) {
  const { data } = useSuspenseQuery(productsQuery());
  const byModel = new Map<string, ProductWithUrls>();
  for (const p of data) {
    if (p.category !== category || isComingSoon(p) || !specFor(p.name)) continue;
    const m = modelOf(p.name);
    const cur = byModel.get(m);
    if (!cur || (p.price ?? Infinity) < (cur.price ?? Infinity)) byModel.set(m, p);
  }
  const models = [...byModel.entries()].sort(
    ([, a], [, b]) => specFor(b.name)!.chipGen - specFor(a.name)!.chipGen || specFor(b.name)!.screenIn - specFor(a.name)!.screenIn,
  );
  if (models.length < 2) return null;

  return (
    <section aria-labelledby="familia" className="mx-auto max-w-7xl pt-10">
      <div className="flex items-end justify-between gap-4 px-5">
        <h2 id="familia" className="text-2xl font-semibold md:text-3xl">Conheça a família</h2>
        <Link to="/comparar" className="shrink-0 text-sm text-primary hover:underline">Comparar modelos</Link>
      </div>
      {/* Fileira que rola para o lado no celular; os cartões têm a mesma altura e o preço fica sempre embaixo. */}
      <ul className="mt-6 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none]">
        {models.map(([model, p]) => {
          const s = specFor(p.name)!;
          return (
            <li key={model} className="w-[70%] max-w-[260px] shrink-0 snap-start sm:w-[230px]">
              <Link to="/produto/$id" params={{ id: p.id }} className="flex h-full flex-col rounded-3xl border border-white/10 p-4 text-center transition-colors hover:border-primary/60">
                <div className="aspect-square w-full overflow-hidden rounded-2xl bg-showcase p-4">
                  {p.imageUrls[0] && <img src={p.imageUrls[0]} alt={model} width={160} height={160} loading="lazy" className="h-full w-full object-contain" />}
                </div>
                <p className="mt-4 text-lg font-semibold text-foreground">{model}</p>
                <ul className="mt-3 flex-1 space-y-1 text-sm text-muted-foreground">
                  <li>Tela de {s.screen.match(/^[\d,]+"/)?.[0]}{/ProMotion/.test(s.screen) ? " com ProMotion" : ""}</li>
                  <li>Chip {s.chip.replace(/\s*\(.*\)/, "")}</li>
                  <li>Até {s.videoHours} h de vídeo</li>
                </ul>
                <p className="mt-4 text-sm text-muted-foreground">a partir de</p>
                <p className="text-lg font-semibold text-foreground">{formatPrice(p.price) ?? "Consulte"}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
