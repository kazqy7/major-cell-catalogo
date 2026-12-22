import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Fragment, useState } from "react";
import { Logo } from "./Logo";
import { WhatsAppButton } from "./WhatsAppButton";
import { showNatal } from "./NatalBar";
import { FILM_OFFER } from "@/config/store";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/ofertas", label: "Ofertas" },
  { to: "/iphones-novos", label: "iPhones novos" },
  { to: "/iphones-seminovos", label: "iPhones seminovos" },
  { to: "/xiaomi", label: "Xiaomi" },
  { to: "/acessorios", label: "Acessórios" },
  { to: "/qual-iphone", label: "Qual iPhone comprar?" },
  { to: "/comparar", label: "Comparar" },
  { to: "/troca", label: "Upgrade do seu iPhone" },
  { to: "/mude-para-iphone", label: "Mude do Android para o iPhone" },
  { to: "/assistencia", label: "Assistência Técnica" },
  { to: "/dicas", label: "Dicas" },
  { to: "/favoritos", label: "Meus favoritos" },
  { to: "/sobre", label: "Sobre a loja" },
  { to: "/contato", label: "Contato" },
] as const;

// No computador o menu mostra só o essencial; o restante fica no menu do celular e no rodapé.
const NAV_DESKTOP = [
  { to: "/iphones-novos", label: "iPhones novos" },
  { to: "/iphones-seminovos", label: "Seminovos" },
  { to: "/xiaomi", label: "Xiaomi" },
  { to: "/acessorios", label: "Acessórios" },
  { to: "/ofertas", label: "Ofertas" },
  { to: "/assistencia", label: "Assistência" },
  { to: "/dicas", label: "Dicas" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  // Até o Natal o guia de presentes ganha lugar no menu.
  const natal = showNatal() ? [{ to: "/presentes-de-natal", label: "Presentes de Natal" } as const] : [];
  const nav = [NAV[0], ...natal, ...NAV.slice(1)];
  const navDesktop = [...natal, ...NAV_DESKTOP];
  return (
    <header data-holiday={natal.length ? "natal" : undefined} className="glass-header sticky top-0 z-40 border-b border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      <div className={`mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 ${natal.length ? "h-16 sm:h-20" : "h-14"}`}>
        <Logo />
        <nav aria-label="Principal" className="hidden items-center gap-7 xl:flex">
          {navDesktop.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`whitespace-nowrap text-sm transition-colors hover:text-foreground ${n.to === "/presentes-de-natal" ? "text-gold" : "text-muted-foreground"}`}
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden xl:block">
          <WhatsAppButton message="Olá, Major Cell! Gostaria de consultar os aparelhos disponíveis.">
            Consultar no WhatsApp
          </WhatsAppButton>
        </div>
        <button
          className="rounded-full p-2 hairline xl:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-celular"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav id="menu-celular" aria-label="Menu" className="border-t border-white/10 px-5 pb-6 pt-2 xl:hidden">
          {nav.map((n) => (
            <Fragment key={n.to}>
              <Link
                to={n.to}
                onClick={() => setOpen(false)}
                className={`block py-3.5 text-lg ${n.to === "/presentes-de-natal" ? "text-gold" : "text-foreground"}`}
                activeProps={{ className: "text-primary" }}
                activeOptions={{ exact: true }}
              >
                {n.label}
              </Link>
              {n.to === "/troca" && FILM_OFFER.price > 0 && (
                <a href={FILM_OFFER.url} target="_blank" rel="noopener" onClick={() => setOpen(false)} className="block py-3.5 text-lg text-foreground">
                  Película com 1 ano de garantia
                </a>
              )}
            </Fragment>
          ))}
          <WhatsAppButton className="mt-5 w-full" message="Olá, Major Cell! Gostaria de consultar os aparelhos disponíveis." />
        </nav>
      )}
    </header>
  );
}
