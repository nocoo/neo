import { LayerCard } from "@nocoo/basalt/components/layer-card";
import { Skeleton } from "@/components/skeleton";

/**
 * Loading skeleton for the Backup page.
 * Matches BackupView layout: warning card + 3 action cards + Backy status card.
 */
export default function BackupLoading() {
  return (
    <div className="space-y-6">
      {/* Warning banner skeleton */}
      <Skeleton variant="block" width="100%" height="5rem" />

      {/* Action cards grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => i).map((i) => (
          <LayerCard key={`skeleton-${i}`} padding="lg" className="min-w-0 space-y-4">
            {/* Icon + title */}
            <div className="flex items-center gap-3">
              <Skeleton variant="block" width="2.5rem" height="2.5rem" />
              <div className="space-y-2">
                <Skeleton width="6rem" height="1rem" />
                <Skeleton width="10rem" height="0.75rem" />
              </div>
            </div>
            {/* Button */}
            <Skeleton variant="block" width="100%" height="2.5rem" />
          </LayerCard>
        ))}
      </div>

      {/* Backy status card skeleton */}
      <LayerCard padding="lg" className="space-y-4">
        <div className="flex items-center gap-3">
          <Skeleton variant="block" width="2.5rem" height="2.5rem" />
          <div className="space-y-2">
            <Skeleton width="8rem" height="1rem" />
            <Skeleton width="12rem" height="0.75rem" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Skeleton variant="block" width="100%" height="4rem" />
          <Skeleton variant="block" width="100%" height="4rem" />
          <Skeleton variant="block" width="100%" height="4rem" />
        </div>
      </LayerCard>
    </div>
  );
}
