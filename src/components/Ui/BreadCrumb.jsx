import { Link } from "react-router-dom"
import {ChevronRight} from 'lucide-react'

function BreadCrumb({name = ""}){
    return(
        <>
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-muted">
                <Link
                    className="hover:text-ink"
                    to='/products'
                >
                    Shop
                </Link>
                <ChevronRight size={14} />
                <span className="truncate text-ink" >{name}</span>
            </nav>
        </>
    )
}

export default BreadCrumb