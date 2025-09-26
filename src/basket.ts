import { calculateDeliveryCharges } from "./delivery";
import { IBasketOffer } from "./offer/IBasketOffer";
import { Product } from "./types";

export class Basket {
  private products: Product[] = [];
  constructor(
    private catalogue: Record<string, Product>,
    private offers: IBasketOffer[] = []
  ) {}
  add(code: string) {
    const p = this.catalogue[code];
    if (!p) throw new Error(`Unknown product code: ${code}`);
    this.products.push(p);
  }

  getSubtotalCents(): number {
    return this.products.reduce((s, p) => s + p.priceCents, 0);
  }
  getOffersDiscountCents(): number {
    return this.offers.reduce(
      (acc, offer) => acc + offer.apply(this.products).discountCents,
      0
    );
  }
  totalCents(): number {
    const subtotal = this.getSubtotalCents();
    const discount = this.getOffersDiscountCents();
    const afterOffers = subtotal - discount;
    const delivery = calculateDeliveryCharges(afterOffers);
    return afterOffers + delivery;
  }

  total(): string {
    const totalCents = this.totalCents();
    return (totalCents / 100).toFixed(2);
  }
}
