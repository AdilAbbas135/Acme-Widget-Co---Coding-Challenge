import { PRODUCT_CATALOGUE } from "./products";
import { Basket } from "./basket";
import { BuyOneGetSecondHalfPrice } from "./offer/BuyOneGetSecondHalfPrice";

function runExample(basketCodes: string[]) {
  const basket = new Basket(PRODUCT_CATALOGUE, [
    new BuyOneGetSecondHalfPrice(),
  ]);
  basketCodes.forEach((code) => basket.add(code));
  console.log(`${basketCodes.join(", ")} -> $${basket.total()}`);
}

console.log("Experimental Verification of the System:");
runExample(["B01", "G01"]);
runExample(["R01", "R01"]);
runExample(["R01", "G01"]);
runExample(["B01", "B01", "R01", "R01", "R01"]);
