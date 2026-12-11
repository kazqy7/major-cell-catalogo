import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { photoUrl } from "@/lib/product-photo";

/** O Natal do site (logo com gorro, aba do menu, botão de presente) some sozinho no dia 25/12 (horário de Brasília). */
export const NATAL_END = new Date("2026-12-25T00:00:00-03:00");
export const showNatal = (now: Date = new Date()) => now < NATAL_END;

const CORES = ["burgundy", "silver", "glacier", "black"].map((c) => photoUrl(`official/g-iphone18pro-${c}.jpg`));
// Cada fileira repete as cores com um deslocamento, para o mosaico não formar colunas da mesma cor.
const FILEIRAS = [0, 2, 1].map((shift) => [...CORES.slice(shift), ...CORES.slice(0, shift)]);

// Cores das fotos do iPhone 18 Pro no mosaico: um tom forte e um claro de cada, como nos desenhos da Apple.
const C = {
  bordo: "#6e2a36", bordoClaro: "#b9566a", rosa: "#f4dfe3",
  azul: "#5f86b3", azulClaro: "#a9c3df", gelo: "#e3ecf5",
  grafite: "#3a3a3d", prata: "#c9cac6", nevoa: "#eeeeeb",
  branco: "#ffffff",
};
// Desenho grande, ocupando quase o bloco todo.
const ART = "h-[84%] w-[84%]";

/** Retalhos de padrão (bolinhas, listras, xadrez, liso) recortados no formato do desenho, como a maçã da Apple. */
function Retalhos({ id, forte, claro, fundo }: { id: string; forte: string; claro: string; fundo: string }) {
  return (
    <>
      <defs>
        <pattern id={`${id}-p`} width="7" height="7" patternUnits="userSpaceOnUse">
          <rect width="7" height="7" fill={forte} />
          <circle cx="3.5" cy="3.5" r="1.6" fill={fundo} />
        </pattern>
        <pattern id={`${id}-l`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill={claro} />
          <rect width="4" height="8" fill={forte} />
        </pattern>
        <pattern id={`${id}-x`} width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill={fundo} />
          <rect width="4" height="4" fill={claro} />
          <rect x="4" y="4" width="4" height="4" fill={claro} />
        </pattern>
      </defs>
      <rect x="0" y="0" width="50" height="58" fill={`url(#${id}-p)`} />
      <rect x="50" y="0" width="50" height="58" fill={`url(#${id}-l)`} />
      <rect x="0" y="58" width="50" height="42" fill={claro} />
      <rect x="50" y="58" width="50" height="42" fill={`url(#${id}-x)`} />
    </>
  );
}

/** Fita branca cruzando o desenho, com laço em cima. */
const Fita = ({ topo }: { topo: number }) => (
  <g fill={C.branco}>
    <rect x="47" y={topo} width="6" height={100 - topo} />
    <path d={`M50 ${topo}c-7-11-21-10-18-2 2 5 11 3 18 2zM50 ${topo}c7-11 21-10 18-2-2 5-11 3-18 2z`} />
  </g>
);

const Floco = () => (
  <svg viewBox="0 0 100 100" className={ART} aria-hidden="true">
    {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
      <path key={r} d="M50 44C55 33 55 15 50 4 45 15 45 33 50 44Z" fill={C.branco} transform={`rotate(${r} 50 50)`} />
    ))}
  </svg>
);

const Bola = () => (
  <svg viewBox="12 10 76 86" className={ART} aria-hidden="true">
    <defs>
      <clipPath id="natal-bola"><circle cx="50" cy="60" r="33" /></clipPath>
    </defs>
    <rect x="44" y="21" width="12" height="7" rx="2" fill={C.prata} />
    <g clipPath="url(#natal-bola)">
      <Retalhos id="natal-b" forte={C.bordo} claro={C.bordoClaro} fundo={C.rosa} />
      <rect x="0" y="57" width="100" height="6" fill={C.branco} />
      <rect x="47" y="0" width="6" height="100" fill={C.branco} />
    </g>
    <path d="M50 27c-7-11-21-10-18-2 2 5 11 3 18 2zM50 27c7-11 21-10 18-2-2 5-11 3-18 2z" fill={C.branco} />
  </svg>
);

