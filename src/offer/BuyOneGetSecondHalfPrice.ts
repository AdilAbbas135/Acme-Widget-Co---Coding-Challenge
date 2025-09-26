import { Product } from "../types";
import { IBasketOffer, OfferResult } from "./IBasketOffer";

export class BuyOneGetSecondHalfPrice implements IBasketOffer {
  private readonly targetCode = "R01";

  apply(products: Product[]): OfferResult {
    const redProducts = products.filter((p) => p.code === this.targetCode);
    const count = redProducts.length;

    if (count < 2) return { discountCents: 0 };
    const pairs = Math.floor(count / 2);
    const singlePrice = redProducts[0].priceCents;
    const halfPricePerItem = Math.round(singlePrice / 2);
    const discount = halfPricePerItem * pairs;
    return {
      discountCents: discount,
      description: `Buy one get second half for R01, pairs=${pairs}`,
    };
  }
}
