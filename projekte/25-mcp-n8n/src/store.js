// Gemeinsame Datenzugriffs-Schicht.
// Liest die Beispieldaten (Kunden + Wissensbasis) aus data/customers.json.
// In einem echten Projekt steckt hier dein CRM bzw. deine Datenbank
// (siehe Kapitel 25.7) – die Tool-Schnittstelle bleibt identisch.

import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_FILE = join(__dirname, "..", "data", "customers.json");

let cache = null;

async function load() {
  if (cache) return cache;
  const raw = await readFile(DATA_FILE, "utf8");
  cache = JSON.parse(raw);
  return cache;
}

// Liefert die wichtigsten Kundendaten zu einer Absenderadresse.
// Bewusst KNAPP gehalten (Datenminimierung, siehe Kapitel 25.10).
export async function lookupCustomer(email) {
  const { customers } = await load();
  const needle = String(email || "").trim().toLowerCase();
  const found = customers.find((c) => c.email.toLowerCase() === needle);
  if (!found) {
    return { known: false, email: needle };
  }
  return {
    known: true,
    name: found.name,
    company: found.company,
    plan: found.plan,
    licenseValidUntil: found.licenseValidUntil,
    openTickets: found.openTickets,
    language: found.language,
  };
}

// Sucht die relevantesten Wissensbasis-Artikel zu einer Anfrage.
// Einfaches Tag-/Volltext-Scoring – kein externer Dienst noetig.
export async function searchKnowledgeBase(query, limit = 2) {
  const { knowledgeBase } = await load();
  const terms = String(query || "")
    .toLowerCase()
    .split(/[^a-zäöüß0-9]+/)
    .filter((t) => t.length > 2);

  const scored = knowledgeBase
    .map((article) => {
      const haystack = (article.title + " " + article.body + " " + article.tags.join(" ")).toLowerCase();
      let score = 0;
      for (const term of terms) {
        if (article.tags.includes(term)) score += 3;
        else if (haystack.includes(term)) score += 1;
      }
      return { article, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return scored.map((s) => ({
    id: s.article.id,
    title: s.article.title,
    body: s.article.body,
  }));
}
