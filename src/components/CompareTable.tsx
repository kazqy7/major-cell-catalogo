import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ChevronDown, X } from "lucide-react";
import { appleSpec, inches, lensCount, videoHours, type AppleSpec } from "@/lib/apple-compare";
import { AiArt, BatteryArt, CamerasArt, ChargingArt, ChipArt, DesignArt, FrontCameraArt, PortArt, SafetyArt, ScreenArt, WaterArt } from "@/components/SpecArt";
import { conditionLabel, formatPrice, parsePhotoColors, productMessage, productsQuery } from "@/lib/products";
import { simulate } from "@/lib/installments";
import { INSTALLMENTS, POLICIES } from "@/config/store";
import { specFor } from "@/lib/iphone-specs";
import { differences } from "@/lib/plain-compare";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PageHeader } from "@/components/PageHeader";


const COMPARE_FAQ = [
  { q: "Qual a diferença entre iPhone novo e seminovo?", a: `O novo vem lacrado, com ${POLICIES.warranty.iphone_novo}. O seminovo teve um dono antes, passa por revisão na loja e tem ${POLICIES.warranty.iphone_seminovo} na Major Cell.` },
  { q: "Como saber a saúde da bateria de um seminovo?", a: "Ela aparece na página de cada seminovo, em porcentagem. Quanto mais perto de 100%, mais perto da bateria de um aparelho novo." },
  { q: "Posso parcelar?", a: `Sim, no cartão em até ${INSTALLMENTS.maxInstallments}x. O valor de cada parcela aparece abaixo do preço de cada aparelho.` },
  { q: "Tem condição especial para pagar à vista?", a: POLICIES.cashDiscount ? `Sim, ${POLICIES.cashDiscount}.` : "Consulte a loja pelo WhatsApp." },
  { q: "Posso dar meu iPhone atual como parte do pagamento?", a: "Sim. Na página Upgrade do seu iPhone você conta como está o seu aparelho e a gente responde pelo WhatsApp com as possibilidades de upgrade." },
  { q: "O que é Apple Intelligence?", a: "É o conjunto de recursos de inteligência artificial da Apple, como a nova Siri, ferramentas de escrita e edição de fotos. Só funciona nos modelos marcados como compatíveis nesta comparação." },
];

type Section = { key: keyof AppleSpec; title: string; art: (s: AppleSpec) => ReactNode; extra?: keyof AppleSpec };
const SECTIONS: Section[] = [
  { key: "tela", title: "Tela", art: (s) => <ScreenArt inches={inches(s)} /> },
  { key: "design", title: "Design", art: () => <DesignArt /> },
  { key: "resistencia", title: "Resistência", art: () => <WaterArt /> },
  { key: "chip", title: "Chip", art: (s) => <ChipArt name={s.chip[0] ?? ""} /> },
  { key: "bateria", title: "Bateria", art: (s) => <BatteryArt hours={videoHours(s)} /> },
  { key: "cameras", title: "Câmeras traseiras", art: (s) => <CamerasArt lenses={lensCount(s)} />, extra: "abertura" },
  { key: "frontal", title: "Câmera frontal", art: () => <FrontCameraArt /> },
  { key: "ai", title: "Apple Intelligence", art: (s) => <AiArt on={!!s.ai[0]} /> },
  { key: "seguranca", title: "Segurança", art: () => <SafetyArt /> },
  { key: "conector", title: "Conector", art: (s) => <PortArt usbc={/USB‑C/.test(s.conector[0] ?? "")} /> },
  { key: "magsafe", title: "Recarga sem fio", art: (s) => <ChargingArt magsafe={/MagSafe/.test(s.magsafe[0] ?? "")} /> },
];

