/** All prices are in cents and include VAT. */
export function basketTotal(lines, { freeDeliveryFrom, delivery, vat }) {
  const goods = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const shipping = goods === 0 || goods >= freeDeliveryFrom ? 0 : delivery;
  const total = goods + shipping;
  return { goods, delivery: shipping, total, vat: Math.round(total - total / (1 + vat)) };
}
