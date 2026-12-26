import { LayerCard } from "@nocoo/basalt/components/layer-card";
import { Skeleton } from "@/components/skeleton";

/**
 * Loading skeleton for the Settings page.
 * Matches SettingsView layout: 2 settings cards (Encryption + Backy).
 */
export default function SettingsLoading() {
  return (
    <div className="space-y-6">
      {/* Encryption Key card skeleton */}
      <LayerCard padding="lg" className="space-y-4">
        <div className="flex items-center gap-3">
          <Skeleton variant="block" width="2.5rem" height="2.5rem" />
          <div className="space-y-2">
            <Skeleton width="8rem" height="1rem" />
            <Skeleton width="14rem" height="0.75rem" />
          </div>
        </div>
        <Skeleton variant="block" width="100%" height="2.5rem" />
        <div className="flex gap-2">
          <Skeleton variant="block" width="6rem" height="2.25rem" />
          <Skeleton variant="block" width="6rem" height="2.25rem" />
        </div>
      </LayerCard>

      {/* Backy Integration card skeleton */}
      <LayerCard padding="lg" className="space-y-4">
        <div className="flex items-center gap-3">
          <Skeleton variant="block" width="2.5rem" height="2.5rem" />
          <div className="space-y-2">
            <Skeleton width="9rem" height="1rem" />
            <Skeleton width="16rem" height="0.75rem" />
          </div>
        </div>
        <div className="space-y-3">
          <Skeleton variant="block" width="100%" height="2.5rem" />
          <Skeleton variant="block" width="100%" height="2.5rem" />
        </div>
        <div className="flex gap-2">
          <Skeleton variant="block" width="8rem" height="2.25rem" />
          <Skeleton variant="block" width="7rem" height="2.25rem" />
        </div>
      </LayerCard>
    </div>
  );
}
