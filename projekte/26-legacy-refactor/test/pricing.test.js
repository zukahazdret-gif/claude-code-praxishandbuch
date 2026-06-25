// Charakterisierende Tests fuer calculateOrderTotal().
//
// Zweck (siehe Kapitel 26.3): Diese Tests pruefen NICHT, ob der Code fachlich
// "richtig" ist. Sie halten das HEUTIGE Verhalten exakt fest - Macken inklusive -,
// damit ein spaeteres Refactoring nichts unbemerkt veraendert.
//
// Regel: Diese Suite muss gegen den UNVERAENDERTEN Legacy-Code gruen sein.
// Nach jedem Refactoring-Schritt muss sie gruen BLEIBEN.
//
// Laeuft mit dem eingebauten Test-Runner von Node (node:test), keine Dependency.

const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateOrderTotal } = require('../src/legacy/pricing.js');

test('einfache Bestellung, Privatkunde CH, unter allen Schwellen', () => {
  const order = {
    items: [{ name: 'Kabel', price: 20, qty: 2, category: 'normal' }],
    customer: { type: 'private', country: 'CH' }
  };
  const r = calculateOrderTotal(order);
  // sub=40, kein Rabatt, afterDiscount=40, tax=40*0.081=3.24,
  // shipping=9.9 (unter 100), total=40+3.24+9.9=53.14
  assert.deepEqual(r, {
    subtotal: 40,
    discount: 0,
    taxableAmount: 40,
    tax: 3.24,
    shipping: 9.9,
    total: 53.14
  });
});

test('fehlende qty wird als 1 behandelt (alte Macke)', () => {
  const order = {
    items: [{ name: 'Maus', price: 50 }], // kein qty
    customer: { type: 'private', country: 'CH' }
  };
  const r = calculateOrderTotal(order);
  // sub=50, kein Rabatt, tax=50*0.081=4.05, shipping=9.9, total=63.95
  assert.equal(r.subtotal, 50);
  assert.equal(r.tax, 4.05);
  assert.equal(r.total, 63.95);
});

test('Privatkunde >1000 bekommt 10% Mengenrabatt', () => {
  const order = {
    items: [{ name: 'TV', price: 1200, qty: 1, category: 'normal' }],
    customer: { type: 'private', country: 'CH' }
  };
  const r = calculateOrderTotal(order);
  // sub=1200, discount=120, afterDiscount=1080, tax=1080*0.081=87.48,
  // shipping=0 (>=100), total=1080+87.48=1167.48
  assert.equal(r.discount, 120);
  assert.equal(r.taxableAmount, 1080);
  assert.equal(r.tax, 87.48);
  assert.equal(r.shipping, 0);
  assert.equal(r.total, 1167.48);
});

test('VIP >1000 bekommt 20% Mengenrabatt', () => {
  const order = {
    items: [{ name: 'TV', price: 2000, qty: 1, category: 'normal' }],
    customer: { type: 'vip', country: 'CH' }
  };
  const r = calculateOrderTotal(order);
  // sub=2000, discount=400, afterDiscount=1600, tax=129.6, shipping=0
  assert.equal(r.discount, 400);
  assert.equal(r.taxableAmount, 1600);
  assert.equal(r.tax, 129.6);
  assert.equal(r.total, 1729.6);
});

test('Business >1000 bekommt 15% Mengenrabatt', () => {
  const order = {
    items: [{ name: 'Serverrack', price: 1500, qty: 1, category: 'normal' }],
    customer: { type: 'business', country: 'CH' }
  };
  const r = calculateOrderTotal(order);
  // sub=1500, discount=225, afterDiscount=1275, tax=103.275 -> 103.28
  assert.equal(r.discount, 225);
  assert.equal(r.taxableAmount, 1275);
  assert.equal(r.tax, 103.28);
});

test('VIP bei kleiner Bestellung (<=500) bekommt 5%', () => {
  const order = {
    items: [{ name: 'Buch', price: 100, qty: 1, category: 'normal' }],
    customer: { type: 'vip', country: 'CH' }
  };
  const r = calculateOrderTotal(order);
  // sub=100, discount=5, afterDiscount=95, tax=95*0.081=7.695 -> 7.7,
  // shipping=9.9 (afterDiscount 95 < 100), total=95+7.7+9.9=112.6 (gerundet)
  assert.equal(r.discount, 5);
  assert.equal(r.taxableAmount, 95);
  assert.equal(r.tax, 7.7);
  assert.equal(r.shipping, 9.9);
  assert.equal(r.total, 112.6);
});

test('Privatkunde >500 bekommt 5% Mengenrabatt', () => {
  const order = {
    items: [{ name: 'Monitor', price: 600, qty: 1, category: 'normal' }],
    customer: { type: 'private', country: 'CH' }
  };
  const r = calculateOrderTotal(order);
  // sub=600, discount=30, afterDiscount=570, tax=570*0.081=46.17, shipping=0
  assert.equal(r.discount, 30);
  assert.equal(r.taxableAmount, 570);
  assert.equal(r.tax, 46.17);
});

test('VIP >500 (<=1000) bekommt 10%', () => {
  const order = {
    items: [{ name: 'Monitor', price: 800, qty: 1, category: 'normal' }],
    customer: { type: 'vip', country: 'CH' }
  };
  const r = calculateOrderTotal(order);
  // sub=800, discount=80, afterDiscount=720
  assert.equal(r.discount, 80);
  assert.equal(r.taxableAmount, 720);
});

