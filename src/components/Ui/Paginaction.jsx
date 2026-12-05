import BaseButton from "../sahred/BaseButton"
import { ChevronLeft , ChevronRight } from "lucide-react"

function Paginaction({totalPage , currentPage ,  handelPageChange}){
    function handelPrevPage(){
        handelPageChange((prev) => prev - 1)
    }
    function handelNextPage(){
        handelPageChange((prev) => prev + 1)
    }

    return(
        <>
            <nav className="mt-10 flex items-center justify-center gap-4" aria-label="Pagination">
                <BaseButton
                    className="btn btn-outline"
                    onClick={handelPrevPage}
                    disabled={currentPage < 1}
                >
                    <ChevronLeft size={16} /> Previous
                </BaseButton>
                <span className="text-sm text-muted">
                    Page {currentPage + 1} of {totalPage}
                </span>
                <BaseButton
                    className="btn btn-outline"
                    onClick={handelNextPage}
                    disabled={currentPage >= totalPage}
                >
                    Next <ChevronRight size={16} />
                </BaseButton>
            </nav>
        </>
    )
}

export default Paginaction