import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { giftBands } from "@/lib/presentes";
import { type ProductWithUrls } from "@/lib/products";
import { photoUrl } from "@/lib/product-photo";
import bauble from "@/assets/bola-de-natal.jpg";
import tree from "@/assets/arvore-de-natal.jpg";
import star from "@/assets/estrela-de-natal.jpg";
import campaign from "@/assets/natal-major-cell-cereja.jpg";

export const NATAL_END = new Date("2026-12-25T00:00:00-03:00");
export const showNatal = (now: Date = new Date()) => now < NATAL_END;

const phones = ["burgundy", "silver", "glacier", "black"].map((color) =>
  photoUrl(`official/g-iphone18pro-${color}.jpg`),
);
const phoneRows = [0, 2, 1].map((offset) => [...phones.slice(offset), ...phones.slice(0, offset)]);
const ornaments = [campaign, bauble, tree, star];

export function NatalHero({ products }: { products: ProductWithUrls[] }) {
  const [paused, setPaused] = useState(false);
  if (!showNatal()) return null;
  const bands = giftBands(products).filter((band) => band.items.length);
  return (
    <section className="holiday" aria-labelledby="holiday-title">
      <div className="holiday-mosaic" data-paused={paused}>
        <div className="holiday-phones">
          <Link to="/presentes-de-natal" className="mosaic-link" aria-label="Ver presentes de Natal">
            <div className="phone-wall" aria-hidden="true">
              {phoneRows.map((row, i) => (
                <div key={i} className="phone-track">
                  {[...row, ...row, ...row, ...row].map((src, j) => (
                    <img key={j} src={src} alt="" width={176} height={176} decoding="async" />
                  ))}
                </div>
              ))}
            </div>
          </Link>

        </div>
        <Link to="/presentes-de-natal" className="holiday-ornaments" aria-label="Abrir o guia de presentes">
          <div className="ornament-window">
            <div className="ornament-track">
              {[...ornaments, ...ornaments].map((src, i) => (
                <div className="ornament-tile" key={i}><img src={src} alt="" width={512} height={512} /></div>
              ))}
            </div>
          </div>
        </Link>
          <button type="button" className="mosaic-pause" onClick={() => setPaused(!paused)}
            aria-label={paused ? "Continuar movimento dos enfeites" : "Pausar movimento dos enfeites"}>
            {paused ? <Play size={19} /> : <Pause size={19} />}
          </button>
      </div>
        <div className="holiday-copy">
          <p className="holiday-kicker">Natal Major Cell</p>
          <h2 id="holiday-title">Um presente. <em>Mil conversas.</em></h2>
          <p className="holiday-description">Escolha o celular de quem você quer ter por perto neste Natal.</p>
          <div className="holiday-actions">
            <Link to="/presentes-de-natal" className="holiday-primary">Ver presentes <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <WhatsAppButton variant="outline" message="Olá, Major Cell! Quero ajuda para escolher um presente de Natal.">Falar pelo WhatsApp</WhatsAppButton>
          </div>
        </div>
      {bands.length > 0 && (
        <nav className="gift-bands" aria-label="Presentes por faixa de preço">
          <strong>Escolha por valor</strong>
          {bands.map((band) => <Link key={band.id} to="/presentes-de-natal" hash={band.id}>{band.title} <span aria-hidden="true">↗</span></Link>)}
        </nav>
      )}
    </section>
  );
}
