import {Star} from "lucide-react";

function Rating({ rating = 0 , size = 14 }) {

    return (
        <>
            <span className="inline-flex items-center gap-1 text-xs font-semibold" aria-label={`Rated ${rating} out of 5`}>
                <Star size={size} className="fill-accent text-accent" />
                {rating.toFixed(1)}
            </span>
        </>
    )
}

export default Rating;