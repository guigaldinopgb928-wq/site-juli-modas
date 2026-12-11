import { categories } from "../../data/categories";
import { CategoryCard } from "../cards/CategoryCard";
import { RevealText } from "../motion/RevealText";

export function CategoryRailSection() {
  return (
    <section id="categorias" className="category-section section-shell overflow-hidden bg-warm-white">
      <div className="section-container">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <RevealText>
            <p className="eyebrow">Categorias</p>
            <h2 className="section-title mt-4 text-balance">Escolha por momento.</h2>
          </RevealText>
          <RevealText delay={0.08}>
            <p className="body-copy max-w-md">
              Peças para acompanhar diferentes versões do seu dia.
            </p>
          </RevealText>
        </div>
      </div>

      <div className="category-track flex gap-4 overflow-x-auto px-4 pb-5 [scrollbar-width:none] md:gap-6 md:px-[max(var(--space-page),calc((100vw-1180px)/2))]">
        {categories.map((category, index) => (
          <CategoryCard key={category.id} category={category} index={index} />
        ))}
      </div>
    </section>
  );
}
