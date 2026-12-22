import { Suspense } from "react";
import appleIcon from "@/assets/apple-category.svg";
import xiaomiIcon from "@/assets/xiaomi-category.svg";
import { PageHeader } from "./PageHeader";
import { Catalog, CatalogSkeleton } from "./Catalog";
import { FamilyStrip } from "./FamilyStrip";
import { BuyExtras } from "./BuyExtras";
import { FilmOffer } from "./FilmOffer";
import type { Category } from "@/lib/products";

const CATEGORY_ICONS: Partial<Record<Category, string>> = {
  iphone_novo: appleIcon,
  iphone_seminovo: appleIcon,
  xiaomi: xiaomiIcon,
};

export function CategoryPage({ title, subtitle, category }: { title: string; subtitle: string; category?: Category | undefined }) {
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} icon={category && CATEGORY_ICONS[category]} />
      {category === "iphone_novo" && <Suspense fallback={null}><FamilyStrip category={category} /></Suspense>}
      <div className="mx-auto max-w-7xl px-5 py-12">
        {category === "acessorio" && <FilmOffer className="mb-10" />}
        <Suspense fallback={<CatalogSkeleton />}>
          <Catalog fixedCategory={category} />
        </Suspense>
      </div>
      {(category === "iphone_novo" || category === "iphone_seminovo") && <BuyExtras />}
    </>
  );
}

export const catalogError = ({ error }: { error: unknown }) => (
  <div className="mx-auto max-w-xl px-5 py-24 text-center">
    <h2 className="text-2xl font-semibold">Não foi possível carregar os aparelhos</h2>
    <p className="mt-2 text-muted-foreground">Verifique sua conexão e tente novamente em instantes.</p>
    <p className="mt-4 text-xs text-muted-foreground/60">{error instanceof Error ? error.message : ""}</p>
  </div>
);
