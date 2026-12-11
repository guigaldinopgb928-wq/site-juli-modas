import { ArrowLeft } from "lucide-react";
import { brand } from "../data/brand";
import { MagneticButton } from "../components/buttons/MagneticButton";

export function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-ivory px-4 py-20 text-center">
      <div className="max-w-xl">
        <p className="eyebrow">Página não encontrada</p>
        <h1 className="mt-4 font-display text-6xl font-semibold leading-none text-ink">Volte para a coleção.</h1>
        <p className="mt-6 text-cocoa">
          Este endereço não existe no site da {brand.name}. Você pode retornar para a página principal e continuar
          escolhendo.
        </p>
        <MagneticButton href="/" className="mt-8">
          <ArrowLeft aria-hidden="true" size={18} />
          Voltar para o site
        </MagneticButton>
      </div>
    </main>
  );
}
