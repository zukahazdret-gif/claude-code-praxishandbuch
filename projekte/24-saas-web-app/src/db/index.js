// Datenbank-Anbindung (SQLite via better-sqlite3).
// Beim ersten Zugriff wird die Datei erzeugt und das Schema (Migration) eingespielt.

import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "../config.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

let db; // Singleton – eine offene Verbindung pro Prozess.

// Öffnet (und migriert bei Bedarf) die Datenbank.
// dbPath kann überschrieben werden, z. B. für Tests (":memory:" oder eigene Datei).
export function getDb(dbPath = config.dbPath) {
  if (db) return db;

  // Zielordner anlegen, falls die DB als Datei abgelegt wird.
  if (dbPath !== ":memory:") {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  db = new Database(dbPath);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  // Migration: Schema einspielen (alle Statements sind idempotent dank IF NOT EXISTS).
  const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
  db.exec(schema);

  return db;
}

// Schließt die Verbindung (nützlich in Tests, um Dateien sauber freizugeben).
export function closeDb() {
  if (db) {
    db.close();
    db = undefined;
  }
}
