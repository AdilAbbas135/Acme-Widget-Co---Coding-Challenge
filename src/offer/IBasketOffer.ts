import { Product } from "../types";

export interface OfferResult {
  discountCents: number;
  description?: string;
}

export interface IBasketOffer {
  apply(products: Product[]): OfferResult;
}
