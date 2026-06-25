// Schneller Selbsttest der Datenzugriffs-Schicht (ohne Netzwerk/Prozesse).
// Start:  npm run smoke

import assert from "node:assert/strict";
import { lookupCustomer, searchKnowledgeBase } from "./store.js";

let failed = 0;
async function check(name, fn) {
  try {
    await fn();
    console.log(`  ok  – ${name}`);
  } catch (err) {
    failed++;
    console.error(`  FEHLER – ${name}: ${err.message}`);
  }
}

console.log("Smoke-Test anfrage-triage-mcp");

await check("bekannter Kunde wird gefunden", async () => {
  const c = await lookupCustomer("anna.keller@example.ch");
  assert.equal(c.known, true);
  assert.equal(c.company, "Keller Treuhand AG");
});

await check("unbekannter Absender liefert known:false", async () => {
  const c = await lookupCustomer("niemand@example.org");
  assert.equal(c.known, false);
});

await check("Wissensbasis findet Lizenz-Artikel", async () => {
  const hits = await searchKnowledgeBase("Wie kann ich meine Lizenz verlaengern?");
  assert.ok(hits.length >= 1);
  assert.equal(hits[0].id, "kb-001");
});

await check("Leere Suche liefert keine Treffer", async () => {
  const hits = await searchKnowledgeBase("");
  assert.equal(hits.length, 0);
});

if (failed > 0) {
  console.error(`\n${failed} Test(s) fehlgeschlagen.`);
  process.exit(1);
}
console.log("\nAlle Smoke-Tests bestanden.");
