import { Link } from "react-router-dom";
import {useEffect} from "react";
import TopItemCard from "./TopItemCard";
import {useProductStore} from "../../store/productStore";


function HeroSection() {
  const { getTopRatedProducts , topRatedProducts } = useProductStore()

  useEffect(() => {
    const getRatedProduct = async () => {
      await getTopRatedProducts()
    }
    getRatedProduct()
  }, [])



    
  return (
    <section className="container-page grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-2 lg:py-20">
      <div>
        <h1 className="text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
          One shop for the whole list.
        </h1>
        <p className="mt-5 max-w-md text-lg text-muted">
          Groceries, gadgets, fragrances and furniture. Find it, add it, and
          check out in a minute.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/products"
            className="btn btn-primary !px-6 !py-3 !text-base"
          >
            Shop all products
          </Link>
          <a
            href="#categories"
            className="btn btn-outline !px-6 !py-3 !text-base"
          >
            Browse categories
          </a>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4" aria-label="Top rated right now">
        {topRatedProducts && (topRatedProducts.map((product) => (
            <TopItemCard
                key={product?.id}
                img={product?.thumbnail}
                title={product?.title}
                id={product?.id}
            />
        )))}
      </div>
    </section>
  );
}

export default HeroSection;
