import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { swatchTone } from "@/lib/color-swatch";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Fragment, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Smartphone, X } from "lucide-react";
import { ALL_CATEGORIES, CATEGORIES, type Category, accessoryMessage, priceText, colorImageUrl, parseColors, parsePhotoColors, categoryLabel, conditionLabel, formatPrice, productMessage, comingSoonMessage, productQuery, restockMessage, giftMessage } from "@/lib/products";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { showNatal } from "@/components/NatalBar";
import { catalogError } from "@/components/CategoryPage";
import { FavoriteButton, StockBadge } from "@/components/FavoriteButton";
import { InstallmentSimulator } from "@/components/InstallmentSimulator";
import { AccessoryMatch } from "@/components/AccessoryMatch";
import { FilmOffer } from "@/components/FilmOffer";
import { TRADE_MODELS } from "@/lib/trade-in";

// Modelos na escolha do acessório: do XR para cima (a lista da troca começa no 11).
const ACCESSORY_MODELS = [...TRADE_MODELS.filter((g) => g.gen !== "SE"), { gen: "XR", models: ["iPhone XR"] }, ...TRADE_MODELS.filter((g) => g.gen === "SE")];
import { SwapImage } from "@/components/SwapImage";
import { preloadImages, preloadWhenIdle } from "@/lib/preload";
import { productPhotoUrl } from "@/lib/product-photo";
import { absUrl, breadcrumbJsonLd, DEFAULT_SHARE_IMAGE, ldScript, productJsonLd } from "@/lib/seo";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

/** Início › Categoria › Aparelho, usado no topo da página e nos dados para o Google. */
const crumbs = (p: { id: string; name: string; storage: string | null; category: Category }) => {
  const cat = ALL_CATEGORIES.find((c) => c.value === p.category);
  return [
    { name: "Início", path: "/" },
    cat ? { name: cat.label, path: cat.slug } : { name: "Catálogo", path: "/catalogo" },
    { name: [p.name, p.storage].filter(Boolean).join(" "), path: `/produto/${p.id}` },
  ];
};
import { paymentLine, warrantyFor } from "@/lib/policies";

export const Route = createFileRoute("/produto/$id")({
  // modelo: iPhone já escolhido para um acessório (vem do bloco "Combina com seu iPhone").
  validateSearch: (s: Record<string, unknown>): { modelo?: string } =>
    typeof s["modelo"] === "string" && s["modelo"] ? { modelo: s["modelo"] } : {},
  loader: async ({ context, params }) => {
    const p = await context.queryClient.ensureQueryData(productQuery(params.id));
    if (!p) throw notFound();
    return { product: p };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) return { meta: [{ title: "Aparelho | Major Cell" }] };
    const model = p.model && !p.name.includes(p.model) ? ` ${p.model}` : "";
    const t = `${p.name}${model}${p.storage ? " " + p.storage : ""} | Major Cell`;
    const price = formatPrice(p.price);
    const acc = p.category === "acessorio";
    const kind = acc ? "para todos os iPhones" : p.category === "iphone_seminovo" ? "seminovo revisado" : "novo";
    const d = `${p.name}${p.storage ? " " + p.storage : ""}, ${kind}${price ? `, ${acc ? "a partir de" : "por"} ${price}` : ""} na Major Cell, em Montes Claros. Fotos, detalhes e atendimento pelo WhatsApp.`;
    const image = p.images[0] ? productPhotoUrl(p.images[0]) : DEFAULT_SHARE_IMAGE; // prévia do WhatsApp: JPG original
    return {
      meta: [
        { title: t },
        { name: "description", content: d },
        { property: "og:title", content: t },
        { property: "og:description", content: d },
        { property: "og:type", content: "product" },
        { property: "og:url", content: absUrl(`/produto/${p.id}`) },
        { property: "og:image", content: image },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: absUrl(`/produto/${p.id}`) }],
      scripts: [ldScript(productJsonLd(p)), ldScript(breadcrumbJsonLd(crumbs(p)))],
    };
  },
  errorComponent: catalogError,
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="text-2xl font-semibold">Aparelho não encontrado</h1>
      <Link to="/catalogo" className="mt-6 inline-block text-primary">Voltar ao catálogo</Link>
    </div>
  ),
  component: ProductPage,
});

