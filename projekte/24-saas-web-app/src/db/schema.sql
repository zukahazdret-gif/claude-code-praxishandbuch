-- Datenmodell für TaskFlow (Kapitel 24.4)
-- Zwei Tabellen: Benutzer und Aufgaben. Jede Aufgabe gehört genau einem Benutzer.

-- Benutzerkonten. E-Mail ist eindeutig (verhindert doppelte Konten).
CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  display_name  TEXT NOT NULL,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Aufgaben. owner_id bindet jede Aufgabe an einen Benutzer (Datentrennung).
-- ON DELETE CASCADE: Wird ein Benutzer gelöscht, verschwinden seine Aufgaben mit.
CREATE TABLE IF NOT EXISTS tasks (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  owner_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  status      TEXT NOT NULL DEFAULT 'offen'
                CHECK (status IN ('offen', 'in_arbeit', 'erledigt')),
  due_date    TEXT,            -- Fälligkeit im Format YYYY-MM-DD (optional)
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Indizes für die häufigsten Abfragen (eigene Aufgaben, Filter nach Status).
CREATE INDEX IF NOT EXISTS idx_tasks_owner  ON tasks(owner_id);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
