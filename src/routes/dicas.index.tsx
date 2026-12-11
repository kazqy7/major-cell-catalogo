import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { DICAS } from "@/lib/dicas";
import { absUrl } from "@/lib/seo";

export const Route = createFileRoute("/dicas/")({
  head: () => ({
    meta: [
      { title: "Dicas para o seu iPhone | Major Cell" },
      { name: "description", content: "Vídeos curtos da Major Cell, em Montes Claros, explicando os defeitos mais comuns do iPhone: tela, bateria, carga e água." },
      { property: "og:title", content: "Dicas para o seu iPhone | Major Cell" },
      { property: "og:url", content: absUrl("/dicas") },
    ],
    links: [{ rel: "canonical", href: absUrl("/dicas") }],
  }),
  component: DicasPage,
});

function DicasPage() {
  return (
    <>
      <PageHeader title="Dicas" subtitle="Vídeos curtos explicando os defeitos mais comuns do iPhone e o que fazer em cada caso." />
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 py-12 md:grid-cols-3 md:gap-6">
        {DICAS.map((d) => (
          <Link key={d.slug} to="/dicas/$slug" params={{ slug: d.slug }} className="group block overflow-hidden rounded-2xl bg-card">
            <img src={`/dicas/${d.slug}.webp`} alt="" width={540} height={960} loading="lazy" decoding="async" className="aspect-[9/16] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
            <div className="p-3 sm:p-4">
              <h2 className="text-sm font-semibold leading-snug sm:text-base">{d.title}</h2>
              <p className="mt-1 hidden text-sm text-muted-foreground sm:block">{d.summary}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
