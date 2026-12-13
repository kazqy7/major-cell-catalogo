import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage, catalogError } from "@/components/CategoryPage";
import { comingSoonQuery, productsQuery } from "@/lib/products";

// shortcut: página fora do menu e do sitemap enquanto não houver acessórios; ligar os links quando a loja cadastrar os primeiros.
export const Route = createFileRoute("/acessorios")({
  head: () => ({
    meta: [
      { title: "Acessórios para celular | Major Cell" },
      { name: "description", content: "Capas, películas, carregadores e fones na Major Cell." },
      { name: "robots", content: "noindex" },
    ],
  }),
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(productsQuery({ accessories: true })), context.queryClient.ensureQueryData(comingSoonQuery())]),
  errorComponent: catalogError,
  component: () => <CategoryPage title="Acessórios" subtitle="Capas, películas, carregadores e fones." category="acessorio" />,
});
