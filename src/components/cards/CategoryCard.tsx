import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Category } from "../../types/product";
import { SkeletonImage } from "../skeleton/SkeletonImage";
import { useState } from "react";

interface CategoryCardProps {
  category: Category;
  index: number;
}

export function CategoryCard({ category, index }: CategoryCardProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.article
      className="group min-w-[78vw] overflow-hidden rounded-[28px] border border-[var(--color-line)] bg-warm-white shadow-[0_22px_70px_rgba(75,48,42,0.08)] sm:min-w-[24rem] lg:min-w-[28rem]"
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: index * 0.06 }}
    >
      <a href="#selecionados" className="block text-inherit no-underline">
        <div className="relative aspect-[3/4] overflow-hidden bg-[var(--color-skeleton-base)]">
          {!loaded && <SkeletonImage aspect="absolute inset-0" className="h-full" />}
          <img
            src={category.image}
            alt={`Categoria ${category.name} da Juli Modas`}
            width="720"
            height="960"
            loading="lazy"
            className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.04] ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setLoaded(true)}
          />
        </div>
        <div className="space-y-4 p-5 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-4xl font-semibold leading-none text-ink">{category.name}</h3>
              <p className="mt-3 text-sm leading-6 text-cocoa">{category.description}</p>
            </div>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--color-line)] text-wine transition group-hover:bg-wine group-hover:text-white">
              <ArrowUpRight aria-hidden="true" size={18} />
            </span>
          </div>
          <span className="inline-flex text-sm font-bold text-wine">Ver peças</span>
        </div>
      </a>
    </motion.article>
  );
}
