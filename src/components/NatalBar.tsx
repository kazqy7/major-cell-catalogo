import { Link } from "@tanstack/react-router";

/** A faixa some sozinha no dia 25/12 (horário de Brasília). */
export const NATAL_END = new Date("2026-12-25T00:00:00-03:00");
export const showNatal = (now: Date = new Date()) => now < NATAL_END;

export function NatalBar() {
  if (!showNatal()) return null;
  return (
    <Link to="/presentes-de-natal" className="block truncate border-b border-white/10 bg-background px-5 py-1.5 text-center text-xs text-gold hover:underline">
      Presentes de Natal: veja celulares por faixa de preço <span aria-hidden="true">›</span>
    </Link>
  );
}
