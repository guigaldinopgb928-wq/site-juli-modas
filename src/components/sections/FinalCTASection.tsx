import { ArrowRight, MessageCircle } from "lucide-react";
import { buildGeneralWhatsAppUrl } from "../../lib/whatsapp";
import { MagneticButton } from "../buttons/MagneticButton";
import { AnimatedHeading } from "../motion/AnimatedHeading";
import { RevealText } from "../motion/RevealText";
import { VideoBackground } from "../motion/VideoBackground";

export function FinalCTASection() {
  return (
    <section id="cta-final" className="section-shell overflow-hidden bg-[rgba(242,213,202,0.55)]">
      <div className="section-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <RevealText>
            <p className="eyebrow">Escolha com calma</p>
          </RevealText>
          <AnimatedHeading
            className="section-title mt-4"
            lines={["Encontrou algo", "que combina", "com você?"]}
          />
          <RevealText delay={0.12}>
            <p className="body-copy mt-6">
              Fale com a Juli Modas e confira tamanhos, cores e disponibilidade.
            </p>
          </RevealText>
          <RevealText delay={0.18}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <MagneticButton href={buildGeneralWhatsAppUrl()} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" size={18} />
                Chamar no WhatsApp
              </MagneticButton>
              <MagneticButton href="#selecionados" variant="outline">
                Ver produtos
                <ArrowRight aria-hidden="true" size={18} />
              </MagneticButton>
            </div>
          </RevealText>
        </div>

        <RevealText delay={0.08}>
          <div className="media-frame cta-image aspect-[4/5] lg:aspect-[5/4]">
            <VideoBackground
              posterDesktop="/assets/images/final-cta.webp"
              posterMobile="/assets/images/final-cta.webp"
              desktopMp4="/assets/videos/cta-desktop.mp4"
              mobileMp4="/assets/videos/cta-mobile.mp4"
              alt="Editorial feminino da Juli Modas para chamada final"
              className="h-full"
            />
          </div>
        </RevealText>
      </div>
    </section>
  );
}
