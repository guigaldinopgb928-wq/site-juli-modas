import { motion } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { easings, stagger } from "../../lib/animations";

interface AnimatedHeadingProps {
  lines: string[];
  className?: string;
  as?: "h1" | "h2";
}

export function AnimatedHeading({ lines, className = "", as = "h2" }: AnimatedHeadingProps) {
  const reduced = useReducedMotion();
  const Tag = as;

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span className="block overflow-hidden" key={line}>
          <motion.span
            className="block"
            initial={reduced ? { opacity: 0 } : { y: "110%", opacity: 0 }}
            animate={as === "h1" ? { y: 0, opacity: 1 } : undefined}
            whileInView={as === "h2" ? { y: 0, opacity: 1 } : undefined}
            viewport={{ once: true, amount: 0.45 }}
            transition={{
              duration: reduced ? 0.18 : 0.82,
              delay: reduced ? 0 : index * stagger.relaxed,
              ease: easings.organic
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
