// Minimaler View-Layer: server-gerendertes HTML als Template-Funktionen.
// Bewusst ohne Template-Engine, um die Abhängigkeiten klein zu halten.

// Escaped Benutzereingaben, um XSS zu verhindern.
export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Gemeinsames Seitengerüst. `user` steuert die Navigation.
export function layout({ title, body, user }) {
  const nav = user
    ? `<span class="muted">Angemeldet als ${escapeHtml(user.display_name)}</span>
       <a href="/tasks">Aufgaben</a>
       <form method="post" action="/logout" class="inline">
         <button class="link" type="submit">Abmelden</button>
       </form>`
    : `<a href="/login">Anmelden</a> <a href="/register">Registrieren</a>`;

  return `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)} · TaskFlow</title>
  <link rel="stylesheet" href="/style.css" />
</head>
<body>
  <header>
    <a class="brand" href="/">TaskFlow</a>
    <nav>${nav}</nav>
  </header>
  <main>${body}</main>
</body>
</html>`;
}
