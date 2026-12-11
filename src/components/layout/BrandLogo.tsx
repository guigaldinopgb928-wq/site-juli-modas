import { brand } from "../../data/brand";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-warm-white">
        <img
          src="/assets/images/logo-juli-modas.png"
          alt=""
          width="80"
          height="80"
          className="h-full w-full object-contain"
          loading="eager"
        />
      </span>
      {!compact ? (
        <span className="font-display text-2xl font-semibold leading-none">{brand.name}</span>
      ) : (
        <span className="visually-hidden">{brand.name}</span>
      )}
    </span>
  );
}