export function CompareTable() {
  const { data } = useSuspenseQuery(productsQuery());
  const iphones = data.filter((p) => p.category !== "xiaomi");
  const search = useSearch({ from: "/comparar" });
  const navigate = useNavigate({ from: "/comparar" });
  // Sem escolha na URL, abre com os dois iPhones mais novos da loja, como a Apple faz.
  const fallback = [...iphones].filter((p) => specFor(p.name))
    .sort((a, b) => specFor(b.name)!.chipGen - specFor(a.name)!.chipGen || (a.price ?? 0) - (b.price ?? 0))
    .filter((p, i, arr) => arr.findIndex((o) => specFor(o.name)!.chipGen === specFor(p.name)!.chipGen) === i)
    .slice(0, 2).map((p) => p.id);
  const fromUrl = (search.ids ?? "").split(",").filter((id) => iphones.some((p) => p.id === id)).slice(0, 3);
  const ids = fromUrl.length ? fromUrl : fallback;
  const selected = ids.map((id) => iphones.find((p) => p.id === id)!);
  // Cor escolhida em cada aparelho (por id); sem escolha, vale a foto principal.
  const [colorBy, setColorBy] = useState<Record<string, string>>({});
  const setIds = (next: string[]) => navigate({ search: next.length ? { ids: next.join(",") } : {}, replace: true });

  const items = selected.flatMap((p) => { const spec = specFor(p.name); return spec ? [{ p, name: p.name, price: p.price, spec }] : []; });
  const complete = items.length === selected.length;
  const diffs = complete ? differences(items) : [];
  const specs = selected.map((p) => appleSpec(p.name));
  // No celular cabem 2 colunas lado a lado; a 3ª aparece do tablet para cima.
  const col = (i: number) => (i === 2 ? "hidden sm:block" : "");
  const slots = [0, 1, 2].filter((i) => i <= selected.length && i < 3);

  return (
    <div className="mx-auto max-w-6xl px-5 pb-20">
      <PageHeader title="Compare os iPhones" subtitle="Escolha os modelos e veja lado a lado o que muda." />

      <div className="mt-8 grid grid-cols-2 gap-x-4 sm:grid-cols-3 sm:gap-x-8">
        {slots.map((i) => {
          const p = selected[i];
          return (
            // Cada coluna usa as mesmas 6 linhas da grade (subgrid): foto, nome, cores, preço e botão ficam na mesma altura em todos os aparelhos.
            <div key={i} className={`${i === 2 ? "hidden sm:grid" : "grid"} row-span-6 grid-rows-subgrid text-center`}>
              <div className="flex gap-1">
                <select id={`slot-${i}`} aria-label={`iPhone ${i + 1}`} value={p?.id ?? ""}
                  onChange={(e) => { const n = [...ids]; n[i] = e.target.value; setIds(n.filter(Boolean)); }}
                  className="w-full min-w-0 rounded-full border border-border bg-background px-3 py-2.5 text-sm text-foreground">
                  <option value="">Escolher iPhone</option>
                  {iphones.map((o) => (
                    <option key={o.id} value={o.id} disabled={ids.includes(o.id) && o.id !== p?.id}>
                      {o.name} {o.storage} ({conditionLabel(o.category)})
                    </option>
                  ))}
                </select>
                {p && selected.length > 1 && (
                  <button type="button" aria-label={`Remover ${p.name}`} onClick={() => setIds(ids.filter((x) => x !== p.id))} className="shrink-0 rounded-full p-2.5 hairline">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              {p && (() => {
                const colors = parsePhotoColors(p.photo_colors);
                // Sem escolha, marca a cor da foto principal (se ela for de alguma cor da lista).
                const color = colors.find((c) => c.name === colorBy[p.id]) ?? colors.find((c) => c.images.includes(p.imageUrls[0] ?? ""));
                const photo = colorBy[p.id] ? color?.images[0] : p.imageUrls[0] ?? color?.images[0];
                return (
                <div className="contents">
                  <div className="mx-auto mt-6 aspect-square w-full max-w-[220px] overflow-hidden rounded-3xl bg-showcase p-4">
                    {photo && <img src={photo} alt={color ? `${p.name} ${color.name}` : p.name} width={300} height={300} className="h-full w-full object-contain" />}
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-primary">{conditionLabel(p.category)}</p>
                    <Link to="/produto/$id" params={{ id: p.id }} className="mt-1 block text-lg font-semibold leading-tight hover:text-primary sm:text-2xl">{p.name}</Link>
                    {p.storage && <p className="text-sm text-muted-foreground">{p.storage}</p>}
                  </div>
                  <div>
                  {colors.length > 1 && (
                    <>
                      <span className="mt-2 flex flex-wrap justify-center" role="radiogroup" aria-label={`Cores do ${p.name}`}>
                        {colors.map((c) => {
                          const active = c.name === color?.name;
                          return (
                            // Área de toque de 32px; a bolinha visível continua pequena, como na Apple.
                            <button key={c.name} type="button" role="radio" aria-checked={active} aria-label={c.name} title={c.name}
                              onClick={() => setColorBy({ ...colorBy, [p.id]: c.name })}
                              className="flex h-8 w-8 items-center justify-center">
                              <span className={`flex h-[18px] w-[18px] items-center justify-center rounded-full ring-1 transition ${active ? "ring-primary" : "ring-transparent hover:ring-border"}`}>
                                <span className="h-3 w-3 rounded-full border border-white/20" style={{ backgroundColor: c.hex ?? "var(--muted)" }} />
                              </span>
                            </button>
                          );
                        })}
                      </span>
                      {color && <p className="text-xs text-muted-foreground">{color.name}</p>}
                    </>
                  )}
                  </div>
                  <div>
                  <p className="mt-5 text-lg font-semibold sm:text-2xl">{formatPrice(p.price) ?? "Consulte"}</p>
                  {simulate(p.price, INSTALLMENTS.maxInstallments) && (
                    <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                      ou {INSTALLMENTS.maxInstallments}x de {formatPrice(simulate(p.price, INSTALLMENTS.maxInstallments)!.installment)}
                    </p>
                  )}
                  {p.price != null && POLICIES.cashDiscount && <p className="mt-1 text-xs text-primary sm:text-sm">{POLICIES.cashDiscount}</p>}
                  </div>
                  <WhatsAppButton message={productMessage(p, color?.name)} className="mt-6 w-full self-start text-xs sm:text-sm">Consultar</WhatsAppButton>
                </div>
                );
              })()}
            </div>
          );
        })}
      </div>

      {specs.some(Boolean) && (
        <div className="mt-14">
          {/* Nomes presos logo abaixo do menu (--header-h, em styles.css) enquanto a ficha rola, para saber qual coluna é qual. */}
          <div className="sticky top-[var(--header-h)] z-30 -mx-5 border-b border-white/10 bg-background px-5 py-3">
            <div className="grid grid-cols-2 gap-x-4 sm:grid-cols-3 sm:gap-x-8">
              {selected.map((p, i) => (
                <p key={p.id} className={`truncate text-center text-sm font-semibold sm:text-base ${col(i)}`}>
                  {p.name} <span className="font-normal text-muted-foreground">{p.storage}</span>
                </p>
              ))}
            </div>
          </div>
          {SECTIONS.map((sec) => {
            const lines = (s: AppleSpec | null) => (s ? [...s[sec.key], ...(sec.extra ? s[sec.extra] : [])] : []);
            const slots = Math.max(...specs.map((s) => lines(s).length));
            // Só as linhas que algum dos aparelhos escolhidos tem; as vazias em todos somem.
            const used = Array.from({ length: slots }, (_, j) => j).filter((j) => specs.some((s) => lines(s)[j]));
            return (
              <section key={sec.key} className="border-t border-white/10 py-10">
                <h2 className="text-center text-2xl font-semibold sm:text-3xl">{sec.title}</h2>
                <div className="mt-8 grid grid-cols-2 gap-x-4 sm:grid-cols-3 sm:gap-x-8">
                  {specs.map((s, i) => (
                    <div key={selected[i]!.id} className={`text-foreground ${col(i)}`}>
                      {s ? sec.art(s) : <p className="text-center text-sm text-muted-foreground">Consulte a loja</p>}
                    </div>
                  ))}
                </div>
                {/* Uma linha da grade por item, para o texto de uma coluna ficar na altura do da outra. */}
                {used.map((j) => (
                  <div key={j} className="mt-3 grid grid-cols-2 gap-x-4 text-center text-sm sm:grid-cols-3 sm:gap-x-8 sm:text-base">
                    {specs.map((s, i) => (
                      <p key={selected[i]!.id} className={col(i)}>{s ? lines(s)[j] || (j === 0 ? "Não tem" : "") : ""}</p>
                    ))}
                  </div>
                ))}
              </section>
            );
          })}
        </div>
      )}

      {selected.length >= 2 && diffs.length > 0 && (
        <section aria-labelledby="diff" className="mt-10 border-t border-white/10 pt-8">
          <h2 id="diff" className="text-2xl font-semibold">Qual é a diferença na prática?</h2>
          <ul className="mt-4 space-y-3">
            {diffs.map((d) => <li key={d} className="text-base text-muted-foreground">{d}</li>)}
          </ul>
        </section>
      )}

      <p className="mt-10 text-base">
        Ainda em dúvida? <Link to="/qual-iphone" className="underline underline-offset-4 hover:text-primary">Responda 3 perguntas</Link> e veja qual combina com você.
      </p>
      <section aria-labelledby="faq-comparar" className="mt-14 border-t border-white/10 pt-10">
        <h2 id="faq-comparar" className="text-2xl font-semibold sm:text-3xl">Perguntas frequentes</h2>
        <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {COMPARE_FAQ.map(({ q, a }) => (
            <details key={q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-medium [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="pb-5 text-base text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section aria-label="Informações legais" className="mt-10 space-y-2 text-xs text-muted-foreground">
        <p>As características dos aparelhos vêm da página de comparação de iPhones da Apple (apple.com/br/iphone/compare). Os desenhos são ilustrativos e não são imagens oficiais da Apple.</p>
        <p>A autonomia de bateria é a informada pela Apple em testes de reprodução de vídeo e varia conforme o uso, as configurações e a idade da bateria. Nos seminovos, a saúde da bateria aparece na página de cada aparelho.</p>
        <p>A resistência à água e à poeira foi testada pela Apple em condições controladas de laboratório e pode diminuir com o uso.</p>
        <p>A disponibilidade dos recursos de Apple Intelligence e dos idiomas é definida pela Apple e pode mudar com atualizações do iOS.</p>
        <p>Preços, cores e estoque são do catálogo atual da Major Cell e podem mudar sem aviso. O parcelamento no cartão tem o acréscimo da maquininha; o valor exato aparece no simulador da página do aparelho. {POLICIES.cashDiscount && `${POLICIES.cashDiscount[0]!.toUpperCase()}${POLICIES.cashDiscount.slice(1)}.`}</p>
      </section>
    </div>
  );
}