const Presente = () => (
  <svg viewBox="8 8 84 84" className={ART} aria-hidden="true">
    <defs>
      <clipPath id="natal-caixa"><rect x="16" y="34" width="68" height="54" rx="4" /></clipPath>
    </defs>
    <g clipPath="url(#natal-caixa)">
      <Retalhos id="natal-c" forte={C.azul} claro={C.azulClaro} fundo={C.gelo} />
      <rect x="0" y="48" width="100" height="6" fill={C.branco} />
    </g>
    <Fita topo={34} />
  </svg>
);

const Arvore = () => (
  <svg viewBox="10 4 80 92" className={ART} aria-hidden="true">
    <defs>
      <clipPath id="natal-arvore"><path d="M50 8 84 84H16Z" /></clipPath>
    </defs>
    <g clipPath="url(#natal-arvore)">
      <Retalhos id="natal-a" forte={C.grafite} claro={C.prata} fundo={C.nevoa} />
      <rect x="0" y="50" width="100" height="5" fill={C.branco} />
    </g>
    <rect x="45" y="84" width="10" height="9" fill={C.grafite} />
  </svg>
);

// Fundos claros e suaves, como os blocos da Apple; só o floco branco fica sobre o tom forte.
const DESENHOS = [
  { bg: C.bordo, Art: Floco },
  { bg: C.rosa, Art: Bola },
  { bg: C.gelo, Art: Presente },
  { bg: C.nevoa, Art: Arvore },
];

/** Abertura de Natal no estilo da Apple: mosaico de iPhones deslizando, blocos de Natal e faixa verde com um botão. */
export function NatalHero() {
  const [paused, setPaused] = useState(false);
  if (!showNatal()) return null;
  return (
    <section aria-labelledby="natal-titulo" className={paused ? "natal-paused" : undefined}>
      <div className="grid h-72 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] sm:h-96 md:h-[560px] lg:h-[620px]">
        <div className="relative overflow-hidden bg-black">
          <Link to="/presentes-de-natal" aria-label="Ver presentes de Natal" className="absolute inset-0">
          <div className="absolute -inset-[30%] flex -rotate-12 flex-col justify-center">
            {FILEIRAS.map((row, i) => (
              <div key={i} className={`natal-row flex w-max ${i % 2 ? "natal-row-rev" : ""}`}>
                {/* 4 cópias e anda metade: a volta emenda sem pulo. Fotos coladas, sem espaço, como o mosaico da Apple. */}
                {[...row, ...row, ...row, ...row].map((src, j) => (
                  <img key={j} src={src} alt="" width={160} height={160} decoding="async" className="h-24 w-24 shrink-0 object-cover sm:h-32 sm:w-32 md:h-44 md:w-44" />
                ))}
              </div>
            ))}
          </div>
          </Link>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Continuar animação" : "Pausar animação"}
            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:bg-black/80"
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        </div>
        <Link to="/presentes-de-natal" aria-label="Ver presentes de Natal" className="flex flex-col">
          {/* Duas fileiras de desenhos indo para o lado no ritmo do mosaico; 2 cópias e anda metade, sem pulo. */}
          {[DESENHOS, [...DESENHOS.slice(2), ...DESENHOS.slice(0, 2)]].map((fileira, r) => (
            <div key={r} className="h-1/2 overflow-hidden">
              <div className={`natal-col flex h-full w-[800%] ${r ? "natal-row-rev" : ""}`}>
                {[...fileira, ...fileira].map((D, i) => (
                  <div key={i} className="flex h-full w-[12.5%] shrink-0 items-center justify-center" style={{ background: D.bg }}>
                    <D.Art />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Link>
      </div>
      <div className="border-b border-white/10 bg-background px-5 py-10 text-center md:py-14">
        <h2 id="natal-titulo" className="text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
          Presentes para quem você ama
        </h2>
        <p className="mt-2 text-lg text-white/80 md:text-2xl">Encontre o celular perfeito para o Natal</p>
        <Link to="/presentes-de-natal" className="mt-6 inline-block rounded-full bg-gold px-6 py-3 text-base font-semibold text-primary-foreground">
          Ver presentes
        </Link>
      </div>
    </section>
  );
}
