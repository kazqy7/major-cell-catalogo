import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Suspense, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CatalogSkeleton } from "@/components/Catalog";
import { catalogError } from "@/components/CategoryPage";
import { ProductCard } from "@/components/ProductCard";
import { conditionLabel, formatPrice, parsePhotoColors, productsQuery } from "@/lib/products";
import { isOfferLive } from "@/lib/offers";
import { giftBands } from "@/lib/presentes";
import { showNatal } from "@/components/NatalBar";
import ornaments from "@/assets/natal-major-cell-cereja.jpg";
import { absUrl } from "@/lib/seo";

export const Route = createFileRoute("/presentes-de-natal")({
  head: () => ({
    meta: [
      { title: "Guia de presentes de Natal: celulares por preço | Major Cell" },
      { name: "description", content: "iPhone novo, seminovo com garantia e Xiaomi separados por faixa de preço para o presente de Natal. Major Cell, Montes Claros." },
      { property: "og:title", content: "Guia de presentes de Natal | Major Cell" },
      { property: "og:url", content: absUrl("/presentes-de-natal") },
    ],
    links: [{ rel: "canonical", href: absUrl("/presentes-de-natal") }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery()),
  errorComponent: catalogError,
  component: () => (
    <Suspense fallback={<CatalogSkeleton />}>
      <GiftGuide />
    </Suspense>
  ),
});

function GiftGuide() {
  const { data } = useSuspenseQuery(productsQuery());
  const bands = giftBands(data).filter((b) => b.items.length > 0);
  const featured = data.find((p) => p.name.trim().toLowerCase() === "iphone 18 pro max" && p.status === "disponivel" && p.price != null && p.imageUrls[0]);
  const colors = parsePhotoColors(featured?.photo_colors);
  const [selection, setSelection] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const color = colors[selection] ?? colors[0];
  return (
    <>
      <section className="gift-guide-heading">
        <div className="guide-intro">
          <div className="guide-title">
            <h1>Presentes de Natal</h1>
            <p>Escolha um celular pela faixa de preço.</p>
          </div>
          {showNatal() && <img className="guide-ornaments" src={ornaments} alt="" width={1024} height={1024} />}
        </div>
        {featured && (
          <div className="guide-feature">
            <div className="guide-gallery" ref={track} tabIndex={0} role="region" aria-label="Fotos do aparelho por cor"
              onScroll={({ currentTarget }) => setSelection(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth))}>
              {colors.length ? colors.map(c => <img key={c.name} data-photo={c.images[0].split("/").pop()} src={c.images[0]} alt={featured.name + " · " + c.name} />)
                : <img src={featured.imageUrls[0]} alt={featured.name} />}
            </div>
            <span className="guide-feature-info">
              <strong>{featured.name}</strong>
              <small>{[conditionLabel(featured.category), featured.storage].filter(Boolean).join(" · ")}</small>
              <span>{formatPrice(isOfferLive(featured) ? featured.offer_price : featured.price)}</span>
              {color && <small aria-live="polite">Cor · {color.name}</small>}
              {colors.length > 1 && <span className="guide-arrows">
                <button type="button" aria-label="Cor anterior" disabled={selection === 0} onClick={() => track.current?.children[selection - 1]?.scrollIntoView({ block: "nearest", inline: "center" })}>‹</button>
                <small>{selection + 1}/{colors.length}</small>
                <button type="button" aria-label="Próxima cor" disabled={selection >= colors.length - 1} onClick={() => track.current?.children[selection + 1]?.scrollIntoView({ block: "nearest", inline: "center" })}>›</button>
              </span>}
            </span>
            <Link to="/produto/$id" params={{ id: featured.id }} className="guide-feature-action">Ver aparelho <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        )}
      </section>
      <div className="mx-auto max-w-7xl px-5 py-6">
      <nav aria-label="Faixas de preço" className="guide-bands">
        {bands.map((b) => (
          <a key={b.id} href={`#${b.id}`} className="rounded-full hairline px-4 py-2 text-sm hover:text-primary">{b.title}</a>
        ))}
      </nav>
      {bands.map((b) => (
        <section key={b.id} id={b.id} className="scroll-mt-24 pt-14">
          <h2 className="text-2xl font-semibold md:text-3xl">{b.title}</h2>
          <p className="mt-1 text-muted-foreground">{b.blurb}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {b.items.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </section>
      ))}
      </div>
    </>
  );
}
