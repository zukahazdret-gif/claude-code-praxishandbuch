// Konkrete Seiten-Templates (Liste, Detail, Formulare, Auth, Fehler).

import { layout, escapeHtml } from "./layout.js";

const STATUS_LABEL = {
  offen: "offen",
  in_arbeit: "in Arbeit",
  erledigt: "erledigt",
};

function statusLabel(status) {
  return STATUS_LABEL[status] || status;
}

// Startseite.
export function homePage(user) {
  const body = `
    <section class="hero">
      <h1>TaskFlow</h1>
      <p class="lead">Schlanke Aufgabenverwaltung – das CRUD-Skelett aus Kapitel 24.</p>
      ${
        user
          ? `<a class="btn" href="/tasks">Zu meinen Aufgaben</a>`
          : `<a class="btn" href="/register">Konto erstellen</a>
             <a class="btn ghost" href="/login">Anmelden</a>`
      }
    </section>`;
  return layout({ title: "Start", body, user });
}

// Aufgaben-Liste mit Such-/Filterleiste (Kapitel 24.5 & 24.8).
export function tasksPage(user, tasks, { q = "", status = "alle" } = {}) {
  const filterBar = `
    <form class="filterbar" method="get" action="/tasks">
      <input type="search" name="q" placeholder="Suche in Titel und Beschreibung"
             value="${escapeHtml(q)}" />
      <select name="status">
        ${["alle", "offen", "in_arbeit", "erledigt"]
          .map(
            (s) =>
              `<option value="${s}" ${s === status ? "selected" : ""}>${
                s === "alle" ? "alle" : statusLabel(s)
              }</option>`
          )
          .join("")}
      </select>
      <button type="submit">Filtern</button>
    </form>`;

  const rows = tasks
    .map(
      (t) => `
      <tr class="${t.status === "erledigt" ? "done" : ""}">
        <td><a href="/tasks/${t.id}">${escapeHtml(t.title)}</a></td>
        <td><span class="badge ${t.status}">${statusLabel(t.status)}</span></td>
        <td>${escapeHtml(t.due_date) || "<span class='muted'>—</span>"}</td>
      </tr>`
    )
    .join("");

  const table =
    tasks.length === 0
      ? `<p class="empty">Keine Aufgaben gefunden. ${
          q || status !== "alle"
            ? "Andere Suche/Filter probieren oder "
            : ""
        }<a href="/tasks/new">neue Aufgabe anlegen</a>.</p>`
      : `<table>
          <thead><tr><th>Titel</th><th>Status</th><th>Fälligkeit</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>`;

  const body = `
    <div class="page-head">
      <h1>Meine Aufgaben</h1>
      <a class="btn" href="/tasks/new">Neue Aufgabe</a>
    </div>
    ${filterBar}
    ${table}`;
  return layout({ title: "Aufgaben", body, user });
}

// Formular zum Anlegen/Bearbeiten. `task` ist undefined beim Anlegen.
export function taskFormPage(user, { task, error } = {}) {
  const isEdit = Boolean(task);
  const action = isEdit ? `/tasks/${task.id}` : "/tasks";
  const v = (field) => escapeHtml(task?.[field] ?? "");
  const statusOptions = ["offen", "in_arbeit", "erledigt"]
    .map(
      (s) =>
        `<option value="${s}" ${
          task?.status === s ? "selected" : ""
        }>${statusLabel(s)}</option>`
    )
    .join("");

  const body = `
    <h1>${isEdit ? "Aufgabe bearbeiten" : "Neue Aufgabe"}</h1>
    ${error ? `<p class="error">${escapeHtml(error)}</p>` : ""}
    <form class="card form" method="post" action="${action}">
      <label>Titel
        <input name="title" required maxlength="200" value="${v("title")}" />
      </label>
      <label>Beschreibung
        <textarea name="description" rows="4">${v("description")}</textarea>
      </label>
      <label>Status
        <select name="status">${statusOptions}</select>
      </label>
      <label>Fälligkeit
        <input type="date" name="due_date" value="${v("due_date")}" />
      </label>
      <div class="actions">
        <button class="btn" type="submit">Speichern</button>
        <a class="btn ghost" href="${isEdit ? `/tasks/${task.id}` : "/tasks"}">Abbrechen</a>
      </div>
    </form>`;
  return layout({ title: isEdit ? "Bearbeiten" : "Neue Aufgabe", body, user });
}

// Detailseite einer Aufgabe.
export function taskDetailPage(user, task) {
  const body = `
    <div class="page-head">
      <h1>${escapeHtml(task.title)}</h1>
      <span class="badge ${task.status}">${statusLabel(task.status)}</span>
    </div>
    <div class="card">
      <p>${escapeHtml(task.description) || "<span class='muted'>Keine Beschreibung.</span>"}</p>
      <dl>
        <dt>Fälligkeit</dt><dd>${escapeHtml(task.due_date) || "—"}</dd>
        <dt>Erstellt</dt><dd>${escapeHtml(task.created_at)}</dd>
        <dt>Geändert</dt><dd>${escapeHtml(task.updated_at)}</dd>
      </dl>
    </div>
    <div class="actions">
      <a class="btn" href="/tasks/${task.id}/edit">Bearbeiten</a>
      <form method="post" action="/tasks/${task.id}/delete" class="inline"
            onsubmit="return confirm('Aufgabe wirklich löschen?')">
        <button class="btn danger" type="submit">Löschen</button>
      </form>
      <a class="btn ghost" href="/tasks">Zurück zur Liste</a>
    </div>`;
  return layout({ title: task.title, body, user });
}

// Auth-Formulare.
export function loginPage({ error } = {}) {
  const body = `
    <h1>Anmelden</h1>
    ${error ? `<p class="error">${escapeHtml(error)}</p>` : ""}
    <form class="card form" method="post" action="/login">
      <label>E-Mail<input type="email" name="email" required /></label>
      <label>Passwort<input type="password" name="password" required /></label>
      <button class="btn" type="submit">Anmelden</button>
    </form>
    <p>Noch kein Konto? <a href="/register">Registrieren</a></p>`;
  return layout({ title: "Anmelden", body });
}

export function registerPage({ error } = {}) {
  const body = `
    <h1>Registrieren</h1>
    ${error ? `<p class="error">${escapeHtml(error)}</p>` : ""}
    <form class="card form" method="post" action="/register">
      <label>Anzeigename<input name="display_name" required /></label>
      <label>E-Mail<input type="email" name="email" required /></label>
      <label>Passwort (mind. 8 Zeichen)
        <input type="password" name="password" required minlength="8" />
      </label>
      <button class="btn" type="submit">Konto erstellen</button>
    </form>
    <p>Schon registriert? <a href="/login">Anmelden</a></p>`;
  return layout({ title: "Registrieren", body });
}

// Generische Fehlerseite (z. B. 404).
export function errorPage(user, { code, message }) {
  const body = `
    <section class="hero">
      <h1>${code}</h1>
      <p class="lead">${escapeHtml(message)}</p>
      <a class="btn" href="/">Zur Startseite</a>
    </section>`;
  return layout({ title: String(code), body, user });
}
