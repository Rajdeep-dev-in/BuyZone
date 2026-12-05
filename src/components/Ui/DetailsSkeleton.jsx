

function DetailsSkeleton(){
    return(
        <div className="container-page grid gap-8 py-8 md:grid-cols-2" aria-hidden="true">
      <div className="skeleton aspect-square rounded-2xl" />
      <div className="space-y-4">
        <div className="skeleton h-4 w-1/3 rounded" />
        <div className="skeleton h-9 w-4/5 rounded" />
        <div className="skeleton h-5 w-1/4 rounded" />
        <div className="skeleton h-24 w-full rounded" />
        <div className="skeleton h-12 w-full rounded-lg" />
      </div>
    </div>
    )
}

export default DetailsSkeleton