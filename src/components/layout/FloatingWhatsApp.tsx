import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { buildGeneralWhatsAppUrl } from "../../lib/whatsapp";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const cta = document.getElementById("cta-final");
    let ctaVisible = false;
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.75 && !ctaVisible);
    const observer = cta
      ? new IntersectionObserver(
          ([entry]) => {
            ctaVisible = entry.isIntersecting;
            update();
          },
          {
            threshold: 0.22
          }
        )
      : null;

    update();
    window.addEventListener("scroll", update, { passive: true });
    if (cta && observer) observer.observe(cta);
    return () => {
      window.removeEventListener("scroll", update);
      observer?.disconnect();
    };
  }, []);

  return (
    <a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Fale com a Juli Modas pelo WhatsApp"
      className={`safe-bottom fixed bottom-4 right-4 z-[70] inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-wine px-4 py-3 text-sm font-bold text-white no-underline shadow-[0_18px_50px_rgba(113,53,47,0.28)] transition duration-300 md:right-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-5 opacity-0"
      }`}
    >
      <MessageCircle aria-hidden="true" size={18} />
      <span className="hidden sm:inline">Fale com a Juli Modas</span>
    </a>
  );
}
