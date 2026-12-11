import { showNatal } from "./NatalBar";

// Posições e tempos fixos (não aleatórios) para o servidor e o navegador desenharem igual.
const FLAKES = Array.from({ length: 24 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 3 + (i % 3) * 2,
  duration: 9 + ((i * 7) % 8),
  delay: -((i * 5) % 14),
  drift: (i % 2 ? 1 : -1) * (10 + (i % 4) * 8),
}));

/** Neve leve até o Natal: só transform/opacity, não bloqueia cliques e some com "reduzir movimento". */
export function Snow() {
  if (!showNatal()) return null;
  return (
    <div aria-hidden="true" className="snow pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            ["--drift" as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
