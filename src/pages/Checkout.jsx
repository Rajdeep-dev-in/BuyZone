import { useState } from "react";
import BaseInput from "../components/sahred/BaseInput";
import Field from "../components/sahred/Field";
import OrderSummary from "../components/Ui/OrderSummary";
import BaseButton from "../components/sahred/BaseButton";
import { useCartStore } from "../store/useCartStore";
import { Navigate , Link } from "react-router-dom";
import { useUserStore } from "../store/useUserStore";
import { PackageCheck } from "lucide-react";

function CheckOut() {
  const {items , deleteCart} = useCartStore()
  const {user , updateUser} = useUserStore()
  console.log(user)

  if(user == null){
    return (
      <Navigate to="/login" replace />
    )
  }
  const [fullName, setFullName] = useState(user?.full_Name || '');
  const [email, setEmail] = useState(user?.Email || "");
  const [address, setAddress] = useState(user?.address || "");
  const [city, setCity] = useState(user?.city || "");
  const [postalCode, setPostalCode] = useState(user?.pinCode || '');
  const [payment, setPayment] = useState("cod");
  const [orderId , setOrderId] = useState(null)

  console.log(items);
  const shippingFreePrice = 5.0;
  const freeShipping = 50.00

  const subTotalPrice = items.reduce(
    (base, item) => base + Number(item?.discountPrice * item?.qty),
    0,
  );
  const formatPice = Number(subTotalPrice.toFixed(2));
  const totalAmunt =
    formatPice < freeShipping
      ? formatPice + shippingFreePrice
      : formatPice;

  function onSubmit(e) {
    e.preventDefault();
    console.log("form Submit")
    const data = {
      full_Name: fullName,
      Email: email,
      address: address,
      city: city,
      pinCode: postalCode,
      payment_Mode: payment
    }
    const genOrderId = Date.now().toString().slice(-6)
    setOrderId(genOrderId)
    updateUser(data)
    console.log(data)
    setAddress('')
    setCity('')
    setPostalCode('')
    deleteCart()

  }
  // if(items.length == 0){
  //   return(
  //     <Navigate to="/cart" replace />
  //   )
  // }

  if(orderId){
    return(
      <div className="container-page flex max-w-lg flex-col items-center gap-3 py-20 text-center">
        <PackageCheck size={48} className="text-ok" />
        <h1 className="text-3xl font-bold">Thanks, {user?.full_Name.split(" ")[0]} !</h1>
        <p className="text-muted">
          Order <strong className="text-ink">{orderId}</strong> is confirmed. We’ll email the details to {user?.Email}
        </p>
        <Link to="/products" className="btn btn-primary mt-3">Keep shopping</Link>
      </div>
    )
  }
  
  
  return (
    <div className="container-page py-8">
      <h1 className="mb-6 text-3xl font-bold">Checkout</h1>
      <form onSubmit={onSubmit} className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <fieldset className="grid gap-4 rounded-2xl border border-line bg-surface p-5 sm:grid-cols-2">
            <legend className="px-2 text-lg font-bold">Delivery</legend>
            <div className="sm:col-span-2">
              <Field label="Full name">
                <BaseInput
                  className="input opacity-50 cursor-not-allowed"
                  placeholder="e.g John Dow"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  disabled={true}
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Email">
                <BaseInput
                  type="email"
                  className="input opacity-50 cursor-not-allowed"
                  placeholder="e.g John@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={true}
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Address">
                <BaseInput
                  className="input"
                  placeholder="Enter address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </Field>
            </div>
            <Field label="City">
              <BaseInput
                className="input"
                placeholder="e.g Kolkata"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </Field>
            <Field label="Postal code">
              <BaseInput
                className="input"
                placeholder="e.g 127567"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
              />
            </Field>
          </fieldset>

          <fieldset className="space-y-3 rounded-2xl border border-line bg-surface p-5">
            <legend className="px-2 text-lg font-bold">Payment</legend>
            <label
              className="flex cursor-pointer items-start gap-3 rounded-xl border p-3 border-ink"
            >
              <input 
                type="radio"
                name="payment"
                className="mt-1 accent-[var(--accent)]" 
                checked
                value={payment}
                onChange={(e) => setPayment(payment)}
              />
              <span>
                <span className="block font-semibold">Pay on delivery</span>
                <span className="text-sm text-muted">Cash or card when it arrives.</span>
              </span>
            </label>
          </fieldset>
        </div>
        <OrderSummary
          formatPice={formatPice}
          totalAmunt={totalAmunt}
          freeShipping={freeShipping}
          shippingFreePrice={shippingFreePrice}
        >
          {formatPice < freeShipping && (
            <p className="mt-3 text-xs text-muted">
              Add ${(Number(freeShipping - formatPice)).toFixed(2)} more for free shipping.
            </p>
          )}
          <BaseButton
            type="submit"
            className="btn btn-primary mt-5 w-full !py-3"
          >
            Place Order
          </BaseButton>
        </OrderSummary>
      </form>
    </div>
  );
}

export default CheckOut;
