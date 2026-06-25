// Express-Middleware: aktuellen Benutzer laden und Seiten schützen.

import { getUserById } from "./repositories.js";

// Lädt den Benutzer aus der Sitzung und legt ihn auf req.user / res.locals.user ab.
// Läuft für ALLE Anfragen, damit auch die Navigation den Login-Status kennt.
export function loadUser(req, res, next) {
  req.user = null;
  if (req.session && req.session.userId) {
    const user = getUserById(req.session.userId);
    if (user) req.user = user;
    else req.session = null; // verwaiste Sitzung aufräumen
  }
  next();
}

// Schützt Routen: ohne Anmeldung Weiterleitung zur Login-Seite (Kapitel 24.7).
export function requireAuth(req, res, next) {
  if (!req.user) return res.redirect("/login");
  next();
}
