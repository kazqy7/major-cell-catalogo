import { useEffect, useState } from "react";

/**
 * Imagem que troca suavemente, como na Apple: ao mudar o src, espera a nova carregar
 * e faz a foto antiga sumir aos poucos por cima da nova. As duas ficam na mesma célula
 * da grade, então não precisa de contêiner com position relative.
 */
export function SwapImage({ src, className = "", ...rest }: React.ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
  const [shown, setShown] = useState(src);
  const [prev, setPrev] = useState<string | null>(null);
  useEffect(() => {
    if (src === shown) return;
    const img = new Image();
    let cancelled = false;
    const done = () => {
      if (cancelled) return;
      setPrev(shown);
      setShown(src);
    };
    img.onload = done;
    img.onerror = done;
    img.src = src;
    if (img.complete) done();
    return () => {
      cancelled = true;
    };
  }, [src, shown]);
  return (
    <span className="grid h-full w-full place-items-center">
      <img {...rest} src={shown} key={shown} className={`[grid-area:1/1] ${prev ? "swap-in" : ""} ${className}`} />
      {prev && (
        <img
          src={prev}
          alt=""
          aria-hidden="true"
          onAnimationEnd={() => setPrev(null)}
          className={`swap-out pointer-events-none [grid-area:1/1] ${className}`}
        />
      )}
    </span>
  );
}
