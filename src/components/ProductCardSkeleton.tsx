export function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-crisp-white border border-subtle-border rounded overflow-hidden flex flex-col animate-pulse"
    >
      <div className="w-full aspect-[3/4] bg-surface-container" />
      <div className="p-5 flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <div className="h-3 w-20 bg-surface-container rounded" />
          <div className="h-4 w-16 bg-surface-container rounded" />
        </div>
        <div className="h-5 w-3/4 bg-surface-container rounded" />
        <div className="h-4 w-full bg-surface-container rounded" />
        <div className="h-3 w-1/2 bg-surface-container rounded mt-1" />
      </div>
    </div>
  );
}
