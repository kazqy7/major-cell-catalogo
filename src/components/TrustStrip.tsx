import { Link } from "@tanstack/react-router";
import { CreditCard, MapPin, RefreshCw, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";
import { ADDRESS, INSTALLMENTS, POLICIES } from "@/config/store";

type Item = {
  icon: LucideIcon;
  title: string;
  detail: string;
  to?: "/troca" | "/assistencia" | "/contato";
};

/**
 * "Por que comprar na Major Cell": lista curta com linha fina, sem cartões.
 * Garantia, pagamento e endereço vêm de src/config/store.ts; item sem informação cadastrada não aparece.
 */
export function TrustStrip() {
  const w = POLICIES.warranty;
  const warranty = [
    w.iphone_novo && `${w.iphone_novo.replace(/ de garantia/, "")} nos iPhones lacrados`,
    w.iphone_seminovo && `${w.iphone_seminovo.replace(/ de garantia/, "")} nos seminovos`,
    w.xiaomi && `${w.xiaomi.replace(/ de garantia/, "")} nos Xiaomi`,
  ].filter(Boolean) as string[];
  const [card, ...others] = POLICIES.payments;
  const pay = others.map((o) =>
    /pix/i.test(o) && POLICIES.pixNote ? `${o} ${POLICIES.pixNote}` : o.toLowerCase(),
  );
  const join = (xs: string[], last: string) =>
    `${xs.slice(0, -1).join(", ")}${xs.length > 1 ? last : ""}${xs[xs.length - 1]}`;

  const items: Item[] = [];
  if (warranty.length)
    items.push({
      icon: ShieldCheck,
      title: "Garantia em todos os aparelhos",
      detail: join(warranty, " e "),
    });
  if (card)
    items.push({
      icon: CreditCard,
      title:
        /cart/i.test(card) && INSTALLMENTS.maxInstallments > 1
          ? `${card} em até ${INSTALLMENTS.maxInstallments}x`
          : card,
      detail: [pay.length ? join(pay, " ou ") : "", POLICIES.cashDiscount].filter(Boolean).join(", ") || "Formas de pagamento",
    });
  items.push({
    icon: RefreshCw,
    title: "Faça o upgrade do seu iPhone",
    detail: "Mande os dados e receba a avaliação pelo WhatsApp",
    to: "/troca",
  });
  items.push({
    icon: Wrench,
    title: "Assistência técnica",
    detail: "Avaliação para o reparo do seu celular",
    to: "/assistencia",
  });
  if (ADDRESS.street)
    items.push({
      icon: MapPin,
      title: "Loja física",
      detail: `${ADDRESS.neighborhood}, ${ADDRESS.city}`,
      to: "/contato",
    });

  return (
    <section aria-labelledby="por-que-comprar" className="mx-auto max-w-7xl px-5 pt-14">
      <h2 id="por-que-comprar" className="text-2xl font-semibold md:text-3xl">
        Por que comprar na Major Cell
      </h2>
      <ul className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
        {items.map(({ icon: Icon, title, detail, to }) => {
          const body = (
            <>
              <p className="flex items-center gap-2 text-base font-semibold text-foreground">
                <Icon className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                {title}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
            </>
          );
          const cls = "block h-full border-t border-white/10 py-4";
          return (
            <li key={title}>
              {to ? (
                <Link
                  to={to}
                  className={`${cls} group transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
                >
                  {body}
                </Link>
              ) : (
                <div className={cls}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
