# Acme Widget Co — Basket Proof of Concept

This repository contains a clean Node.js + TypeScript implementation for the StealthSeminar coding test: a basket system with delivery rules and offer strategies.

---

## What I included

- A small, well-structured TypeScript project demonstrating:
  - Clear interfaces and classes
  - Dependency injection (catalogue, delivery rules, offers injected into the `Basket`)
  - Strategy pattern for offers (each offer implements `IBasketOffer`)
  - Integer cents-based money handling to avoid floating-point issues
- A small test script that runs the 4 example baskets from the prompt and prints totals

---

## How it works

- Money is handled as integer cents to avoid floating point precision issues.
- Offers implement the `IBasketOffer` interface and can be injected into the `Basket`.
- Delivery calculation is implemented in a small function `calculateDeliveryCharge` so it's easy to replace with another strategy.
- The `Basket` is initialised with the product catalogue and a list of offers. Add products via `add(code)` and get the final price using `total()`.

## Assumptions & Notes

- Rounding: prices are stored in cents. When the offer requires halving an odd-cent price, `Math.round` is used to get the nearest cent for the half-price (this keeps results consistent). If a different rounding rule is required, we can easily change the offer implementation.
- Offer stacking: all offers are applied and their discounts summed. If offers should be mutually exclusive or have priorities, a simple priority mechanism can be added.

## Run

1. `npm install`
2. `npm start` to execute the sample baskets
