import { ShoppingBag, Trash2, Minus, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useCartStore } from "../store/useCartStore";
import BaseButton from "../components/sahred/BaseButton";

function Cart() {
  const {
    items,
    incresedQuantity,
    dicresedQuantity,
    deleteCartItem,
    deleteCart,
  } = useCartStore();

  console.log(items);
  const shippingFreePrice = 5.0;
  const freeShipping = 50.00

  function clearCart() {
    deleteCart();
  }

  function handelTrashItem(data) {
    deleteCartItem(data);
  }

  function handelDecrQuntity(data) {
    const findItem = items.find((item) => item?.id == data);
    dicresedQuantity(findItem);
  }
  function handelIncrQunty(data) {
    const findItem = items.find((item) => item?.id == data);
    incresedQuantity(findItem);
  }
  // const totalPrice = Number(item?.discountPrice * item?.qty)
  const subTotalPrice = items.reduce(
    (base, item) => base + Number(item?.discountPrice * item?.qty),
    0,
  );
  const formatPice = Number(subTotalPrice.toFixed(2));
  const totalAmunt =
    formatPice < freeShipping
      ? formatPice + shippingFreePrice
      : formatPice;

  if (items.length == 0) {
    return (
      <div className="container-page">
        <div className="mx-auto flex max-w-md flex-col items-center gap-3 py-16 text-center">
          <ShoppingBag size={40} className="text-muted" />
          <h2 className="text-xl font-bold">Your cart is empty</h2>
          <p className="text-sm text-muted">
            Add a few things and they’ll show up here.
          </p>

          <Link to="/products" className="btn btn-primary mt-2">
            Start shopping
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="container-page py-8">
      <div className="mb-6 flex items-end justify-between">
        <h1 className="text-3xl font-bold">
          Cart{" "}
          <span className="text-lg font-medium text-muted">
            ({items.length} items)
          </span>
        </h1>
        <BaseButton
          className="text-sm font-semibold text-muted underline underline-offset-4 hover:text-ink !bg-transparent"
          onClick={clearCart}
        >
          Clear cart
        </BaseButton>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item?.id}
              className="flex gap-4 rounded-2xl border border-line bg-surface p-3 sm:p-4"
            >
              <Link
                to={`/products/${item?.id}`}
                className="size-24 shrink-0 overflow-hidden rounded-xl bg-sunken sm:size-28"
              >
                <img
                  src={item?.thumbnail}
                  alt={item?.title}
                  className="size-full object-contain p-2"
                />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    to={`/products/${item?.id}`}
                    className="line-clamp-2 font-semibold hover:underline"
                  >
                    {item?.title}
                  </Link>
                  <BaseButton
                    className="grid size-8 shrink-0 place-items-center rounded-lg text-muted hover:bg-sunken hover:text-danger !bg-transparent !p-0"
                    onClick={() => handelTrashItem(item?.id)}
                  >
                    <Trash2 size={18} />
                  </BaseButton>
                </div>
                <p className="mt-1 text-sm text-muted">
                  ${item?.discountPrice} each
                </p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="inline-flex items-center rounded-lg border border-line bg-surface">
                    <BaseButton
                      className="grid size-9 place-items-center disabled:opacity-40 !bg-transparent !text-black"
                      onClick={() => handelDecrQuntity(item?.id)}
                      disabled={item?.qty <= 1}
                    >
                      <Minus size={16} />
                    </BaseButton>
                    <span
                      className="w-8 text-center text-sm font-semibold"
                      aria-live="polite"
                    >
                      {item?.qty}
                    </span>
                    <BaseButton
                      className="grid size-9 place-items-center disabled:opacity-40 !bg-transparent !text-black"
                      onClick={() => handelIncrQunty(item?.id)}
                      disabled={item?.qty >= item?.stock}
                    >
                      <Plus size={16} />
                    </BaseButton>
                  </div>
                  <p className="text-lg font-bold">
                    ${(Number(item?.discountPrice * item?.qty)).toFixed(2)}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <aside className="h-fit rounded-2xl border border-line bg-surface p-5 lg:sticky lg:top-24">
          <h2 className="text-lg font-bold">Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd className="font-medium">${formatPice}</dd>
            </div>
              <div className="flex justify-between">
                <dt className="text-muted">shipping </dt>
                <dd className="font-medium">
                  {formatPice < freeShipping ? `$${shippingFreePrice}` : "Free"}                 
                </dd>
              </div>

            <div className="flex justify-between border-t border-line pt-3 text-base font-bold">
              <dt>Total</dt>
              <dd>${totalAmunt}</dd>
            </div>
          </dl>
          {formatPice < freeShipping && (
            <p className="mt-3 text-xs text-muted">
              Add ${(Number(freeShipping - formatPice)).toFixed(2)} more for free shipping.
            </p>
          )}

          <Link to="/checkout" className="btn btn-primary mt-5 w-full !py-3">
            Go to checkout
          </Link>
          <Link
            to="/products"
            className="mt-3 block text-center text-sm font-semibold text-muted hover:text-ink"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}

export default Cart;
