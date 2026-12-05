

export const salesPrice = (price , discountPercentage) => {
  const discountAmount = (price * discountPercentage) / 100;
  const salesPrice = price - discountAmount;
  return salesPrice.toFixed(2);
}