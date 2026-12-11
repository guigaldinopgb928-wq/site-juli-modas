import { MapPin, PackageCheck, Sparkles } from "lucide-react";
import { RevealText } from "../motion/RevealText";

const details = [
  { icon: MapPin, text: "Loja física em Porangaba" },
  { icon: Sparkles, text: "Atendimento próximo" },
  { icon: PackageCheck, text: "Envio para todo o Brasil" }
];

export function BrandIntroSection() {
  return (
    <section id="sobre" className="section-shell bg-ivory">
      <div className="section-container grid gap-12 lg:grid-cols-[0.75fr_1fr] lg:items-start">
        <div className="intro-number top-28 hidden font-display text-8xl font-semibold leading-none text-[rgba(201,119,69,0.30)] lg:sticky lg:block">
          01
        </div>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <div>
            <RevealText>
              <p className="eyebrow">Sobre a loja</p>
              <h2 className="section-title mt-4 text-balance">A moda pode ser simples.</h2>
            </RevealText>
            <RevealText delay={0.08}>
              <p className="body-copy mt-7">
                A Juli Modas nasceu para aproximar estilo e vida real. Selecionamos peças femininas versáteis,
                atuais e fáceis de combinar — para usar do seu jeito.
              </p>
            </RevealText>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {details.map(({ icon: Icon, text }) => (
                <RevealText key={text}>
                  <div className="rounded-[22px] border border-[var(--color-line)] bg-warm-white p-4">
                    <Icon aria-hidden="true" className="text-terracotta" size={21} />
                    <p className="mt-4 text-sm font-bold leading-5 text-cocoa">{text}</p>
                  </div>
                </RevealText>
              ))}
            </div>
          </div>

          <RevealText delay={0.16}>
            <div className="media-frame intro-image aspect-[4/5]">
              <img
                src="/assets/images/store-detail.webp"
                alt="Detalhe editorial da Juli Modas em Porangaba"
                width="720"
                height="900"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </RevealText>
        </div>
      </div>
      <div className="floral-line bottom-20 left-[6vw] h-32 w-20" />
    </section>
  );
}
