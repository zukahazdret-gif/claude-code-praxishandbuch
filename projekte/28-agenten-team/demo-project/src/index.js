// Demo-Einstiegspunkt: ein winziger Warenkorb-Rechner.
// Bewusst mit kleinen Schwaechen versehen, damit der daily-reviewer
// im Kapitel-28-Durchlauf etwas zu finden hat.
import { calculateTotal, applyDiscount } from "./cart.js";

const cart = [
  { name: "TV", price: 499.0, qty: 1 },
  { name: "Wandhalterung", price: 39.9, qty: 2 },
];

const subtotal = calculateTotal(cart);
const total = applyDiscount(subtotal, 10);

console.log(`Zwischensumme: ${subtotal.toFixed(2)} CHF`);
console.log(`Gesamt (10% Rabatt): ${total.toFixed(2)} CHF`);
