import { useEffect } from "react";
import { Link } from "react-router-dom";
import HeroSection from "../components/Ui/HeroSection";
import CategoryBadge from "../components/sahred/CategoryBadge";
// import { products } from "../services/MockData.service";
import ProductCard from "../components/sahred/ProductCard";
import { Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { useProductStore } from "../store/productStore";
import ProductSkeleton from "../components/Ui/ProductSkeleton";


const perks = [
  { icon: Truck, title: "Free shipping over $50", text: "Flat $5 below that." },
  {
    icon: RotateCcw,
    title: "30-day returns",
    text: "Changed your mind? Send it back.",
  },
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    text: "Pay on delivery or by card.",
  },
];
function Home() {
  const {getAllCategories, categoriesList , getTopProducts , topProducts , isLoading} = useProductStore()
  useEffect(() => {
    getAllCategories()
    getTopProducts()
  }, [])
  return (
    <>
      <HeroSection />

      <section id="categories" className="container-page scroll-mt-20 py-8">
        <h2 className="mb-4 text-2xl font-bold">Shop by category</h2>
        {isLoading ? (
          <div className="flex gap-2 overflow-hidden">
            {Array.from({ length: 8 }, (_, i) => <div key={i} className="skeleton h-10 w-28 shrink-0 rounded-full" />)}
          </div>
        ) : (
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {categoriesList.map((category) => (
            <CategoryBadge key={category.slug} category={category} />
          ))}
        </div>
        )}
        
      </section>

      <section className="container-page py-8">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="text-2xl font-bold">Top rated</h2>
          <Link
            to="/products?sort=rating-desc"
            className="text-sm font-semibold underline underline-offset-4"
          >
            See all
          </Link>
        </div>
        {isLoading ? (
          <ProductSkeleton
            count="8"
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {topProducts.map((product) => (
            <ProductCard key={product?.id} product={product} />
          ))}
        </div>
        )
        }
        
      </section>

      <section className="container-page py-8">
        <ul className="grid gap-6 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-3">
          {perks.map((perk, index) => (
            <li key={index} className="flex items-start gap-3">
              <perk.icon size={24} className="mt-0.5 shrink-0" />
              <div>
                <h3 className="font-semibold">{perk.title}</h3>
                <p className="text-sm text-muted">{perk.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default Home;
