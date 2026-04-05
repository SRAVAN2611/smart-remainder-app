import LoadingSkeleton, { Skeleton } from "./LoadingSkeleton";

export function SectionFallback({ cards = 3 }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <LoadingSkeleton cards={cards} />
    </div>
  );
}

export default function PageFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="glass-panel w-full max-w-3xl p-8">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="mt-5 h-12 w-2/3" />
        <Skeleton className="mt-4 h-4 w-full" />
        <Skeleton className="mt-2 h-4 w-5/6" />
        <div className="mt-10">
          <LoadingSkeleton cards={3} />
        </div>
      </div>
    </div>
  );
}