test('Gutschein wird auf den Restbetrag nach Mengenrabatt angewendet', () => {
  const order = {
    items: [{ name: 'TV', price: 1200, qty: 1, category: 'normal' }],
    customer: { type: 'private', country: 'CH' },
    coupon: { code: 'SAVE10', percent: 10 }
  };
  const r = calculateOrderTotal(order);
  // sub=1200, mengenRabatt=120, dann coupon: discount=120+(1200-120)*0.1=120+108=228
  // afterDiscount=972, tax=972*0.081=78.732 -> 78.73, shipping=0
  assert.equal(r.discount, 228);
  assert.equal(r.taxableAmount, 972);
  assert.equal(r.tax, 78.73);
});

test('Gutschein ueber 100% macht den Betrag negativ (Macke, nicht geklemmt)', () => {
  const order = {
    items: [{ name: 'Kleinteil', price: 100, qty: 1, category: 'normal' }],
    customer: { type: 'private', country: 'CH' },
    coupon: { code: 'CRAZY', percent: 150 }
  };
  const r = calculateOrderTotal(order);
  // sub=100, kein Mengenrabatt, coupon: discount=0+(100-0)*1.5=150
  // afterDiscount=100-150=-50, tax=-50*0.081=-4.05,
  // shipping: afterDiscount<100 -> 9.9, total=-50-4.05+9.9=-44.15
  assert.equal(r.discount, 150);
  assert.equal(r.taxableAmount, -50);
  assert.equal(r.tax, -4.05);
  assert.equal(r.shipping, 9.9);
  assert.equal(r.total, -44.15);
});

test('Business mit taxId in DE -> Reverse Charge, keine Steuer', () => {
  const order = {
    items: [{ name: 'Serverrack', price: 2000, qty: 1, category: 'normal' }],
    customer: { type: 'business', country: 'DE', taxId: 'DE123456789' }
  };
  const r = calculateOrderTotal(order);
  // sub=2000, discount=300 (business 15%), afterDiscount=1700,
  // reverse=true -> tax=0, shipping=0, total=1700
  assert.equal(r.discount, 300);
  assert.equal(r.tax, 0);
  assert.equal(r.total, 1700);
});

test('Privatkunde DE zahlt 19% Steuer', () => {
  const order = {
    items: [{ name: 'Buch', price: 200, qty: 1, category: 'normal' }],
    customer: { type: 'private', country: 'DE' }
  };
  const r = calculateOrderTotal(order);
  // sub=200, kein Rabatt, tax=200*0.19=38, shipping=0 (>=100), total=238
  assert.equal(r.tax, 38);
  assert.equal(r.total, 238);
});

test('Privatkunde AT zahlt 20% Steuer', () => {
  const order = {
    items: [{ name: 'Buch', price: 300, qty: 1, category: 'normal' }],
    customer: { type: 'private', country: 'AT' }
  };
  const r = calculateOrderTotal(order);
  // sub=300, tax=60, shipping=0, total=360
  assert.equal(r.tax, 60);
  assert.equal(r.total, 360);
});

test('unbekanntes Land -> keine Steuer (Macke)', () => {
  const order = {
    items: [{ name: 'Buch', price: 300, qty: 1, category: 'normal' }],
    customer: { type: 'private', country: 'FR' }
  };
  const r = calculateOrderTotal(order);
  assert.equal(r.tax, 0);
  assert.equal(r.total, 300);
});

test('schwere Kategorie kostet 20 Versandzuschlag, auch ueber 100', () => {
  const order = {
    items: [{ name: 'Waschmaschine', price: 800, qty: 1, category: 'heavy' }],
    customer: { type: 'private', country: 'CH' }
  };
  const r = calculateOrderTotal(order);
  // sub=800, discount=40 (>500 private 5%), afterDiscount=760,
  // tax=760*0.081=61.56, shipping=0 (>=100) +20 heavy = 20, total=760+61.56+20=841.56
  assert.equal(r.shipping, 20);
  assert.equal(r.total, 841.56);
});

test('Versandzuschlag fuer schwer wird nur einmal addiert', () => {
  const order = {
    items: [
      { name: 'Waschmaschine', price: 50, qty: 1, category: 'heavy' },
      { name: 'Trockner', price: 40, qty: 1, category: 'heavy' }
    ],
    customer: { type: 'private', country: 'CH' }
  };
  const r = calculateOrderTotal(order);
  // sub=90, kein Rabatt, afterDiscount=90, shipping=9.9 (<100) +20 = 29.9
  assert.equal(r.shipping, 29.9);
});

test('leerer Warenkorb ergibt 0 ueberall (mit Versand-Macke)', () => {
  const order = { items: [], customer: { type: 'private', country: 'CH' } };
  const r = calculateOrderTotal(order);
  // sub=0, afterDiscount=0, tax=0, shipping=9.9 (0<100), total=9.9
  assert.equal(r.subtotal, 0);
  assert.equal(r.discount, 0);
  assert.equal(r.tax, 0);
  assert.equal(r.shipping, 9.9);
  assert.equal(r.total, 9.9);
});

test('komplett leere Order (kein items, kein customer) bricht nicht ab', () => {
  const r = calculateOrderTotal({});
  // sub=0, afterDiscount=0, country default CH, tax=0, shipping=9.9, total=9.9
  assert.equal(r.subtotal, 0);
  assert.equal(r.shipping, 9.9);
  assert.equal(r.total, 9.9);
});
