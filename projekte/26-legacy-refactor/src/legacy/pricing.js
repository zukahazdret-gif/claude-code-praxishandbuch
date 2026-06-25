// pricing.js
//
// ACHTUNG: Bewusst "alter", gewachsener Legacy-Code.
// Dies ist das Uebungsobjekt fuer Kapitel 26. Der Code laeuft, ist aber
// unschoen: eine ueberlange Funktion mit tief verschachtelten Verzweigungen,
// magischen Zahlen, doppelter Logik und stummen Sonderfaellen.
//
// WICHTIG fuer die Uebung: NICHT einfach "aufraeumen". Erst die
// charakterisierenden Tests (test/pricing.test.js) gruen sehen, dann in
// kleinen Schritten refaktorieren - das Verhalten muss exakt gleich bleiben.

'use strict';

// Berechnet die Bestellsumme eines Warenkorbs.
//
// order = {
//   items: [ { name, price, qty, category } ],
//   customer: { type, country, taxId },   // type: 'private' | 'business' | 'vip'
//   coupon: { code, percent }             // optional
// }
//
// Rueckgabe: Objekt mit Zwischensumme, Rabatt, Steuer, Versand und Gesamtbetrag.
function calculateOrderTotal(order) {
  // -- 1. Zwischensumme ---------------------------------------------------
  var sub = 0;
  if (order && order.items) {
    for (var i = 0; i < order.items.length; i++) {
      var it = order.items[i];
      // Macke: qty fehlt -> wird als 1 behandelt (alter Bugfix, nie dokumentiert)
      var q = it.qty;
      if (q === undefined || q === null) {
        q = 1;
      }
      sub = sub + it.price * q;
    }
  }

  // -- 2. Rabatt ----------------------------------------------------------
  var discount = 0;
  // Mengenrabatt nach Zwischensumme (verschachtelt, gewachsen)
  if (sub > 1000) {
    if (order.customer && order.customer.type === 'vip') {
      discount = sub * 0.2; // VIP bei grossen Bestellungen
    } else {
      if (order.customer && order.customer.type === 'business') {
        discount = sub * 0.15;
      } else {
        discount = sub * 0.1;
      }
    }
  } else if (sub > 500) {
    if (order.customer && order.customer.type === 'vip') {
      discount = sub * 0.1;
    } else {
      discount = sub * 0.05;
    }
  } else {
    // VIP bekommt auch bei kleinen Bestellungen etwas
    if (order.customer && order.customer.type === 'vip') {
      discount = sub * 0.05;
    }
  }

  // Gutschein obendrauf (Macke: kein Cap, Prozent ueber 100 erlaubt)
  if (order.coupon && order.coupon.code) {
    var p = order.coupon.percent;
    if (p === undefined || p === null) {
      p = 0;
    }
    discount = discount + (sub - discount) * (p / 100);
  }

  var afterDiscount = sub - discount;
  // Macke: kann negativ werden, wird NICHT auf 0 geklemmt
  // (z. B. Gutschein > 100 %)

  // -- 3. Steuer ----------------------------------------------------------
  var tax = 0;
  var country = 'CH';
  if (order.customer && order.customer.country) {
    country = order.customer.country;
  }
  // Business mit gueltiger taxId in der EU -> Reverse Charge, keine Steuer
  var reverse = false;
  if (order.customer && order.customer.type === 'business') {
    if (order.customer.taxId && country !== 'CH') {
      reverse = true;
    }
  }
  if (!reverse) {
    if (country === 'CH') {
      tax = afterDiscount * 0.081; // CH MwSt 8.1 %
    } else if (country === 'DE') {
      tax = afterDiscount * 0.19;
    } else if (country === 'AT') {
      tax = afterDiscount * 0.20;
    } else {
      tax = afterDiscount * 0.0; // unbekanntes Land: keine Steuer (Macke)
    }
  }

  // -- 4. Versand ---------------------------------------------------------
  var shipping = 0;
  if (afterDiscount < 100) {
    shipping = 9.9;
  } else {
    shipping = 0; // gratis ab 100
  }
  // Schwere Kategorie kostet extra, egal wie hoch die Summe
  if (order && order.items) {
    for (var j = 0; j < order.items.length; j++) {
      if (order.items[j].category === 'heavy') {
        shipping = shipping + 20;
        break; // nur einmal Zuschlag (gewollt? niemand weiss es)
      }
    }
  }

  // -- 5. Gesamt ----------------------------------------------------------
  var total = afterDiscount + tax + shipping;

  return {
    subtotal: round2(sub),
    discount: round2(discount),
    taxableAmount: round2(afterDiscount),
    tax: round2(tax),
    shipping: round2(shipping),
    total: round2(total)
  };
}

// Rundet auf 2 Nachkommastellen (alte Hilfsfunktion, bleibt wie sie ist)
function round2(n) {
  return Math.round(n * 100) / 100;
}

module.exports = { calculateOrderTotal: calculateOrderTotal };
