import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { isAccessory, priceText, productsQuery } from "@/lib/products";

const modelIn = (s: string) => s.toLowerCase().match(/iphone\s+(?:\d+|xr)(?:\s+pro)?(?:\s+max)?/)?.[0].replace(/\s+/g, " ") ?? null;

/** "iPhone 15 Pro" a partir do nome do aparelho, para já vir escolhido na página do acessório. */
const modelName = (name: string) => name.match(/iPhone\s+(?:\d+e?|XR|Air)(?:\s+(?:Pro|Plus|mini))?(?:\s+Max)?/i)?.[0];

/** Acessório serve para o iPhone se o nome dele cita esse modelo, ou se não cita modelo nenhum (ex.: fonte USB-C). */
export const fitsIphone = (accessoryName: string, iphoneName: string) => {
  const m = modelIn(accessoryName);
  return m == null || m === modelIn(iphoneName);
};

/**
 * "Combina com seu iPhone" na página do aparelho, como o "É melhor com o iPhone" da Apple.
 * Some sozinho enquanto a loja não tiver acessório cadastrado que sirva.
 */
export function AccessoryMatch({ iphoneName }: { iphoneName: string }) {
  const { data } = useQuery(productsQuery({ accessories: true }));
  const model = modelName(iphoneName);
  const items = (data ?? []).filter((p) => isAccessory(p) && fitsIphone(p.name, iphoneName)).slice(0, 4);
  if (!items.length) return null;
  return (
    <section aria-labelledby="combina" className="mt-14">
      <h2 id="combina" className="text-xl font-semibold">Combina com seu iPhone</h2>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((a) => (
          <li key={a.id}>
            <Link to="/produto/$id" params={{ id: a.id }} search={model ? { modelo: model } : {}} className="flex h-full flex-col rounded-2xl border border-white/10 p-3 text-center transition-colors hover:border-primary/60">
              <div className="aspect-square w-full overflow-hidden rounded-xl bg-showcase p-3">
                {a.imageUrls[0] && <img src={a.imageUrls[0]} alt={a.name} width={160} height={160} loading="lazy" className="h-full w-full object-contain" />}
              </div>
              <p className="mt-3 flex-1 text-sm font-medium leading-tight">{a.name}</p>
              <p className="mt-2 text-sm font-semibold">{priceText(a) ?? "Consulte"}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
