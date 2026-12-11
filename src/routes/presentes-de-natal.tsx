import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { CatalogSkeleton } from "@/components/Catalog";
import { catalogError } from "@/components/CategoryPage";
import { ProductCard } from "@/components/ProductCard";
import { productsQuery } from "@/lib/products";
import { giftBands } from "@/lib/presentes";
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
    <>
      <PageHeader title="Presentes de Natal" subtitle="Celulares separados por quanto você quer gastar. Todos com garantia e atendimento direto pelo WhatsApp." />
      <div className="mx-auto max-w-7xl px-5 py-8">
        <Suspense fallback={<CatalogSkeleton />}>
          <Bands />
        </Suspense>
      </div>
    </>
  ),
});

function Bands() {
  const { data } = useSuspenseQuery(productsQuery());
  const bands = giftBands(data).filter((b) => b.items.length > 0);
  return (
    <>
      <nav aria-label="Faixas de preço" className="flex flex-wrap justify-center gap-2">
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
    </>
  );
}
