import type { ReactNode } from "react";
import { RevealText } from "./RevealText";

interface SectionTransitionProps {
  children: ReactNode;
  className?: string;
}

export function SectionTransition({ children, className = "" }: SectionTransitionProps) {
  return <RevealText className={className}>{children}</RevealText>;
}
