import { ArrowRight } from "lucide-react";
import { FILM_OFFER } from "@/config/store";

/** Oferta da película com 1 ano de trocas. Leva para o site da garantia, que é separado da loja. */
export function FilmOffer({ className = "" }: { className?: string }) {
  if (!FILM_OFFER.price) return null;
  return (
    <section aria-labelledby="pelicula" className={className}>
      <h2 id="pelicula" className="text-xl font-semibold text-balance">
        Película. <span className="text-muted-foreground">Trincou, a gente troca.</span>
      </h2>
      <p className="mt-3 max-w-prose text-base text-muted-foreground">
        <span className="font-medium text-foreground">R$ {FILM_OFFER.price}, uma vez só.</span> As trocas são grátis por 1 ano, quantas vezes precisar.
      </p>
      <a href={FILM_OFFER.url} target="_blank" rel="noopener" className="mt-1 inline-flex min-h-11 items-center gap-1 text-sm text-primary hover:underline">
        Ver a garantia da película <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
