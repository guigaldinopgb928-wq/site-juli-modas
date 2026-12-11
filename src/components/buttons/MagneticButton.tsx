import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { useRef } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface MagneticButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  variant?: "filled" | "outline" | "light";
}

export function MagneticButton({ children, className = "", variant = "filled", ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const reduced = useReducedMotion();

  const onMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (reduced || window.matchMedia("(pointer: coarse)").matches || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
    ref.current.style.setProperty("--x", `${x}px`);
    ref.current.style.setProperty("--y", `${y}px`);
  };

  const onMouseLeave = () => {
    ref.current?.style.setProperty("--x", "0px");
    ref.current?.style.setProperty("--y", "0px");
  };

  const variants = {
    filled: "bg-wine text-warm-white hover:bg-cocoa",
    outline: "border border-[var(--color-line)] bg-[rgba(255,253,251,0.75)] text-ink hover:border-wine hover:text-wine",
    light: "border border-white/30 bg-white/14 text-white backdrop-blur-md hover:bg-white hover:text-ink"
  };

  return (
    <a
      ref={ref}
      className={`magnetic-target inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold no-underline shadow-[0_12px_35px_rgba(113,53,47,0.12)] ${variants[variant]} ${className}`}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      {...props}
    >
      {children}
    </a>
  );
}
