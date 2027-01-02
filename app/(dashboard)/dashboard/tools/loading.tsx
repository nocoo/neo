import { LayerCard } from "@nocoo/basalt/components/layer-card";
import { Skeleton } from "@/components/skeleton";

/**
 * Loading skeleton for the Tools page.
 * Matches ToolsView layout: 3 tool cards in a grid.
 */
export default function ToolsLoading() {
  return (
    <div className="space-y-6">
      {/* Tool cards grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => i).map((i) => (
          <LayerCard key={`skeleton-${i}`} padding="lg" className="min-w-0 space-y-3">
            {/* Icon + title */}
            <div className="flex items-center gap-2">
              <Skeleton variant="block" width="1.25rem" height="1.25rem" />
              <Skeleton width="5rem" height="1.25rem" />
            </div>
            {/* Description */}
            <Skeleton width="100%" height="1rem" />
            {/* Button */}
            <Skeleton variant="block" width="100%" height="2.5rem" />
          </LayerCard>
        ))}
      </div>
    </div>
  );
}
