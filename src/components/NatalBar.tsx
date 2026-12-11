import { Link } from "@tanstack/react-router";

/** A faixa some sozinha no dia 25/12 (horário de Brasília). */
export const NATAL_END = new Date("2026-12-25T00:00:00-03:00");
export const showNatal = (now: Date = new Date()) => now < NATAL_END;

export function NatalBar() {
  if (!showNatal()) return null;
  return (
    <Link to="/catalogo" className="block bg-gold px-5 py-2 text-center text-[13px] font-semibold text-primary-foreground sm:text-sm">
      Presente de Natal com garantia: iPhone novo e seminovo na Major Cell <span aria-hidden="true">›</span>
    </Link>
  );
}
