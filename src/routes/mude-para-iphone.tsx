import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Minus } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SERVICES } from "@/config/store";

const TITLE = "Mude do Android para o iPhone | Major Cell";
const DESC = "Passo a passo para levar contatos, fotos e WhatsApp do Android para o iPhone, com ajuda da Major Cell.";

// Passos do app Migrar para iOS, da própria Apple (support.apple.com/pt-br/118670).
const STEPS = [
  { t: "Ligue o iPhone novo e siga a configuração", d: "Na tela Transferir Apps e Dados, escolha Do Android. O iPhone mostra um código." },
  { t: "No Android, instale o app Migrar para iOS", d: "Ele é gratuito na Google Play. Abra o app e digite o código que apareceu no iPhone." },
  { t: "Escolha o que quer levar", d: "Marque contatos, mensagens, fotos, vídeos, agenda e WhatsApp. Deixe os dois celulares no Wi-Fi e na tomada até terminar." },
  { t: "Termine no iPhone", d: "Entre com seu ID Apple e baixe na App Store os apps que você usava. No WhatsApp, entre com o mesmo número para ver as conversas." },
];
const GOES = ["Contatos", "Mensagens SMS", "Fotos e vídeos", "Agenda e contas de e-mail", "Conversas do WhatsApp", "Favoritos do navegador"];
const STAYS = ["Apps pagos no Android: compre de novo na App Store", "Músicas e livros com proteção de outras lojas", "Configurações do Android"];

export const Route = createFileRoute("/mude-para-iphone")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SwitchPage,
});

function SwitchPage() {
  return (
    <div className="pb-20">
      <PageHeader title="Mude para o iPhone" subtitle="Sair do Android é mais simples do que parece. Seus contatos, fotos e WhatsApp vão junto." />

      <div className="mx-auto max-w-5xl px-5">
        <section aria-labelledby="passos" className="mt-10">
          <h2 id="passos" className="text-2xl font-semibold md:text-3xl">Como passar seus dados</h2>
          <ol className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {STEPS.map((s, i) => (
              <li key={s.t} className="flex gap-4 border-t border-white/10 py-5">
                <span className="text-3xl font-semibold leading-none text-gold tabular-nums" aria-hidden="true">{i + 1}</span>
                <div>
                  <p className="text-base font-semibold">{s.t}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="o-que-vai" className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
          <div>
            <h2 id="o-que-vai" className="text-2xl font-semibold">O que vai junto</h2>
            <ul className="mt-4">
              {GOES.map((g) => (
                <li key={g} className="flex items-center gap-3 border-t border-white/10 py-3 text-base">
                  <Check className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />{g}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">O que fica no Android</h2>
            <ul className="mt-4">
              {STAYS.map((g) => (
                <li key={g} className="flex items-center gap-3 border-t border-white/10 py-3 text-base text-muted-foreground">
                  <Minus className="h-5 w-5 shrink-0" aria-hidden="true" />{g}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="ajuda" className="mt-14 border-t border-white/10 pt-10">
          <h2 id="ajuda" className="text-2xl font-semibold md:text-3xl">
            {SERVICES.dataTransfer ? "Prefere que a gente faça?" : "Ficou com dúvida?"}
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            {SERVICES.dataTransfer
              ? "Comprando seu iPhone na Major Cell, a gente passa seus dados do Android para o iPhone na loja. Você sai com tudo no lugar."
              : "Chame a Major Cell no WhatsApp e a gente te ajuda a passar seus dados do Android para o iPhone."}
          </p>
          <WhatsAppButton message="Olá, Major Cell! Tenho um Android e quero mudar para o iPhone. Podem me ajudar?" className="mt-6">
            Falar com a loja
          </WhatsAppButton>
        </section>

        <section aria-labelledby="comecar" className="mt-14 border-t border-white/10 pt-10">
          <h2 id="comecar" className="text-2xl font-semibold md:text-3xl">Por onde começar</h2>
          <ul className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-3">
            {([
              ["/qual-iphone", "Qual iPhone comprar?", "Responda 3 perguntas e veja o modelo para você."],
              ["/comparar", "Compare os modelos", "Veja lado a lado o que muda entre eles."],
              ["/iphones-seminovos", "iPhones seminovos", "Revisados, com garantia, por um preço menor."],
            ] as const).map(([to, t, d]) => (
              <li key={to}>
                <Link to={to} className="block h-full border-t border-white/10 py-4 transition-colors hover:text-primary">
                  <p className="text-base font-semibold">{t}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-10 text-xs text-muted-foreground">
          Passos do app Migrar para iOS, da Apple. O que é transferido pode mudar conforme a versão do Android e do iOS.
        </p>
      </div>
    </div>
  );
}
