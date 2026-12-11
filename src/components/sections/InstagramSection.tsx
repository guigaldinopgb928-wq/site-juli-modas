import { Instagram } from "lucide-react";
import { brand } from "../../data/brand";
import { instagramPosts } from "../../data/testimonials";
import { Marquee } from "../motion/Marquee";
import { RevealText } from "../motion/RevealText";
import { SkeletonImage } from "../skeleton/SkeletonImage";
import { useState } from "react";

function InstagramTile({ post, index }: { post: (typeof instagramPosts)[number]; index: number }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <RevealText delay={index * 0.04}>
      <a
        href={post.href}
        target="_blank"
        rel="noreferrer"
        className="group relative block aspect-square overflow-hidden rounded-[22px] bg-[var(--color-skeleton-base)] no-underline"
      >
        {!loaded && <SkeletonImage aspect="absolute inset-0" className="h-full" />}
        <img
          src={post.image}
          alt={post.alt}
          width="600"
          height="600"
          loading="lazy"
          className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.04] ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setLoaded(true)}
        />
        <span className="absolute inset-0 flex items-center justify-center gap-2 bg-[rgba(36,28,26,0)] text-sm font-bold text-white opacity-0 transition group-hover:bg-[rgba(36,28,26,0.42)] group-hover:opacity-100">
          <Instagram aria-hidden="true" size={18} />
          Ver publicação
        </span>
      </a>
    </RevealText>
  );
}

export function InstagramSection() {
  return (
    <section id="instagram" className="bg-ivory py-16 md:py-24">
      <div className="section-container px-4 md:px-8 lg:px-0">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <RevealText>
            <p className="eyebrow">Instagram</p>
            <h2 className="section-title mt-4 text-balance">Acompanhe as novidades.</h2>
          </RevealText>
          <RevealText delay={0.08}>
            <p className="body-copy max-w-md">Novas peças, combinações e momentos da loja.</p>
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-line)] px-4 text-sm font-bold text-wine no-underline transition hover:border-wine hover:bg-wine hover:text-white"
            >
              <Instagram aria-hidden="true" size={17} />
              Ver Instagram {brand.instagramHandle}
            </a>
          </RevealText>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {instagramPosts.map((post, index) => (
            <InstagramTile key={post.id} post={post} index={index} />
          ))}
        </div>
      </div>
      <div className="mt-16">
        <Marquee text="JULI MODAS · MODA FEMININA · PORANGABA · ENVIO PARA TODO O BRASIL ·" />
      </div>
    </section>
  );
}
