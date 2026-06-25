// Warenkorb-Logik. Absichtlich mit kleinen Schwachstellen, damit der
// daily-reviewer im Kapitel-28-Durchlauf konkrete Befunde liefern kann.

/**
 * Summiert price * qty ueber alle Positionen.
 * @param {Array<{price:number, qty:number}>} items
 * @returns {number} Zwischensumme
 */
export function calculateTotal(items) {
  let total = 0;
  for (const item of items) {
    // [HINWEIS] keine Validierung von price/qty (NaN, negativ moeglich)
    total += item.price * item.qty;
  }
  return total;
}

/**
 * Wendet einen prozentualen Rabatt an.
 * @param {number} subtotal
 * @param {number} percent  0..100
 * @returns {number}
 */
export function applyDiscount(subtotal, percent) {
  // [WICHTIG] percent wird nicht begrenzt; >100 ergibt negativen Betrag
  return subtotal - (subtotal * percent) / 100;
}
