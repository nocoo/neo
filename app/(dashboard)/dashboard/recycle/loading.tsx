import { LayerCard } from "@nocoo/basalt/components/layer-card";
import { Skeleton } from "@/components/skeleton";

/**
 * Loading skeleton for the Recycle Bin page.
 * Matches RecycleBinView layout: search bar + list of deleted secrets.
 */
export default function RecycleLoading() {
  return (
    <div className="space-y-6">
      {/* Search bar */}
      <Skeleton variant="block" width="100%" height="2.5rem" />

      {/* Deleted secrets list */}
      <div className="space-y-2">
        {Array.from({ length: 6 }, (_, i) => i).map((i) => (
          <LayerCard key={`skeleton-${i}`} className="flex items-center gap-3">
            {/* Theme color indicator */}
            <Skeleton variant="block" width="2rem" height="2rem" />
            {/* Name + issuer */}
            <div className="flex-1 space-y-2">
              <Skeleton width="8rem" height="1rem" />
              <Skeleton width="6rem" height="0.75rem" />
            </div>
            {/* Deleted date */}
            <Skeleton width="5rem" height="0.75rem" />
            {/* Action buttons */}
            <div className="flex gap-1">
              <Skeleton variant="block" width="2rem" height="2rem" />
              <Skeleton variant="block" width="2rem" height="2rem" />
            </div>
          </LayerCard>
        ))}
      </div>
    </div>
  );
}
