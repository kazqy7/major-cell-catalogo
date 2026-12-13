// Desenhos próprios (não são a arte da Apple) para cada característica da comparação.
// Todos usam currentColor e os tons do tema, então combinam com o site claro ou escuro.
import type { ReactNode } from "react";

const Svg = ({ children, label }: { children: ReactNode; label?: string }) => (
  <svg viewBox="0 0 64 64" className="mx-auto h-14 w-14 sm:h-16 sm:w-16" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
    {children}
  </svg>
);
const line = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Celular cuja altura acompanha o tamanho da tela (6,1" a 6,9"). */
export function ScreenArt({ inches }: { inches: number }) {
  const h = 34 + (Math.min(Math.max(inches, 6), 7) - 6) * 22;
  const w = h * 0.48;
  return (
    <Svg>
      <rect x={32 - w / 2} y={60 - h} width={w} height={h} rx={w * 0.22} {...line} />
      <rect x={32 - 4} y={60 - h + 3.5} width="8" height="2.6" rx="1.3" fill="currentColor" />
    </Svg>
  );
}

export const DesignArt = () => (
  <Svg>
    <rect x="20" y="6" width="24" height="52" rx="6" {...line} />
    <path d="M18 18v8M18 30v6M46 22v10" {...line} strokeWidth={3} />
  </Svg>
);

export const WaterArt = () => (
  <Svg>
    <path d="M32 8C24 20 18 28 18 38a14 14 0 0 0 28 0c0-10-6-18-14-30Z" {...line} />
    <path d="M26 40a6 6 0 0 0 6 6" {...line} />
  </Svg>
);

export function ChipArt({ name }: { name: string }) {
  const pins = [16, 24, 32, 40, 48];
  const [a, b] = name.replace(/^Chip /, "").split(" ");
  return (
    <Svg>
      {pins.map((p) => (
        <g key={p} fill="currentColor" opacity={0.55}>
          <rect x={p - 1.2} y="3" width="2.4" height="6" rx="1" />
          <rect x={p - 1.2} y="55" width="2.4" height="6" rx="1" />
          <rect x="3" y={p - 1.2} width="6" height="2.4" rx="1" />
          <rect x="55" y={p - 1.2} width="6" height="2.4" rx="1" />
        </g>
      ))}
      <rect x="9" y="9" width="46" height="46" rx="9" {...line} strokeWidth={1.6} />
      <text x="32" y={b ? 34 : 37} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600">{a}</text>
      {b && <text x="32" y="45" textAnchor="middle" fill="currentColor" opacity={0.7} fontSize="7">{b}</text>}
    </Svg>
  );
}

/** Bateria preenchida conforme as horas de vídeo (43 h = cheia, o maior da loja). */
export function BatteryArt({ hours }: { hours: number }) {
  const fill = Math.max(0.15, Math.min(hours / 43, 1)) * 36;
  return (
    <Svg>
      <rect x="8" y="22" width="44" height="22" rx="5" {...line} />
      <rect x="54" y="29" width="4" height="8" rx="1.5" fill="currentColor" />
      <rect x="12" y="26" width={fill} height="14" rx="2.5" className="fill-primary" />
    </Svg>
  );
}

export const FrontCameraArt = () => (
  <Svg>
    <rect x="18" y="6" width="28" height="52" rx="7" {...line} />
    <rect x="25" y="11" width="14" height="5" rx="2.5" fill="currentColor" />
    <circle cx="35.5" cy="13.5" r="1.4" className="fill-background" />
  </Svg>
);

/** Módulo de câmera com 1, 2 ou 3 lentes. */
export function CamerasArt({ lenses }: { lenses: number }) {
  const pos = lenses >= 3 ? [[24, 24], [24, 42], [41, 33]] : lenses === 2 ? [[24, 24], [24, 42]] : [[24, 24]];
  return (
    <Svg>
      <rect x="8" y="8" width="48" height="48" rx="13" {...line} />
      {pos.map(([x, y]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r="7.5" {...line} />
          <circle cx={x} cy={y} r="3" fill="currentColor" />
        </g>
      ))}
      <circle cx="44" cy="17" r="2.2" fill="currentColor" opacity={0.6} />
    </Svg>
  );
}

export const AiArt = ({ on }: { on: boolean }) => (
  <Svg>
    <circle cx="32" cy="32" r="22" {...line} opacity={on ? 1 : 0.35} />
    {on ? (
      <path d="M32 18c1.5 8 6 12.5 14 14-8 1.5-12.5 6-14 14-1.5-8-6-12.5-14-14 8-1.5 12.5-6 14-14Z" className="fill-primary" />
    ) : (
      <path d="M22 32h20" {...line} opacity={0.35} />
    )}
  </Svg>
);

export const SafetyArt = () => (
  <Svg>
    <path d="M32 6 12 14v16c0 13 9 22 20 27 11-5 20-14 20-27V14L32 6Z" {...line} />
    <text x="32" y="38" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">SOS</text>
  </Svg>
);

export function PortArt({ usbc }: { usbc: boolean }) {
  return (
    <Svg>
      {usbc ? (
        <rect x="14" y="25" width="36" height="14" rx="7" {...line} />
      ) : (
        <rect x="18" y="26" width="28" height="12" rx="3" {...line} />
      )}
      {usbc ? <rect x="21" y="30.5" width="22" height="3" rx="1.5" fill="currentColor" /> : <path d="M23 32h18" {...line} strokeDasharray="2 3" />}
    </Svg>
  );
}

export const ChargingArt = ({ magsafe }: { magsafe: boolean }) => (
  <Svg>
    <circle cx="32" cy="32" r="20" {...line} strokeWidth={magsafe ? 5 : 2.2} opacity={magsafe ? 1 : 0.8} />
    {magsafe && <path d="M32 52v8" {...line} strokeWidth={3} />}
    <path d="M34 22 27 34h7l-3 9 8-13h-7l2-8Z" fill="currentColor" />
  </Svg>
);
