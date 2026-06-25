// Passwort-Hashing mit Node-Bordmitteln (crypto.scrypt) – keine externe Abhängigkeit.
// WICHTIG: Passwörter werden NIE im Klartext gespeichert, sondern gehasht (Kapitel 24.7).

import crypto from "node:crypto";

// Erzeugt einen Hash der Form "salt:hash" (beides hex-codiert).
export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

// Prüft ein Passwort gegen einen gespeicherten Hash (zeitkonstanter Vergleich).
export function verifyPassword(password, stored) {
  const [salt, hash] = String(stored).split(":");
  if (!salt || !hash) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const hashBuf = Buffer.from(hash, "hex");
  if (hashBuf.length !== derived.length) return false;
  return crypto.timingSafeEqual(hashBuf, derived);
}
