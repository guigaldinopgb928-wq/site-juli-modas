import { AnimatePresence, motion } from "framer-motion";
import { brand } from "../../data/brand";
import { BrandLogo } from "./BrandLogo";

interface AppPreloaderProps {
  complete: boolean;
}

export function AppPreloader({ complete }: AppPreloaderProps) {
  return (
    <AnimatePresence>
      {!complete && (
        <motion.div
          className="fixed inset-0 z-[120] grid place-items-center overflow-hidden bg-ivory text-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { delay: 0.65, duration: 0.4 } }}
          aria-label="Carregando Juli Modas"
        >
          <motion.div
            className="absolute left-0 top-0 h-full w-1/2 bg-ivory"
            exit={{ x: "-100%", transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] } }}
          />
          <motion.div
            className="absolute right-0 top-0 h-full w-1/2 bg-ivory"
            exit={{ x: "100%", transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] } }}
          />
          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 140 70"
              className="mb-8 h-20 w-40 text-terracotta"
              fill="none"
            >
              <motion.path
                d="M12 48 C34 10 67 10 70 48 C73 10 106 10 128 48 M70 48 C60 61 38 60 30 47 M70 48 C80 61 102 60 110 47"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.15, ease: "easeInOut" }}
              />
            </svg>
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.24, duration: 0.48 }}
              className="mb-5"
            >
              <BrandLogo compact />
            </motion.div>
            <div className="overflow-hidden">
              <motion.p
                className="font-display text-5xl font-semibold leading-none"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.45, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              >
                {brand.name}
              </motion.p>
            </div>
            <motion.p
              className="mt-4 text-sm font-semibold text-cocoa"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
            >
              Carregando sua próxima escolha.
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
