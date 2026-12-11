import { MapPinned, MessageCircle, Navigation, PackageCheck, Star } from "lucide-react";
import { brand, mapsUrl } from "../../data/brand";
import { trustSignals } from "../../data/testimonials";
import { buildGeneralWhatsAppUrl } from "../../lib/whatsapp";
import { RevealText } from "../motion/RevealText";

const icons = [MapPinned, MessageCircle, PackageCheck, Star];

export function StoreTrustSection() {
  return (
    <section id="loja" className="section-shell bg-[rgba(242,213,202,0.45)]">
      <div className="section-container">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-end">
          <RevealText>
            <p className="eyebrow">Loja física</p>
            <h2 className="section-title mt-4 text-balance">Perto de você. Onde você estiver.</h2>
            <p className="body-copy mt-6">
              Em Porangaba, a Juli Modas atende com proximidade. Para quem está longe, o WhatsApp aproxima a escolha.
            </p>
          </RevealText>

          <div className="grid gap-3 sm:grid-cols-2">
            {trustSignals.map((item, index) => {
              const Icon = icons[index];
              const href = item.hrefType === "maps" ? mapsUrl : buildGeneralWhatsAppUrl();
              return (
                <RevealText key={item.title} delay={index * 0.04}>
                  <article className="h-full rounded-[24px] border border-[var(--color-line)] bg-warm-white p-5">
                    <Icon aria-hidden="true" className="text-wine" size={23} />
                    <h3 className="mt-5 font-display text-3xl font-semibold leading-none text-ink">{item.title}</h3>
                    <p className="mt-3 min-h-12 text-sm leading-6 text-cocoa">{item.text}</p>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-line)] px-4 text-sm font-bold text-wine no-underline transition hover:border-wine hover:bg-wine hover:text-white"
                    >
                      {item.action}
                      <Navigation aria-hidden="true" size={15} />
                    </a>
                  </article>
                </RevealText>
              );
            })}
          </div>
        </div>

        <RevealText className="mt-12">
          <div className="relative overflow-hidden rounded-[30px] border border-[var(--color-line)] bg-warm-white p-5 md:p-8">
            <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
              <div className="media-frame aspect-[16/10] rounded-[22px]">
                <img
                  src="/assets/images/store-map.webp"
                  alt="Mapa estilizado da localização da Juli Modas em Porangaba"
                  width="960"
                  height="600"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-[52%] top-[46%] z-10 grid h-10 w-10 place-items-center rounded-full bg-wine text-white shadow-[0_12px_32px_rgba(113,53,47,0.3)]">
                  <MapPinned aria-hidden="true" size={18} />
                </span>
              </div>
              <div>
                <p className="eyebrow">Porangaba · SP</p>
                <h3 className="mt-4 font-display text-5xl font-semibold leading-none text-ink">Rua Quatro de Junho, 478</h3>
                <p className="mt-5 text-cocoa">
                  {brand.address.district}, {brand.address.city} — {brand.address.state}. Atendimento pelo WhatsApp para
                  consultar tamanhos, cores e disponibilidade.
                </p>
              </div>
            </div>
          </div>
        </RevealText>
      </div>
    </section>
  );
}
