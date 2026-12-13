import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Suspense } from "react";
import { CatalogSkeleton } from "@/components/Catalog";
import { catalogError } from "@/components/CategoryPage";
import { ProductCard } from "@/components/ProductCard";
import { productsQuery } from "@/lib/products";
import { giftBands } from "@/lib/presentes";
import { showNatal } from "@/components/NatalBar";
import ornaments from "@/assets/natal-major-cell-cereja.webp";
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
  return (
    <>
      <section className="gift-guide-heading">
        <div className="guide-intro">
          <div className="guide-title">
            <h1>Presentes de Natal</h1>
            <p>Escolha um celular pela faixa de preço.</p>
          </div>
          {showNatal() && <img className="guide-ornaments" src={ornaments} alt="" width={512} height={512} />}
        </div>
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
          <div className="mt-6 grid grid-cols-2 gap-x-3 sm:gap-x-5 lg:grid-cols-3">
            {b.items.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </section>
      ))}
      </div>
    </>
  );
}
