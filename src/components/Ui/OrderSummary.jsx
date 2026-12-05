function OrderSummary({children , formatPice = 0 , freeShipping = 0 , shippingFreePrice = 0 , totalAmunt = 0 }) {
  return (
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
      {children}
    </aside>
  );
}

export default OrderSummary;
