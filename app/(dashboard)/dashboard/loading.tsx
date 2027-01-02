import { LayerCard } from "@nocoo/basalt/components/layer-card";
import { Skeleton } from "@/components/skeleton";

/**
 * Loading skeleton for the Secrets page.
 * Matches SecretsView layout: search bar + action buttons + card grid.
 */
export default function SecretsLoading() {
  return (
    <div className="space-y-6">
      {/* Search + actions */}
      <div className="flex items-center gap-2">
        <Skeleton variant="block" width="auto" height="2.5rem" className="flex-1" />
        <Skeleton variant="block" width="2.5rem" height="2.5rem" />
        <Skeleton variant="block" width="2.5rem" height="2.5rem" />
        <Skeleton variant="block" width="2.5rem" height="2.5rem" />
      </div>

      {/* Secret card grid skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3">
        {Array.from({ length: 12 }, (_, i) => i).map((i) => (
          <LayerCard key={`skeleton-${i}`} padding="lg" className="min-w-0 space-y-3">
            {/* Issuer row */}
            <div className="flex items-center gap-2">
              <Skeleton variant="block" width="2rem" height="2rem" />
              <div className="flex-1 space-y-2">
                <Skeleton width="5rem" height="0.75rem" />
                <Skeleton width="7rem" height="0.75rem" />
              </div>
            </div>
            {/* OTP code */}
            <Skeleton width="8rem" height="2rem" />
            {/* Progress bar */}
            <Skeleton width="100%" height="0.25rem" />
          </LayerCard>
        ))}
      </div>
    </div>
  );
}
