import { Link } from "@tanstack/react-router";
import { GIFT_BANDS } from "@/lib/presentes";

/** A faixa some sozinha no dia 25/12 (horário de Brasília). */
export const NATAL_END = new Date("2026-12-25T00:00:00-03:00");
export const showNatal = (now: Date = new Date()) => now < NATAL_END;

export function NatalBar() {
  if (!showNatal()) return null;
  return (
    <Link to="/presentes-de-natal" className="block truncate border-b border-white/10 bg-background px-5 py-1.5 text-center text-xs text-gold hover:underline">
      O presente de Natal perfeito está aqui <span aria-hidden="true">›</span>
    </Link>
  );
}

/** Bloco da página inicial até o Natal: leva direto para cada faixa do guia de presentes. */
export function NatalGifts() {
  if (!showNatal()) return null;
  return (
    <section className="mx-auto max-w-7xl px-5 pt-6 md:pt-10">
      <div className="rounded-3xl border border-primary/40 bg-card bg-glow p-6 text-center shadow-gold md:p-12">
        <p className="text-sm font-semibold uppercase tracking-wide text-gold">Natal Major Cell</p>
        <h2 className="mt-2 text-2xl font-semibold md:text-4xl">Quanto você quer gastar no presente?</h2>
        <p className="mx-auto mt-2 max-w-xl text-muted-foreground">Toque na faixa e veja os celulares com garantia que cabem no seu bolso. Ainda dá tempo de garantir o seu antes do Natal.</p>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {GIFT_BANDS.map((b) => (
            <Link key={b.id} to="/presentes-de-natal" hash={b.id} className="rounded-full hairline px-4 py-3 text-sm font-medium hover:text-primary">
              {b.title}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
