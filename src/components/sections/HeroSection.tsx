import { ArrowDown, MessageCircle, ShoppingBag } from "lucide-react";
import { buildGeneralWhatsAppUrl } from "../../lib/whatsapp";
import { MagneticButton } from "../buttons/MagneticButton";
import { AnimatedHeading } from "../motion/AnimatedHeading";
import { VideoBackground } from "../motion/VideoBackground";

export function HeroSection() {
  return (
    <section id="inicio" className="hero-section relative min-h-[100svh] overflow-hidden bg-ink text-white">
      <div className="hero-media absolute inset-0">
        <VideoBackground
          posterDesktop="/assets/images/hero-poster-desktop.webp"
          posterMobile="/assets/images/hero-poster-mobile.webp"
          desktopMp4="/assets/videos/hero-desktop.mp4"
          mobileMp4="/assets/videos/hero-mobile.mp4"
          alt="Editorial visual da Juli Modas com moda feminina em tons quentes"
          className="h-full"
          priority
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(36,28,26,0.70),rgba(36,28,26,0.28),rgba(36,28,26,0.08)),linear-gradient(0deg,rgba(36,28,26,0.68),rgba(36,28,26,0.02)_45%)]" />
      </div>

      <div className="floral-line right-[8vw] top-[22vh] h-36 w-20 border-white/30" />

      <div className="hero-content relative z-10 flex min-h-[100svh] items-end px-4 pb-14 pt-28 md:px-8 lg:px-16">
        <div className="max-w-3xl">
          <p className="eyebrow text-petal">JULI MODAS · PORANGABA</p>
          <AnimatedHeading
            as="h1"
            className="display-title mt-5 text-white"
            lines={["Moda que", "realça sua", "essência."]}
          />
          <p className="mt-6 max-w-xl text-base leading-7 text-white/84 md:text-lg">
            Peças femininas escolhidas para acompanhar sua rotina, seus encontros e seus momentos.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <MagneticButton href="#selecionados" variant="light">
              <ShoppingBag aria-hidden="true" size={18} />
              Ver coleção
            </MagneticButton>
            <MagneticButton href={buildGeneralWhatsAppUrl()} target="_blank" rel="noreferrer" variant="light">
              <MessageCircle aria-hidden="true" size={18} />
              Falar no WhatsApp
            </MagneticButton>
          </div>
          <p className="mt-5 inline-flex rounded-full border border-white/24 bg-white/10 px-4 py-2 text-sm font-semibold text-white/82 backdrop-blur">
            Envio para todo o Brasil
          </p>
        </div>
      </div>

      <a
        href="#sobre"
        aria-label="Ir para a próxima seção"
        className="absolute bottom-6 right-6 z-20 hidden h-12 w-12 place-items-center rounded-full border border-white/30 text-white no-underline transition hover:bg-white hover:text-ink md:grid"
      >
        <ArrowDown aria-hidden="true" size={18} />
      </a>
      <div className="hero-cover-panel pointer-events-none absolute bottom-0 left-0 right-0 z-30 h-0 bg-ivory" />
    </section>
  );
}
