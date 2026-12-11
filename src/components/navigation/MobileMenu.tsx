import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { navItems } from "../../data/brand";
import { MagneticButton } from "../buttons/MagneticButton";
import { buildGeneralWhatsAppUrl } from "../../lib/whatsapp";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] bg-ivory px-5 py-5 text-ink"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Menu principal"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-3xl font-semibold">Juli Modas</span>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-[var(--color-line)]"
              aria-label="Fechar menu"
              onClick={onClose}
            >
              <X aria-hidden="true" size={20} />
            </button>
          </div>
          <nav className="mt-16" aria-label="Menu mobile">
            <ul className="space-y-4">
              {navItems.map((item, index) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                >
                  <a
                    href={item.href}
                    onClick={onClose}
                    className="block border-b border-[var(--color-line)] py-4 font-display text-5xl font-semibold leading-none text-ink no-underline"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>
          <div className="safe-bottom absolute inset-x-5 bottom-0">
            <MagneticButton href={buildGeneralWhatsAppUrl()} target="_blank" rel="noreferrer" className="w-full">
              Falar no WhatsApp
            </MagneticButton>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
