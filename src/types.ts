export type ProductCode = "R01" | "G01" | "B01";

export interface Product {
  name: string;
  code: ProductCode;
  priceCents: number;
}
