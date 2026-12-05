function ProductSkeletonCard() {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-line bg-surface"
      aria-hidden="true"
    >
      <div className="skeleton aspect-square" />
      <div className="space-y-3 p-4">
        <div className="skeleton h-3 w-1/3 rounded" />
        <div className="skeleton h-4 w-4/5 rounded" />
        <div className="skeleton h-3 w-1/4 rounded" />
        <div className="skeleton mt-4 h-8 w-full rounded-lg" />
      </div>
    </div>
  );
}

function ProductSkeleton({count}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }, (_, i) => (
        <ProductSkeletonCard key={i} />
      ))}
    </div>
  );
}

export default ProductSkeleton
