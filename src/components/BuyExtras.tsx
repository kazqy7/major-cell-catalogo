import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/config/store";

/**
 * Dois blocos lado a lado no fim das páginas de iPhone, como "Configuração e suporte" e "Feito para durar" da Apple.
 * O texto dos serviços segue SERVICES (src/config/store.ts).
 */
export function BuyExtras() {
  const done = [
    SERVICES.dataTransfer && "passamos seus contatos, fotos e WhatsApp do celular antigo",
    SERVICES.setupAndFilm && "configuramos o aparelho e colocamos uma película comum",
  ].filter(Boolean) as string[];

  return (
    <section aria-label="Na compra do seu iPhone" className="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-10 px-5 pb-16 md:grid-cols-2">
      {done.length > 0 && (
        <div className="flex flex-col border-t border-white/10 pt-8">
          <h2 className="text-2xl font-semibold md:text-3xl">Saia da loja com tudo pronto</h2>
          <p className="mt-3 flex-1 text-base text-muted-foreground">
            Na compra do seu iPhone, {done.join(" e ")}. Você já sai usando.
          </p>
          <Link to="/mude-para-iphone" className="mt-5 inline-flex items-center gap-1 self-start text-sm text-primary hover:underline">
            Vem do Android? Veja como funciona <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
      <div className="flex flex-col border-t border-white/10 pt-8">
        <h2 className="text-2xl font-semibold md:text-3xl">Feito para durar</h2>
        <p className="mt-3 flex-1 text-base text-muted-foreground">
          O iPhone recebe atualizações do iOS por vários anos e continua valendo na revenda. Na hora do upgrade, o seu seminovo entra como parte do pagamento.
        </p>
        <Link to="/troca" className="mt-5 inline-flex items-center gap-1 self-start text-sm text-primary hover:underline">
          Avaliar meu iPhone para o upgrade <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
