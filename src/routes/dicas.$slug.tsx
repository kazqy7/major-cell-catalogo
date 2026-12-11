import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Fragment } from "react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { DICAS, dicaBySlug, dicaMessage, type Dica } from "@/lib/dicas";
import { absUrl, breadcrumbJsonLd, ldScript } from "@/lib/seo";

const crumbs = (d: Dica) => [
  { name: "Início", path: "/" },
  { name: "Dicas", path: "/dicas" },
  { name: d.title, path: `/dicas/${d.slug}` },
];

/** Ficha do vídeo para o Google mostrar a capa e a duração na busca. */
const videoJsonLd = (d: Dica) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: d.title,
  description: d.summary,
  thumbnailUrl: absUrl(`/dicas/${d.slug}.webp`),
  contentUrl: absUrl(`/dicas/${d.slug}.mp4`),
  uploadDate: `${d.date}T12:00:00-03:00`,
  duration: `PT${d.seconds}S`,
  inLanguage: "pt-BR",
});

export const Route = createFileRoute("/dicas/$slug")({
  loader: ({ params }) => {
    const dica = dicaBySlug(params.slug);
    if (!dica) throw notFound();
    return { dica };
  },
  head: ({ loaderData }) => {
    const d = loaderData?.dica;
    if (!d) return { meta: [{ title: "Dica | Major Cell" }] };
    const t = `${d.title} | Major Cell`;
    return {
      meta: [
        { title: t },
        { name: "description", content: `${d.summary} Vídeo da Major Cell, assistência técnica em Montes Claros.` },
        { property: "og:title", content: t },
        { property: "og:description", content: d.summary },
        { property: "og:url", content: absUrl(`/dicas/${d.slug}`) },
        { property: "og:image", content: absUrl(`/dicas/${d.slug}.webp`) },
      ],
      links: [{ rel: "canonical", href: absUrl(`/dicas/${d.slug}`) }],
      scripts: [ldScript(videoJsonLd(d)), ldScript(breadcrumbJsonLd(crumbs(d)))],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="text-2xl font-semibold">Dica não encontrada</h1>
      <Link to="/dicas" className="mt-6 inline-block text-primary">Ver todas as dicas</Link>
    </div>
  ),
  component: DicaPage,
});

function DicaPage() {
  const { dica: d } = Route.useLoaderData();
  const others = DICAS.filter((x) => x.slug !== d.slug).slice(0, 3);
  return (
    <div className="mx-auto max-w-5xl px-5 py-8 md:py-12">
      <Breadcrumb>
        <BreadcrumbList className="flex-nowrap">
          {crumbs(d).map((c, i, all) =>
            i < all.length - 1 ? (
              <Fragment key={c.path}>
                <BreadcrumbItem className="shrink-0">
                  <BreadcrumbLink asChild><Link to={c.path}>{c.name}</Link></BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </Fragment>
            ) : (
              <BreadcrumbItem key={c.path} className="min-w-0">
                <BreadcrumbPage className="truncate">{c.name}</BreadcrumbPage>
              </BreadcrumbItem>
            ),
          )}
        </BreadcrumbList>
      </Breadcrumb>
      <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,340px)_1fr] md:gap-12">
        <video
          src={`/dicas/${d.slug}.mp4`}
          poster={`/dicas/${d.slug}.webp`}
          controls
          playsInline
          preload="none"
          width={540}
          height={960}
          className="mx-auto aspect-[9/16] w-full max-w-[340px] rounded-3xl bg-card"
        />
        <article>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{d.title}</h1>
          {d.paragraphs.map((p) => (
            <p key={p} className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{p}</p>
          ))}
          {d.tips && (
            <ul className="mt-6 space-y-2 rounded-2xl bg-card p-5">
              {d.tips.map((t) => (
                <li key={t} className="text-sm leading-relaxed md:text-base">• {t}</li>
              ))}
            </ul>
          )}
          <div className="mt-8 rounded-3xl bg-card p-6">
            <p className="font-semibold">Aconteceu com o seu celular?</p>
            <p className="mt-1 text-sm text-muted-foreground">A Major Cell avalia o aparelho de graça e explica qual reparo faz sentido.</p>
            <WhatsAppButton message={dicaMessage(d)} className="mt-4 w-full px-6 py-3.5 text-base">Pedir avaliação grátis</WhatsAppButton>
            <Link to="/assistencia" className="mt-4 block text-center text-sm text-primary hover:underline">Ver todos os serviços de assistência</Link>
          </div>
        </article>
      </div>
      <section className="mt-16">
        <h2 className="text-xl font-semibold">Outras dicas</h2>
        <div className="mt-4 grid grid-cols-3 gap-3 md:gap-6">
          {others.map((o) => (
            <Link key={o.slug} to="/dicas/$slug" params={{ slug: o.slug }} className="block overflow-hidden rounded-2xl bg-card">
              <img src={`/dicas/${o.slug}.webp`} alt="" width={540} height={960} loading="lazy" decoding="async" className="aspect-[9/16] w-full object-cover" />
              <p className="p-2 text-xs font-medium leading-snug sm:p-3 sm:text-sm">{o.title}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
