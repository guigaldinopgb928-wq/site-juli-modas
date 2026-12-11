import { MessageCircle, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import type { Product } from "../../types/product";
import { formatCurrency } from "../../lib/formatCurrency";
import { buildProductWhatsAppUrl } from "../../lib/whatsapp";
import { SkeletonImage } from "../skeleton/SkeletonImage";
import { SkeletonText } from "../skeleton/SkeletonText";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const [loaded, setLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const href =
    product.purchaseMode === "checkout" && product.checkoutUrl
      ? product.checkoutUrl
      : buildProductWhatsAppUrl(product.name);
  const isCheckout = product.purchaseMode === "checkout";

  return (
    <motion.article
      className={`group relative overflow-hidden rounded-[24px] border border-[var(--color-line)] bg-warm-white shadow-[0_24px_70px_rgba(75,48,42,0.08)] ${
        index === 0 || index === 5 ? "md:col-span-2" : ""
      }`}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.58, delay: index * 0.05 }}
    >
      {product.badge && (
        <motion.span
          className="absolute left-4 top-4 z-10 rounded-full bg-[rgba(255,253,251,0.90)] px-3 py-1 text-xs font-bold text-wine shadow-sm backdrop-blur"
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          {product.badge}
        </motion.span>
      )}

      <div
        className="relative aspect-[4/5] overflow-hidden bg-[var(--color-skeleton-base)]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {!loaded && <SkeletonImage aspect="absolute inset-0" className="h-full" />}
        <img
          src={hovered && product.hoverImage ? product.hoverImage : product.image}
          alt={`${product.name} disponível na Juli Modas`}
          width="900"
          height="1125"
          loading="lazy"
          className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.035] ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setLoaded(true)}
        />
      </div>

      <div className="space-y-4 p-4 md:p-5">
        {loaded ? (
          <>
            <div>
              <p className="text-xs font-bold uppercase text-wine">{product.category}</p>
              <h3 className="mt-2 min-h-14 font-display text-3xl font-semibold leading-none text-ink">
                {product.name}
              </h3>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-lg font-bold text-cocoa">{formatCurrency(product.price)}</span>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-bold no-underline transition ${
                  isCheckout
                    ? "bg-wine text-white hover:bg-cocoa"
                    : "border border-[rgba(113,53,47,0.35)] text-wine hover:bg-wine hover:text-white"
                }`}
                aria-label={`${isCheckout ? "Comprar agora" : "Ver no WhatsApp"}: ${product.name}`}
              >
                {isCheckout ? <ShoppingBag aria-hidden="true" size={16} /> : <MessageCircle aria-hidden="true" size={16} />}
                <span className="hidden sm:inline">{isCheckout ? "Comprar agora" : "Ver no WhatsApp"}</span>
              </a>
            </div>
          </>
        ) : (
          <>
            <SkeletonText lines={2} />
            <div className="flex items-center justify-between">
              <div className="skeleton h-5 w-24 rounded-full" />
              <div className="skeleton h-11 w-28 rounded-full" />
            </div>
          </>
        )}
      </div>
    </motion.article>
  );
}
