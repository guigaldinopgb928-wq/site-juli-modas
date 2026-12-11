import { ArrowRight } from "lucide-react";
import { products } from "../../data/products";
import { ProductCard } from "../cards/ProductCard";
import { MagneticButton } from "../buttons/MagneticButton";
import { RevealText } from "../motion/RevealText";

export function FeaturedProductsSection() {
  return (
    <section id="selecionados" className="section-shell bg-ivory">
      <div className="section-container">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <RevealText>
            <p className="eyebrow">Curadoria</p>
            <h2 className="section-title mt-4 text-balance">Selecionados para você.</h2>
          </RevealText>
          <RevealText delay={0.08}>
            <p className="body-copy max-w-md">Uma curadoria enxuta. Escolhas mais fáceis.</p>
          </RevealText>
        </div>

        {products.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="rounded-[28px] border border-[var(--color-line)] bg-warm-white p-8 text-center">
            <p className="font-display text-4xl font-semibold">Novas peças em breve.</p>
            <p className="mx-auto mt-4 max-w-lg text-cocoa">
              A seleção está sendo atualizada. Fale no WhatsApp para consultar disponibilidade.
            </p>
          </div>
        )}

        <RevealText className="mt-10 flex justify-center">
          <MagneticButton href="#categorias" variant="outline">
            Ver toda a coleção
            <ArrowRight aria-hidden="true" size={18} />
          </MagneticButton>
        </RevealText>
      </div>
    </section>
  );
}
