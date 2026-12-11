import { motion } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface MarqueeProps {
  text: string;
  tone?: "light" | "dark";
}

export function Marquee({ text, tone = "light" }: MarqueeProps) {
  const reduced = useReducedMotion();
  const repeated = Array.from({ length: 4 }, () => text).join(" ");

  return (
    <div
      className={`overflow-hidden border-y py-4 ${
        tone === "dark" ? "border-white/15 text-white/72" : "border-[var(--color-line)] text-[rgba(75,48,42,0.55)]"
      }`}
      aria-hidden="true"
    >
      <motion.p
        className="whitespace-nowrap font-display text-5xl font-semibold leading-none md:text-7xl"
        animate={reduced ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      >
        {repeated}
      </motion.p>
    </div>
  );
}
