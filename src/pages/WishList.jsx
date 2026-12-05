import { Link } from "react-router-dom";
import { useWishListStore } from "../store/useWishlistStore";
import { Heart } from "lucide-react";
import ProductCard from "../components/sahred/ProductCard";

function WishList() {
  const {wishLists} = useWishListStore()
  console.log("wishlist" , wishLists)
  if(!wishLists.length){
    return(
      <div className="container-page">
        <div className="mx-auto flex max-w-md flex-col items-center gap-3 py-16 text-center">
          <Heart size={40} className="text-muted" />
          <h2 className="text-xl font-bold">Nothing saved yet</h2>
          <p className="text-sm text-muted">
            Tap the heart on any product to keep it here for later.
          </p>

          <Link to="/products" className="btn btn-primary mt-2">
            Browse products
          </Link>
        </div>
      </div>
    )
  }
  return (
    <div className="container-page py-8">
      <h1 className="mb-6 text-3xl font-bold">
        Wishlist <span className="text-lg font-medium text-muted">({wishLists.length})</span>
      </h1>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {wishLists.map((wishlist) => (
          <ProductCard 
            key={wishlist?.id}
            product={wishlist}
          />
        ))}
      </div>
    </div>
  );
} 

export default WishList;