export function isServiceDiscountActive(service, referenceDate) {
  if (!service?.discount || service.discount <= 0) return false;

  const refDate = referenceDate || new Date().toISOString().split("T")[0];

  if (service.discountStart && refDate < service.discountStart) return false;
  if (service.discountEnd && refDate > service.discountEnd) return false;

  return true;
}

export function getEffectiveDiscount(service, loyaltyDiscount = 0, referenceDate) {
  if (isServiceDiscountActive(service, referenceDate)) {
    return service.discount;
  }

  return loyaltyDiscount ?? 0;
}

export function getEffectivePrice(service, loyaltyDiscount = 0, referenceDate) {
  const discount = getEffectiveDiscount(service, loyaltyDiscount, referenceDate);
  const price = Number(service?.price ?? 0);

  return Number((price - (price * discount) / 100).toFixed(2));
}