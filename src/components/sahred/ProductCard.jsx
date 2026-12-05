import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import BaseButton from "./BaseButton";
import { salesPrice } from "../../utils/format";
import Rating from "./Rating";
import { useCartStore } from "../../store/useCartStore";
import { useWishListStore } from "../../store/useWishlistStore";

function ProductCard({ product }) {
  const { addCart } = useCartStore();
  const { wishLists, addWishList , removeWishList} = useWishListStore();
  const isAdded = wishLists.find((wishlist) => wishlist?.id == product?.id)
  // const [isAdded, setIsAdded] = useState(false);
  const actualPrice = salesPrice(product?.price, product?.discountPercentage);
  function handelAddToCart(id) {
    const data = {
      id: id,
      title: product?.title,
      price: product?.price,
      qty: 1,
      thumbnail: product?.thumbnail,
      discountPrice: actualPrice,
      stock: product?.stock
    };
    addCart(data);
    console.log("Add to cart");
  }

  function handelWishlist(id) {
    const isExist = wishLists.find((wislist) => wislist?.id == id);
    if (isExist) {
      removeWishList(id)
      // setIsAdded(!isAdded);
    } else {
      const data = {
        id: id,
        title: product?.title,
        price: product?.price,
        qty: 1,
        thumbnail: product?.thumbnail,
        discountPercentage: product?.discountPercentage,
        discountPrice: actualPrice,
      };
      addWishList(data);
      console.log("wislist add");
      // setIsAdded(true);
    }
  }
  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="relative aspect-square bg-sunken">
          <Link to={`/products/${product?.id}`}>
            <img src={product?.thumbnail} alt={product?.title} />
          </Link>
          <span className="absolute left-3 top-3 rounded-md bg-accent px-2 py-1 text-xs font-bold text-accent-ink">
            {product?.discountPercentage} %
          </span>
          <BaseButton
            className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-surface/90 shadow-sm transition hover:scale-110"
            onClick={() => handelWishlist(product?.id)}
          >
            <Heart size={18} className={ isAdded ? "fill-danger not-[]:text-danger" : 'text-ink'} />
          </BaseButton>
        </div>
        <div className="flex flex-1 flex-col gap-2 p-4">
          <p className="text-xs text-muted">{product?.category}</p>
          <h3 className="line-clamp-2 text-base font-semibold leading-snug">
            <Link className="hover:underline" to={`/products/${product?.id}`}>
              {product?.title}
            </Link>
          </h3>
          <Rating rating={product?.rating} />
          <div className="mt-auto flex items-end justify-between gap-2 pt-2">
            <div>
              <p className="text-lg font-bold leading-none">${actualPrice}</p>
              {product?.discountPercentage && (
                <p className="mt-1 text-xs text-muted line-through">
                  ${product?.price}
                </p>
              )}
            </div>
            <BaseButton
              onClick={() => handelAddToCart(product?.id)}
              className=" !px-3"
            >
              <ShoppingCart size={16} />
              <span className="hidden sm:inline">Add</span>
            </BaseButton>
          </div>
        </div>
      </article>
    </>
  );
}

export default ProductCard;
