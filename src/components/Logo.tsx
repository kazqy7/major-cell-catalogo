import { Link } from "@tanstack/react-router";
import logo from "@/assets/major-cell-logo.webp";
import logoNatal from "@/assets/major-cell-logo-natal.webp";
import { showNatal } from "./NatalBar";

/**
 * Logo oficial da Major Cell — arquivo enviado pelo lojista, sem alterações
 * de desenho, só reduzido ao tamanho em que aparece no site (o original está em
 * major-cell-logo.png.asset.json). A altura é fixa e a largura acompanha a proporção original
 * (1200x681), então a marca nunca fica esticada, esmagada ou cortada.
 */
export function Logo({ className = "h-9 w-auto sm:h-12" }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Major Cell — ir para a página inicial"
      className="inline-flex shrink-0 items-center"
    >
      {/* Até o Natal: logo com gorro e neve (fundo transparente, 256x240), um pouco mais alta por ser quase quadrada. */}
      {showNatal() ? (
        <img
          src={logoNatal}
          alt="Major Cell — vendas e assistência técnica"
          width={256}
          height={240}
          className="h-14 w-auto object-contain sm:h-[4.5rem]"
          draggable={false}
        />
      ) : (
        <img
          src={logo}
          alt="Major Cell — vendas e assistência técnica"
          width={1200}
          height={681}
          className={`object-contain max-w-full ${className}`}
          draggable={false}
        />
      )}
    </Link>
  );
}
