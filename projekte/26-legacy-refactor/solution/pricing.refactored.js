// pricing.refactored.js
//
// LOESUNGS-HINWEIS (nicht abschreiben - erst selbst mit Claude Code ueben!).
//
// Dies zeigt EIN moegliches Ziel des Refactorings aus Kapitel 26: dieselbe
// Logik, aber in kleine, benannte Funktionen zerlegt. Entscheidend:
// Das VERHALTEN ist identisch zur Legacy-Version - inklusive aller Macken
// (keine qty -> 1, negativer Betrag bei Gutschein > 100 %, einmaliger
// Heavy-Zuschlag, keine Steuer bei unbekanntem Land). Genau das beweisen die
// charakterisierenden Tests, die unveraendert gruen bleiben muessen.
//
// So testest du diese Loesung gegen dieselbe Suite:
//   1. test/pricing.test.js importiert oben '../src/legacy/pricing.js'.
//   2. Tausche diesen Pfad temporaer gegen '../solution/pricing.refactored.js'.
//   3. `npm test` -> muss weiterhin 18x gruen sein.

'use strict';

const TAX_RATES = { CH: 0.081, DE: 0.19, AT: 0.20 };
const FREE_SHIPPING_THRESHOLD = 100;
const BASE_SHIPPING = 9.9;
const HEAVY_SURCHARGE = 20;

function round2(n) {
  return Math.round(n * 100) / 100;
}

function calcSubtotal(items) {
  let sub = 0;
  for (const it of items) {
    const qty = it.qty ?? 1; // Macke bewusst erhalten: fehlendes qty -> 1
    sub += it.price * qty;
  }
  return sub;
}

function calcVolumeDiscount(subtotal, type) {
  if (subtotal > 1000) {
    if (type === 'vip') return subtotal * 0.2;
    if (type === 'business') return subtotal * 0.15;
    return subtotal * 0.1;
  }
  if (subtotal > 500) {
    return type === 'vip' ? subtotal * 0.1 : subtotal * 0.05;
  }
  return type === 'vip' ? subtotal * 0.05 : 0;
}

function applyCoupon(subtotal, discount, coupon) {
  if (!coupon || !coupon.code) return discount;
  const percent = coupon.percent ?? 0;
  // Macke bewusst erhalten: kein Cap, Gutschein darf > 100 % sein
  return discount + (subtotal - discount) * (percent / 100);
}

function isReverseCharge(customer, country) {
  return (
    customer.type === 'business' &&
    Boolean(customer.taxId) &&
    country !== 'CH'
  );
}

function calcTax(taxableAmount, customer, country) {
  if (isReverseCharge(customer, country)) return 0;
  const rate = TAX_RATES[country] ?? 0; // unbekanntes Land -> 0 (Macke erhalten)
  return taxableAmount * rate;
}

function calcShipping(taxableAmount, items) {
  let shipping = taxableAmount < FREE_SHIPPING_THRESHOLD ? BASE_SHIPPING : 0;
  if (items.some((it) => it.category === 'heavy')) {
    shipping += HEAVY_SURCHARGE; // nur einmal, wie im Original
  }
  return shipping;
}

function calculateOrderTotal(order = {}) {
  const items = order.items ?? [];
  const customer = order.customer ?? {};
  const country = customer.country ?? 'CH';

  const subtotal = calcSubtotal(items);
  let discount = calcVolumeDiscount(subtotal, customer.type);
  discount = applyCoupon(subtotal, discount, order.coupon);

  const taxableAmount = subtotal - discount; // bewusst nicht auf 0 geklemmt
  const tax = calcTax(taxableAmount, customer, country);
  const shipping = calcShipping(taxableAmount, items);
  const total = taxableAmount + tax + shipping;

  return {
    subtotal: round2(subtotal),
    discount: round2(discount),
    taxableAmount: round2(taxableAmount),
    tax: round2(tax),
    shipping: round2(shipping),
    total: round2(total)
  };
}

module.exports = { calculateOrderTotal };
