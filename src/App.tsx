import { useEffect } from "react";
import { AppPreloader } from "./components/layout/AppPreloader";
import { FloatingWhatsApp } from "./components/layout/FloatingWhatsApp";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/navigation/Header";
import { BrandIntroSection } from "./components/sections/BrandIntroSection";
import { CategoryRailSection } from "./components/sections/CategoryRailSection";
import { EditorialStorySection } from "./components/sections/EditorialStorySection";
import { FeaturedProductsSection } from "./components/sections/FeaturedProductsSection";
import { FinalCTASection } from "./components/sections/FinalCTASection";
import { HeroSection } from "./components/sections/HeroSection";
import { InstagramSection } from "./components/sections/InstagramSection";
import { StoreTrustSection } from "./components/sections/StoreTrustSection";
import { brand } from "./data/brand";
import { usePreloader } from "./hooks/usePreloader";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { NotFound } from "./pages/NotFound";
import type Lenis from "lenis";

function useStructuredData() {
  useEffect(() => {
    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": ["LocalBusiness", "ClothingStore"],
          name: brand.name,
          description:
            "Moda feminina em Porangaba, SP. Vestidos, conjuntos e peças selecionadas com atendimento pelo WhatsApp.",
          url: brand.canonicalUrl,
          telephone: brand.whatsappDisplay,
          sameAs: [brand.instagramUrl],
          address: {
            "@type": "PostalAddress",
            streetAddress: brand.address.street,
            addressLocality: brand.address.city,
            addressRegion: brand.address.state,
            postalCode: brand.address.cep,
            addressCountry: brand.address.country
          }
        },
        {
          "@type": "WebSite",
          name: brand.name,
          url: brand.canonicalUrl
        }
      ]
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "juli-modas-structured-data";
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    return () => script.remove();
  }, []);
}

function useMotionSystem(reducedMotion: boolean) {
  useEffect(() => {
    let destroyed = false;
    let lenisInstance: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;
    let mediaMatcher: { revert: () => void } | null = null;

    async function setup() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (destroyed) return;

      gsap.registerPlugin(ScrollTrigger);

      if (!reducedMotion) {
        const { default: Lenis } = await import("lenis");
        if (destroyed) return;
        const currentLenis = new Lenis({
          duration: 1.05,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true
        });
        lenisInstance = currentLenis;
        currentLenis.on("scroll", ScrollTrigger.update);
        tickerCallback = (time: number) => currentLenis.raf(time * 1000);
        gsap.ticker.add(tickerCallback);
        gsap.ticker.lagSmoothing(0);
      }

      const mm = gsap.matchMedia();
      mediaMatcher = mm;

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".hero-media", {
          scale: 0.94,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });

        gsap.to(".hero-content", {
          y: -90,
          opacity: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-section",
            start: "25% top",
            end: "bottom top",
            scrub: true
          }
        });

        gsap.to(".hero-cover-panel", {
          height: "34vh",
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-section",
            start: "50% top",
            end: "bottom top",
            scrub: true
          }
        });

        gsap.fromTo(
          ".intro-image",
          { clipPath: "inset(12% 0 12% 0)" },
          {
            clipPath: "inset(0% 0 0% 0)",
            ease: "power4.out",
            scrollTrigger: {
              trigger: ".intro-image",
              start: "top 78%",
              end: "top 35%",
              scrub: true
            }
          }
        );

        gsap.to(".editorial-media img, .cta-image img", {
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: ".editorial-section",
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });

        return undefined;
      });

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = document.querySelector<HTMLElement>(".category-track");
        if (track) {
          const distance = Math.max(0, track.scrollWidth - window.innerWidth + 96);
          if (distance > 0) {
            gsap.to(track, {
              x: -distance,
              ease: "none",
              scrollTrigger: {
                trigger: ".category-section",
                start: "top top",
                end: () => `+=${distance}`,
                scrub: true,
                pin: true,
                anticipatePin: 1
              }
            });
          }
        }

        ScrollTrigger.create({
          trigger: ".editorial-section",
          start: "top top",
          end: "+=55%",
          pin: true,
          pinSpacing: true
        });

        return undefined;
      });

      ScrollTrigger.refresh();
    }

    setup();

    return () => {
      destroyed = true;
      import("gsap").then(({ gsap }) => {
        if (tickerCallback) gsap.ticker.remove(tickerCallback);
      });
      lenisInstance?.destroy();
      mediaMatcher?.revert();
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      });
    };
  }, [reducedMotion]);
}

export default function App() {
  const preloaded = usePreloader();
  const reducedMotion = useReducedMotion();
  const isKnownRoute = window.location.pathname === "/" || window.location.pathname === "/index.html";

  useStructuredData();
  useMotionSystem(reducedMotion);

  if (!isKnownRoute) {
    return <NotFound />;
  }

  return (
    <div className="page-shell">
      <AppPreloader complete={preloaded} />
      <Header />
      <main id="conteudo">
        <HeroSection />
        <BrandIntroSection />
        <CategoryRailSection />
        <FeaturedProductsSection />
        <EditorialStorySection />
        <StoreTrustSection />
        <InstagramSection />
        <FinalCTASection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
