import { cn } from "../lib/utils";

export function Skeleton({ className }) {
  return <div className={cn("skeleton rounded-[24px]", className)} />;
}

export default function LoadingSkeleton({ cards = 3 }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: cards }).map((_, index) => (
        <div key={index} className="glass-panel p-5">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-4 h-7 w-3/4" />
          <Skeleton className="mt-4 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-5/6" />
          <div className="mt-6 flex gap-3">
            <Skeleton className="h-10 flex-1 rounded-full" />
            <Skeleton className="h-10 flex-1 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
