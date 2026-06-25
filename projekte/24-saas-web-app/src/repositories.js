// Datenzugriff (Repositories) für Benutzer und Aufgaben.
// Alle Abfragen sind PARAMETRISIERT (?-Platzhalter) – schützt vor SQL-Injection (Kapitel 24.6).

import { getDb } from "./db/index.js";
import { hashPassword, verifyPassword } from "./auth.js";

// --- Benutzer -------------------------------------------------------------

export function createUser({ email, password, displayName }) {
  const db = getDb();
  const passwordHash = hashPassword(password);
  const info = db
    .prepare(
      "INSERT INTO users (email, password_hash, display_name) VALUES (?, ?, ?)"
    )
    .run(email.toLowerCase().trim(), passwordHash, displayName.trim());
  return getUserById(info.lastInsertRowid);
}

export function getUserById(id) {
  return getDb().prepare("SELECT * FROM users WHERE id = ?").get(id);
}

export function getUserByEmail(email) {
  return getDb()
    .prepare("SELECT * FROM users WHERE email = ?")
    .get(email.toLowerCase().trim());
}

// Prüft Anmeldedaten und liefert den Benutzer zurück – oder null bei Fehlschlag.
export function authenticate(email, password) {
  const user = getUserByEmail(email);
  if (!user) return null;
  if (!verifyPassword(password, user.password_hash)) return null;
  return user;
}

// --- Aufgaben -------------------------------------------------------------

const VALID_STATUS = ["offen", "in_arbeit", "erledigt"];

export function isValidStatus(status) {
  return VALID_STATUS.includes(status);
}

export function createTask(ownerId, { title, description = "", status = "offen", dueDate = null }) {
  const db = getDb();
  const info = db
    .prepare(
      `INSERT INTO tasks (owner_id, title, description, status, due_date)
       VALUES (?, ?, ?, ?, ?)`
    )
    .run(ownerId, title.trim(), description, status, dueDate || null);
  return getTaskForOwner(ownerId, info.lastInsertRowid);
}

// Liefert eine Aufgabe NUR, wenn sie dem angegebenen Benutzer gehört (Datentrennung!).
// Ein fremder Zugriff liefert undefined – die Route macht daraus eine 404.
export function getTaskForOwner(ownerId, taskId) {
  return getDb()
    .prepare("SELECT * FROM tasks WHERE id = ? AND owner_id = ?")
    .get(taskId, ownerId);
}

// Listet die Aufgaben eines Benutzers, optional gefiltert nach Suchtext und Status.
// Sortierung: erledigte ans Ende, sonst nach Fälligkeit aufsteigend (Kapitel 24.5/24.8).
export function listTasks(ownerId, { q = "", status = "alle" } = {}) {
  const clauses = ["owner_id = ?"];
  const params = [ownerId];

  if (q && q.trim()) {
    clauses.push("(title LIKE ? OR description LIKE ?)");
    const like = `%${q.trim()}%`;
    params.push(like, like);
  }
  if (status && status !== "alle") {
    clauses.push("status = ?");
    params.push(status);
  }

  const sql = `
    SELECT * FROM tasks
    WHERE ${clauses.join(" AND ")}
    ORDER BY
      CASE WHEN status = 'erledigt' THEN 1 ELSE 0 END,
      due_date IS NULL,            -- Aufgaben ohne Datum ans Ende der Gruppe
      due_date ASC,
      created_at ASC`;
  return getDb().prepare(sql).all(...params);
}

// Aktualisiert eine Aufgabe – wirkt nur auf eigene Aufgaben. Liefert das aktualisierte
// Objekt oder undefined, wenn nichts getroffen wurde (fremde/nicht vorhandene id).
export function updateTask(ownerId, taskId, { title, description, status, dueDate }) {
  const db = getDb();
  const info = db
    .prepare(
      `UPDATE tasks
       SET title = ?, description = ?, status = ?, due_date = ?,
           updated_at = datetime('now')
       WHERE id = ? AND owner_id = ?`
    )
    .run(title.trim(), description, status, dueDate || null, taskId, ownerId);
  if (info.changes === 0) return undefined;
  return getTaskForOwner(ownerId, taskId);
}

// Löscht eine Aufgabe – nur eigene. Liefert true bei Erfolg.
export function deleteTask(ownerId, taskId) {
  const info = getDb()
    .prepare("DELETE FROM tasks WHERE id = ? AND owner_id = ?")
    .run(taskId, ownerId);
  return info.changes > 0;
}
