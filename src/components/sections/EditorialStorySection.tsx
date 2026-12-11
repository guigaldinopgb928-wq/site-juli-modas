import { ArrowRight } from "lucide-react";
import { MagneticButton } from "../buttons/MagneticButton";
import { AnimatedHeading } from "../motion/AnimatedHeading";
import { RevealText } from "../motion/RevealText";
import { VideoBackground } from "../motion/VideoBackground";

export function EditorialStorySection() {
  return (
    <section className="editorial-section relative overflow-hidden bg-wine py-16 text-white md:py-24">
      <div className="section-container grid min-h-[82vh] gap-8 px-4 md:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-0">
        <div className="editorial-copy relative z-10">
          <RevealText>
            <p className="eyebrow text-petal">DO SEU JEITO</p>
          </RevealText>
          <AnimatedHeading
            className="section-title mt-5 text-white"
            lines={["Não é sobre", "seguir tudo.", "É sobre escolher", "o que combina", "com você."]}
          />
          <RevealText delay={0.12}>
            <p className="mt-7 max-w-md text-white/78">
              Peças que acompanham sua rotina sem apagar sua personalidade.
            </p>
          </RevealText>
          <RevealText delay={0.18}>
            <MagneticButton href="#selecionados" variant="light" className="mt-8">
              Descobrir a coleção
              <ArrowRight aria-hidden="true" size={18} />
            </MagneticButton>
          </RevealText>
        </div>

        <div className="editorial-media media-frame aspect-[4/5] bg-cocoa lg:aspect-[5/4]">
          <VideoBackground
            posterDesktop="/assets/images/editorial-story.webp"
            posterMobile="/assets/images/editorial-story.webp"
            desktopMp4="/assets/videos/editorial-desktop.mp4"
            mobileMp4="/assets/videos/ambient-01.mp4"
            alt="Editorial da Juli Modas com movimento e tecidos em tons quentes"
            className="h-full"
          />
        </div>
      </div>
    </section>
  );
}
