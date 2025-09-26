export function calculateDeliveryCharges(subtotalCents: number) {
  if (subtotalCents < 5000) return 495;
  else if (subtotalCents < 9000) return 295;
  else return 0;
}
