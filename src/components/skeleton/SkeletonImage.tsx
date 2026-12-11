import { SkeletonBlock } from "./SkeletonBlock";

interface SkeletonImageProps {
  aspect?: string;
  className?: string;
}

export function SkeletonImage({ aspect = "aspect-[4/5]", className = "" }: SkeletonImageProps) {
  return <SkeletonBlock className={`${aspect} w-full ${className}`} />;
}
