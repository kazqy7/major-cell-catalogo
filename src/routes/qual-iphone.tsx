import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Suspense, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { CatalogSkeleton } from "@/components/Catalog";
import { catalogError } from "@/components/CategoryPage";
import { ProductCard } from "@/components/ProductCard";
import { productsQuery } from "@/lib/products";
import { pickIphones, type Answers, type Budget, type Priority } from "@/lib/qual-iphone";
import { absUrl } from "@/lib/seo";

export const Route = createFileRoute("/qual-iphone")({
  head: () => ({
    meta: [
      { title: "Qual iPhone comprar? Responda 3 perguntas | Major Cell" },
      { name: "description", content: "Diga quanto quer gastar e o que mais importa, e veja os iPhones da Major Cell que combinam com você. Montes Claros, MG." },
      { property: "og:title", content: "Qual iPhone comprar? | Major Cell" },
      { property: "og:url", content: absUrl("/qual-iphone") },
    ],
    links: [{ rel: "canonical", href: absUrl("/qual-iphone") }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery()),
  errorComponent: catalogError,
  component: () => (
    <Suspense fallback={<CatalogSkeleton />}>
      <Quiz />
    </Suspense>
  ),
});

const QUESTIONS = [
  {
    key: "budget",
    title: "Quanto você quer gastar?",
    options: [
      { value: "1500", label: "Até R$ 1.500" },
      { value: "3000", label: "Até R$ 3.000" },
      { value: "5000", label: "Até R$ 5.000" },
      { value: "top", label: "O valor não importa" },
    ],
  },
  {
    key: "priority",
    title: "O que mais importa para você?",
    options: [
      { value: "camera", label: "Câmera", hint: "Fotos e vídeos melhores" },
      { value: "bateria", label: "Bateria e tela grande", hint: "Dura o dia todo" },
      { value: "compacto", label: "Tamanho menor", hint: "Cabe bem na mão e no bolso" },
    ],
  },
  {
    key: "seminovo",
    title: "Aceita um seminovo?",
    options: [
      { value: "sim", label: "Sim", hint: "Revisado, com 90 dias de garantia" },
      { value: "nao", label: "Não, só novo" },
    ],
  },
] as const;

function Quiz() {
  const { data } = useSuspenseQuery(productsQuery());
  const [step, setStep] = useState(0);
  const [raw, setRaw] = useState<Record<string, string>>({});
  const top = useRef<HTMLDivElement>(null);

  const choose = (key: string, value: string) => {
    setRaw((r) => ({ ...r, [key]: value }));
    setStep((s) => s + 1);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const restart = () => { setRaw({}); setStep(0); };

  const done = step >= QUESTIONS.length;
  const answers: Answers | null = done
    ? { budget: raw["budget"] as Budget, priority: raw["priority"] as Priority, seminovo: raw["seminovo"] === "sim" }
    : null;
  const result = answers ? pickIphones(data, answers) : null;
  const picks = result?.items ?? [];
  const q = QUESTIONS[Math.min(step, QUESTIONS.length - 1)]!;

  return (
    <div ref={top} className="mx-auto max-w-3xl scroll-mt-24 px-5 py-14 md:py-20">
      {!done ? (
        <>
          <p className="text-sm text-muted-foreground">Pergunta {step + 1} de {QUESTIONS.length}</p>
          <h1 className="mt-2 text-4xl font-semibold leading-tight md:text-5xl">{q.title}</h1>
          <div className="mt-10 grid gap-3">
            {q.options.map((o) => (
              <button
                key={o.value}
                type="button"
                onClick={() => choose(q.key, o.value)}
                className="flex min-h-16 flex-col items-start justify-center rounded-2xl hairline px-5 py-4 text-left transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="text-lg font-semibold">{o.label}</span>
                {"hint" in o && <span className="text-sm text-muted-foreground">{o.hint}</span>}
              </button>
            ))}
          </div>
          {step > 0 && (
            <button type="button" onClick={() => setStep((s) => s - 1)} className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar
            </button>
          )}
        </>
      ) : (
        <>
          <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
            {result?.overBudget ? "Os mais próximos do seu orçamento" : picks.length ? "Estes combinam com você" : "Nenhum iPhone disponível agora"}
          </h1>
          <p className="mt-3 text-muted-foreground">
            {result?.overBudget
              ? answers?.seminovo
                ? "Nenhum iPhone cabe nesse valor agora. Estes são os mais baratos da loja."
                : "Nenhum iPhone novo cabe nesse valor. Estes são os novos mais baratos, ou responda de novo aceitando seminovo."
              : picks.length
                ? "Toque em um para ver os detalhes ou chame a gente no WhatsApp."
                : "Veja todos os aparelhos da loja."}
          </p>
          {picks.length > 0 && (
            <div className="mt-8 grid grid-cols-2 gap-x-3 sm:gap-x-5 md:grid-cols-3">
              {picks.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
          <div className="mt-10 flex flex-wrap gap-3">
            <button type="button" onClick={restart} className="rounded-full hairline px-5 py-3 text-sm hover:text-primary">Responder de novo</button>
            <Link to="/catalogo" className="rounded-full hairline px-5 py-3 text-sm hover:text-primary">Ver todos os aparelhos</Link>
          </div>
        </>
      )}
    </div>
  );
}