function Row({ k, v }: { k: string; v?: string | null }) {
  if (!v) return null;
  return (
    <div className="flex justify-between border-b border-border py-3 text-sm">
      <span className="text-muted-foreground">{k}</span>
      <span className="font-medium">{v}</span>
    </div>
  );
}

function ProductPage() {
  const { id } = Route.useParams();
  const { data: p } = useSuspenseQuery(productQuery(id));
  const search = Route.useSearch();
  const [modelo, setModelo] = useState(search.modelo ?? "");
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [photoColorName, setPhotoColorName] = useState<string | null>(null);
  const [zoom, setZoom] = useState(false);
  const photoColors = p ? parsePhotoColors(p.photo_colors) : [];
  const colors = p ? parseColors(p.colors) : [];
  const chosenColor = colors.find((c) => c.name === chosen && c.available);
  const usePhotoColors = colors.length === 0 && photoColors.length > 0;
  const photoColor = usePhotoColors ? photoColors.find((c) => c.name === photoColorName) ?? photoColors[0] : undefined;
  const gallery = chosenColor?.image ? [colorImageUrl(chosenColor.image)] : photoColor ? photoColor.images : p?.imageUrls ?? [];
  const safeIdx = Math.min(idx, Math.max(gallery.length - 1, 0));
  const go = (d: number) => setIdx((safeIdx + d + gallery.length) % gallery.length);

  // Baixa a 1ª foto de cada cor logo que a página abre, e o resto da galeria em seguida,
  // para a troca de cor ser imediata.
  useEffect(() => {
    if (!p) return;
    preloadImages([...photoColors.map((c) => c.images[0]), ...colors.map((c) => (c.image ? colorImageUrl(c.image) : null))]);
    preloadWhenIdle(photoColors.flatMap((c) => c.images.slice(1)));
    // Só precisa rodar quando o produto muda.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p?.id]);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Barra fixa (como a da Apple): aparece quando o nome sai da tela e some quando o botão principal está visível.
  const titleRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState<{ top: number } | null>(null);
  useEffect(() => {
    const title = titleRef.current, cta = ctaRef.current;
    if (!title || !cta || typeof IntersectionObserver === "undefined") return;
    let titleGone = false, ctaSeen = false;
    const update = () => {
      const header = document.querySelector("header");
      setBar(titleGone && !ctaSeen ? { top: header?.getBoundingClientRect().height ?? 64 } : null);
    };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === title) titleGone = !e.isIntersecting && e.boundingClientRect.top < 0;
        else ctaSeen = e.isIntersecting;
      }
      update();
    });
    io.observe(title); io.observe(cta);
    return () => io.disconnect();
  }, [p?.id]);
  if (!p) return null;
  const mainImg = gallery[safeIdx];
  const colorName = chosenColor?.name ?? photoColor?.name;
  const anyAvailable = colors.some((c) => c.available);
  const acc = p.category === "acessorio";
  const price = priceText(p);
  const soon = p.status === "em_breve";
  const sold = p.status !== "disponivel" && !soon;
  const needsColor = !sold && !soon && colors.length > 0 && anyAvailable && !chosenColor;
  const needsModel = acc && !sold && !soon && !modelo;
  const barMessage = acc && modelo ? accessoryMessage(p, modelo) : soon ? comingSoonMessage(p, photoColor?.name) : sold || (colors.length > 0 && !anyAvailable) ? restockMessage(p) : productMessage(p, colorName);
  return (
    <div className="mx-auto max-w-6xl px-5 py-8 md:py-12">
      <Breadcrumb>
        <BreadcrumbList className="flex-nowrap">
          {crumbs(p).map((c, i, all) =>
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
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl bg-showcase p-8">
            {mainImg ? (
              <button type="button" onClick={() => setZoom(true)} className="h-full w-full cursor-zoom-in" aria-label="Ampliar foto">
                <SwapImage src={mainImg} alt={colorName ? `${p.name} ${colorName}` : p.name} className="h-full w-full object-contain" />
              </button>
            ) : (
              <Smartphone className="h-16 w-16 text-muted-foreground" strokeWidth={1} />
            )}
            {gallery.length > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} aria-label="Foto anterior" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/70 p-2 text-foreground backdrop-blur hover:bg-background"><ChevronLeft className="h-5 w-5" /></button>
                <button type="button" onClick={() => go(1)} aria-label="Próxima foto" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/70 p-2 text-foreground backdrop-blur hover:bg-background"><ChevronRight className="h-5 w-5" /></button>
              </>
            )}
          </div>
          {gallery.length > 1 && (
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {gallery.map((u, i) => (
                <button key={u} onClick={() => setIdx(i)} className={`h-16 w-16 overflow-hidden rounded-xl bg-showcase p-1 ring-1 ${i === safeIdx ? "ring-2 ring-primary" : "ring-border"}`} aria-label={`Foto ${i + 1}`}>
                  <img src={u} alt="" loading="lazy" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-primary">{acc ? categoryLabel(p.category) : `${conditionLabel(p.category)} · ${categoryLabel(p.category)}`}</p>
            <FavoriteButton id={p.id} name={p.name} className="hairline" />
          </div>
          <h1 ref={titleRef} className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">{p.name}</h1>
          {p.model && <p className="mt-1 text-lg text-muted-foreground">{p.model}</p>}
          <p className="mt-5 text-2xl font-medium">
            {soon ? <span className="text-lg text-muted-foreground">Preço a consultar</span> : price ?? <span className="text-lg text-muted-foreground">Consulte disponibilidade</span>}
          </p>
          <div className="mt-3"><StockBadge status={p.status} /></div>
          {sold && <p className="mt-2 text-sm font-semibold text-destructive">Este aparelho está esgotado.</p>}
          {soon && <p className="mt-2 text-sm text-muted-foreground">Lançamento oficial da Apple. Ainda não está em estoque na Major Cell; preço e disponibilidade serão informados pelo WhatsApp.</p>}
          {!sold && !soon && !acc && <InstallmentSimulator price={p.price} />}
          {acc && (
            <section id="modelo" className="mt-10 scroll-mt-28">
              <label htmlFor="modelo-iphone" className="text-xl font-semibold">
                Modelo do iPhone. <span className="text-muted-foreground">{modelo || "Escolha o seu."}</span>
              </label>
              <select id="modelo-iphone" value={modelo} onChange={(e) => setModelo(e.target.value)}
                className="mt-4 h-12 w-full rounded-full border border-border bg-background px-4 text-base text-foreground">
                <option value="">Escolher modelo</option>
                {ACCESSORY_MODELS.map((g) => (
                  <optgroup key={g.gen} label={`iPhone ${g.gen}`}>
                    {g.models.map((m) => <option key={m} value={m}>{m}</option>)}
                  </optgroup>
                ))}
              </select>
              <p className="mt-3 text-xs text-muted-foreground">O preço pode variar conforme o modelo. Confirme a disponibilidade pelo WhatsApp.</p>
            </section>
          )}

          {colors.length > 0 && (
            <section className="mt-14">
              <h2 className="text-xl font-semibold">
                Cor. <span className="text-muted-foreground">{chosenColor ? chosenColor.name : "Escolha a sua."}</span>
              </h2>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-5" role="radiogroup" aria-label="Cores">
                {colors.map((c) => {
                  const active = chosenColor?.name === c.name;
                  const tone = swatchTone(c.name);
                  return (
                    <button
                      key={c.name}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      aria-label={c.available ? c.name : `${c.name} — esgotada`}
                      disabled={!c.available}
                      onClick={() => setChosen(c.name)}
                      className="group flex w-16 flex-col items-center gap-2 disabled:cursor-not-allowed"
                    >
                      <span className={`relative flex h-10 w-10 items-center justify-center rounded-full p-[3px] ring-2 transition ${active ? "ring-primary" : "ring-transparent group-enabled:group-hover:ring-border"}`}>
                        <span
                          className={`block h-full w-full overflow-hidden rounded-full ring-1 ring-border ${c.available ? "" : "opacity-40"}`}
                          style={tone ? { backgroundColor: tone } : undefined}
                        >
                          {!tone && c.image && <img src={colorImageUrl(c.image)} alt="" className="h-full w-full object-cover" />}
                          {!tone && !c.image && <span className="block h-full w-full bg-secondary" />}
                        </span>
                        {!c.available && <span aria-hidden className="absolute h-[2px] w-11 rotate-45 rounded bg-muted-foreground" />}
                      </span>
                      <span className={`text-center text-xs leading-tight ${active ? "text-foreground" : "text-muted-foreground"}`}>
                        {c.name}
                        {!c.available && <span className="block text-[10px] text-destructive">Esgotada</span>}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {usePhotoColors && photoColor && (
            <section className="mt-14">
              <h2 className="text-xl font-semibold">
                Cor. <span className="text-muted-foreground">{photoColor.name}</span>
              </h2>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-5" role="radiogroup" aria-label="Cores oficiais do modelo">
                {photoColors.map((c) => {
                  const active = c.name === photoColor.name;
                  return (
                    <button key={c.name} type="button" role="radio" aria-checked={active} aria-label={c.name}
                      onClick={() => { setPhotoColorName(c.name); setIdx(0); }}
                      className="group flex w-16 flex-col items-center gap-2">
                      <span className={`flex h-10 w-10 items-center justify-center rounded-full p-[3px] ring-2 transition ${active ? "ring-primary" : "ring-transparent group-hover:ring-border"}`}>
                        <span className="block h-full w-full overflow-hidden rounded-full ring-1 ring-border" style={c.hex ? { backgroundColor: c.hex } : undefined}>
                          {!c.hex && <img src={c.images[0]} alt="" className="h-full w-full object-cover" />}
                        </span>
                      </span>
                      <span className={`text-center text-xs leading-tight ${active ? "text-foreground" : "text-muted-foreground"}`}>{c.name}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 text-xs text-muted-foreground">{p.category === "xiaomi" ? "Cores ilustrativas das versões oficiais. Confirme a disponibilidade da cor pelo WhatsApp." : "Cores oficiais do modelo. Confirme a disponibilidade da cor pelo WhatsApp."}</p>
            </section>
          )}

          <section className="mt-14">
            {!acc && <Row k="Condição" v={conditionLabel(p.category)} />}
            <Row k="Armazenamento" v={p.storage} />
            <Row k="Memória RAM" v={p.ram} />
            {colors.length === 0 && !usePhotoColors && <Row k="Cor" v={p.color} />}
            {p.category === "iphone_seminovo" && <Row k="Saúde da bateria" v={p.battery_health != null ? `${p.battery_health}%` : null} />}
            <Row k="Garantia" v={warrantyFor(p.category) || null} />
            <Row k="Pagamento" v={paymentLine() || null} />
          </section>
          {p.description && <p className="mt-6 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{p.description}</p>}

          <div ref={ctaRef} id="consultar" className="mt-10 scroll-mt-28 rounded-3xl bg-card p-6">
            {soon ? (
              <WhatsAppButton message={comingSoonMessage(p, photoColor?.name)} className="w-full px-6 py-3.5 text-base">Consultar lançamento</WhatsAppButton>
            ) : sold || (colors.length > 0 && !anyAvailable) ? (
              <WhatsAppButton message={restockMessage(p)} className="w-full px-6 py-3.5 text-base">
                Avise-me quando chegar
              </WhatsAppButton>
            ) : needsModel ? (
              <button type="button" disabled className="w-full cursor-not-allowed rounded-full bg-secondary px-6 py-3.5 text-base text-muted-foreground">
                Escolha o modelo do iPhone para consultar
              </button>
            ) : acc ? (
              <WhatsAppButton message={accessoryMessage(p, modelo)} className="w-full px-6 py-3.5 text-base" />
            ) : colors.length > 0 && !chosenColor ? (
              <button type="button" disabled className="w-full cursor-not-allowed rounded-full bg-secondary px-6 py-3.5 text-base text-muted-foreground">
                Selecione uma cor para consultar
              </button>
            ) : (
              <WhatsAppButton message={productMessage(p, chosenColor?.name ?? photoColor?.name)} className="w-full px-6 py-3.5 text-base" />
            )}
            {!sold && !soon && !acc && showNatal() && (
              <WhatsAppButton variant="outline" message={giftMessage(p, chosenColor?.name ?? photoColor?.name)} className="mt-3 w-full px-6 py-3 text-base">
                Quero dar de presente
              </WhatsAppButton>
            )}
            <p className="mt-3 text-center text-xs text-muted-foreground">Atendimento direto com a Major Cell pelo WhatsApp.</p>
            {/^iphone/.test(p.category) && (
              <Link to="/comparar" search={{ ids: p.id }} className="mt-4 block text-center text-sm text-primary hover:underline">
                Comparar com outro iPhone
              </Link>
            )}
          </div>
          {!acc && !sold && !soon && <FilmOffer className="mt-14" />}
          {/^iphone/.test(p.category) && <AccessoryMatch iphoneName={p.name} />}
        </div>
      </div>
      {bar && (
        <div className="glass-header fixed inset-x-0 z-30 border-b border-white/10" style={{ top: bar.top }}>
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5">
            <p className="min-w-0 truncate text-sm font-semibold">{p.name}{p.storage ? ` ${p.storage}` : ""}</p>
            <div className="flex shrink-0 items-center gap-3">
              {!soon && price && <span className="hidden text-sm text-muted-foreground sm:inline">{price}</span>}
              {needsModel ? (
                <a href="#modelo" className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Escolher modelo</a>
              ) : needsColor ? (
                <a href="#consultar" className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Escolher cor</a>
              ) : (
                <WhatsAppButton message={barMessage} className="px-4 py-2">{sold ? "Avise-me" : "Consultar"}</WhatsAppButton>
              )}
            </div>
          </div>
        </div>
      )}
      {zoom && mainImg && (
        <div role="dialog" aria-modal="true" aria-label="Foto ampliada" className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-4 backdrop-blur" onClick={() => setZoom(false)}>
          <button type="button" onClick={() => setZoom(false)} aria-label="Fechar" className="absolute right-4 top-4 rounded-full bg-secondary p-2 text-foreground"><X className="h-5 w-5" /></button>
          <div className="flex max-h-full w-full max-w-4xl items-center justify-center rounded-3xl bg-showcase p-6" onClick={(e) => e.stopPropagation()}>
            <SwapImage src={mainImg} alt={colorName ? `${p.name} ${colorName}` : p.name} className="max-h-[80vh] w-full object-contain" />
          </div>
          {gallery.length > 1 && (
            <>
              <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Foto anterior" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-secondary p-3 text-foreground"><ChevronLeft className="h-6 w-6" /></button>
              <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Próxima foto" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-secondary p-3 text-foreground"><ChevronRight className="h-6 w-6" /></button>
              <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm text-muted-foreground">{safeIdx + 1} / {gallery.length}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
