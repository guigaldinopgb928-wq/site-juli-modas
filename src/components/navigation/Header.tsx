import { Menu, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "../../data/brand";
import { buildGeneralWhatsAppUrl } from "../../lib/whatsapp";
import { BrandLogo } from "../layout/BrandLogo";
import { MobileMenu } from "./MobileMenu";
import { ScrollProgress } from "../motion/ScrollProgress";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 28);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <>
      <ScrollProgress />
      <header
        className={`fixed left-0 right-0 top-0 z-[80] transition-all duration-300 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div
          className={`mx-auto flex w-[calc(100%-2rem)] max-w-7xl items-center justify-between rounded-full border px-4 transition ${
            scrolled
              ? "border-[var(--color-line)] bg-[rgba(255,249,245,0.88)] py-2 shadow-[0_18px_55px_rgba(75,48,42,0.10)] backdrop-blur-xl"
              : "border-white/18 bg-white/8 py-2 text-white backdrop-blur-sm"
          }`}
        >
          <a href="#inicio" className="no-underline">
            <BrandLogo compact={false} />
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegação principal">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold no-underline opacity-90 transition hover:opacity-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href="#selecionados"
              className="grid h-11 w-11 place-items-center rounded-full border border-current/20 no-underline transition hover:bg-wine hover:text-white"
              aria-label="Ver produtos selecionados"
            >
              <ShoppingBag aria-hidden="true" size={18} />
            </a>
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-full bg-wine px-4 text-sm font-bold text-white no-underline transition hover:bg-cocoa"
            >
              WhatsApp
            </a>
          </div>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-current/25 lg:hidden"
            aria-label="Abrir menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Menu aria-hidden="true" size={20} />
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
