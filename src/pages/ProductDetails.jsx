import { useEffect, useState } from "react";
import { useProductStore } from "../store/productStore";
import { useParams } from "react-router-dom";
import BreadCrumb from "../components/Ui/BreadCrumb";
import Rating from "../components/sahred/Rating";
import { salesPrice } from "../utils/format";
import BaseButton from "../components/sahred/BaseButton";
import {
  Minus,
  Plus,
  ShoppingCart,
  Heart,
  Truck,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import ReviewSliderCard from "../components/sahred/ReviewSliderCard";
import DetailsSkeleton from "../components/Ui/DetailsSkeleton";
import { useCartStore } from "../store/useCartStore";
import { useWishListStore } from "../store/useWishlistStore";
import ProductCard from "../components/sahred/ProductCard";

function ProductDetails() {
  const { isLoading, oneProduct, products , getOneProduct , getAllProducts } = useProductStore();
  const {addCart} = useCartStore()
  const {wishLists , addWishList , removeWishList} = useWishListStore()
  const isAdded = wishLists.find((wishList) => wishList?.id == oneProduct?.id)
  const { id } = useParams();
  const [imageIdx, setImageIdx] = useState(0);
  const [quntityVal, setQuntityVal] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const actualPrice = salesPrice(oneProduct?.price, oneProduct?.discountPercentage);
  const category = oneProduct?.category




  useEffect(() => {
    const fetchData = async () => {
      await getOneProduct(id);
    };
    fetchData();
  }, [id, getOneProduct]);

  useEffect(() => {
    const fetchAll = async () => {
      const data = await getAllProducts({category})
      const filterData = data.filter((data) => data?.id != id)
      setRelatedProducts(filterData)
    };
    if(category){
      fetchAll();
    }
  } , [category , id])





  function handelChangeImg(payload) {
    setImageIdx(payload);
  }

  function handelIncrQunty() {
    setQuntityVal((prev) => prev + 1);
  }
  function handelDecrQuntity() {
    setQuntityVal((prev) => prev - 1);
  }

  function handelAddCart(item){
    const data = {
      id: item,
      title: oneProduct?.title,
      price: oneProduct?.price,
      qty: quntityVal || 1,
      thumbnail: oneProduct?.thumbnail,
      discountPrice: actualPrice,
    };
    addCart(data)
  }

  function handelWishlist(itemId){
    const isExist = wishLists.find((item) => item?.id == itemId )
    if(isExist){
      removeWishList(itemId)
    }else{
      const data = {
        id: id,
        title: oneProduct?.title,
        price: oneProduct?.price,
        qty: 1,
        thumbnail: oneProduct?.thumbnail,
        discountPercentage: oneProduct?.discountPercentage,
        discountPrice: actualPrice,
      };
      addWishList(data)
    }
  }

  return (
    <section className="container-page py-8">
      {isLoading ? (
        <DetailsSkeleton />
      ) : (
        <>
          <BreadCrumb name={oneProduct?.title} />
          <div className="grid gap-8 md:grid-cols-2 lg:gap-14">
            <div>
              <div className="aspect-square overflow-hidden rounded-2xl border border-line bg-sunken">
                <img
                  src={oneProduct?.images?.[imageIdx]}
                  alt={oneProduct?.title}
                  className="size-full object-contain p-6"
                />
              </div>
              {oneProduct?.images?.length > 1 && (
                <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
                  {oneProduct?.images.map((img, index) => (
                    <button
                      className={`size-16 shrink-0 overflow-hidden rounded-lg border bg-sunken sm:size-20 ${index == imageIdx ? "border-ink disabled opacity-40" : "border-line"}`}
                      key={index}
                      onClick={(e) => handelChangeImg(index)}
                    >
                      <img src={img} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            {/* info */}
            <div>
              <p className="text-sm text-muted">{oneProduct?.category}</p>
              <h1 className="mt-1 text-3xl font-bold sm:text-4xl">
                {oneProduct?.title}
              </h1>
              <div className="mt-3 flex items-center gap-3">
                <Rating rating={oneProduct?.rating} />
                <span className="text-sm text-muted">
                  {oneProduct?.reviews?.length} Reviews
                </span>
              </div>
              <div className="mt-5 flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-bold">
                  ${actualPrice}
                </span>
                {oneProduct?.discountPercentage && (
                  <>
                    <span className="text-lg text-muted line-through">
                      ${oneProduct?.price}
                    </span>
                    <span className="rounded-md bg-accent px-2 py-1 text-xs font-bold text-accent-ink">
                      Save {oneProduct?.discountPercentage}%
                    </span>
                  </>
                )}
              </div>
              <p className="mt-5 max-w-prose leading-relaxed text-muted">
                {oneProduct?.description}
              </p>
              <p
                className={`mt-4 text-sm font-semibold ${oneProduct?.stock == 0 ? "text-danger" : "text-ok"} `}
              >
                {oneProduct?.stock == 0
                  ? "Out Stock"
                  : oneProduct?.stock <= 10
                    ? `Only ${oneProduct?.stock} Left`
                    : "In Stock"}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-lg border border-line bg-surface">
                  <BaseButton
                    className="grid size-9 place-items-center disabled:opacity-40 !bg-transparent scheme-light text-black "
                    onClick={handelDecrQuntity}
                    disabled={quntityVal <= 1}
                  >
                    <Minus size={16} />
                  </BaseButton>
                  <span
                    className="w-8 text-center text-sm font-semibold"
                    aria-live="polite"
                  >
                    {quntityVal}
                  </span>
                  <BaseButton
                    className="grid size-9 place-items-center disabled:opacity-40 !bg-transparent !text-black"
                    onClick={handelIncrQunty}
                    disabled={quntityVal >= oneProduct?.stock}
                  >
                    <Plus size={16} />
                  </BaseButton>
                </div>
                <BaseButton
                  className="flex-1 !py-3 sm:flex-none sm:!px-8"
                  disabled={oneProduct?.stock == 0}
                  onClick={() => handelAddCart(oneProduct?.id)}
                >
                  <ShoppingCart size={18} /> Add to cart
                </BaseButton>
                <BaseButton className="btn-outline !px-3 !py-3" onClick={() => handelWishlist(oneProduct?.id)}>
                  <Heart size={18} className={isAdded ? "fill-danger text-danger" : 'text-ink'} />
                </BaseButton>
              </div>
              <div className="mt-2">
                <BaseButton
                  className="btn-outline !px-6 !py-3 sm:w-auto sm:!px-8"
                  disabled={oneProduct?.stock == 0}
                >
                  Buy Now
                </BaseButton>
                <ul className="mt-8 space-y-3 rounded-2xl border border-line bg-surface p-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Truck size={18} className="mt-0.5 shrink-0" />{" "}
                    {oneProduct?.shippingInformation || "Ships within 3–5 days"}
                  </li>
                  <li className="flex items-start gap-3">
                    <RotateCcw size={18} className="mt-0.5 shrink-0" />{" "}
                    {oneProduct?.returnPolicy || "30-day return policy"}
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck size={18} className="mt-0.5 shrink-0" />{" "}
                    {oneProduct?.warrantyInformation || "Standard warranty"}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {oneProduct?.reviews && (
            <div className="mt-14">
              <h2 className="mb-5 text-2xl font-bold">Reviews</h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {oneProduct?.reviews.map((review , index) => (
                  <ReviewSliderCard
                    key={index}
                    name={review?.reviewerName}
                    ratingVal={review?.rating}
                    comment={review?.comment}
                    date={review?.date}
                  />
                ))}
                  
              </div>
            </div>
          )}

          <div className="mt-14">
            <h2 className="mb-5 text-2xl font-bold">Related Products</h2>
            {relatedProducts.length > 0 && (
              <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                {relatedProducts.slice(0, 4).map((item) => (
                  <ProductCard 
                    key={item?.id}
                    product={item}
                  />
                ))}
                
              </div>
            )}
            
          </div>
        </>
      )}
    </section>
  );
}

export default ProductDetails;
