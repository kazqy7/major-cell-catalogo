import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage, catalogError } from "@/components/CategoryPage";
import { comingSoonQuery, productsQuery } from "@/lib/products";

export const Route = createFileRoute("/acessorios")({
  head: () => ({
    meta: [
      { title: "Acessórios para celular | Major Cell" },
      { name: "description", content: "Capas, películas, carregadores e fones na Major Cell." },
      { property: "og:title", content: "Acessórios para celular | Major Cell" },
    ],
  }),
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(productsQuery({ accessories: true })), context.queryClient.ensureQueryData(comingSoonQuery())]),
  errorComponent: catalogError,
  component: () => <CategoryPage title="Acessórios" subtitle="Capas para todos os iPhones. Escolha o modelo e consulte pelo WhatsApp." category="acessorio" />,
});
