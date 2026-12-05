import Rating from "./Rating"


function ReviewSliderCard({name , comment , date , ratingVal}){
    return(
        <>
            <div className="rounded-2xl border border-line bg-surface p-4">
                <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold">
                        {name}
                    </p>
                    <Rating 
                        rating={ratingVal}
                    />
                </div>
                <p className="mt-2 text-sm text-muted">
                    {comment}
                </p>
                <p className="mt-3 text-xs text-muted">
                    {new Date(date).toLocaleDateString()}
                </p>
            </div>
        </>
    )
}

export default ReviewSliderCard