import { SkeletonBlock } from "./SkeletonBlock";
import { SkeletonImage } from "./SkeletonImage";
import { SkeletonText } from "./SkeletonText";

export function GlobalSkeleton() {
  return (
    <div className="min-h-screen bg-ivory px-4 py-5 md:px-8" aria-label="Carregando site">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <SkeletonBlock className="h-8 w-36" rounded="rounded-full" />
        <SkeletonBlock className="h-10 w-28" rounded="rounded-full" />
      </div>
      <div className="mx-auto mt-12 grid max-w-6xl gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
        <div className="space-y-5">
          <SkeletonBlock className="h-4 w-48" rounded="rounded-full" />
          <SkeletonBlock className="h-14 w-full" />
          <SkeletonBlock className="h-14 w-11/12" />
          <SkeletonBlock className="h-14 w-3/4" />
          <SkeletonText lines={2} className="max-w-md" />
          <div className="flex gap-3">
            <SkeletonBlock className="h-12 w-36" rounded="rounded-full" />
            <SkeletonBlock className="h-12 w-40" rounded="rounded-full" />
          </div>
        </div>
        <SkeletonImage aspect="aspect-[4/5] md:aspect-[5/4]" className="min-h-[320px]" />
      </div>
    </div>
  );
}
