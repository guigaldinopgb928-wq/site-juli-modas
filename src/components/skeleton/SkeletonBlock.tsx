interface SkeletonBlockProps {
  className?: string;
  rounded?: string;
  ariaLabel?: string;
}

export function SkeletonBlock({
  className = "",
  rounded = "rounded-[24px]",
  ariaLabel = "Carregando conteúdo"
}: SkeletonBlockProps) {
  return <div className={`skeleton ${rounded} ${className}`} aria-label={ariaLabel} aria-hidden="true" />;
}
