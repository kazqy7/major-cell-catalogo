import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage, catalogError } from "@/components/CategoryPage";
import { comingSoonQuery, productsQuery } from "@/lib/products";

export const Route = createFileRoute("/xiaomi")({
  head: () => ({
    meta: [
      { title: "Xiaomi | Major Cell" },
      { name: "description", content: "Smartphones Xiaomi na Major Cell: tecnologia de ponta, um investimento que vale cada real." },
      { property: "og:title", content: "Xiaomi | Major Cell" },
      { property: "og:description", content: "Smartphones Xiaomi na Major Cell: tecnologia de ponta, um investimento que vale cada real." },
    ],
  }),
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(productsQuery()), context.queryClient.ensureQueryData(comingSoonQuery())]),
  errorComponent: catalogError,
  component: () => <CategoryPage title="Xiaomi" subtitle="Smartphones Xiaomi na Major Cell: tecnologia de ponta, um investimento que vale cada real." category="xiaomi" />,
});
