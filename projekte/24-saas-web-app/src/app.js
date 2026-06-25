// Baut die Express-App zusammen (ohne sie zu starten) – so kann der Test sie laden.

import express from "express";
import cookieSession from "cookie-session";
import path from "node:path";
import { config } from "./config.js";
import { loadUser } from "./middleware.js";
import { authRouter } from "./routes/auth.js";
import { tasksRouter } from "./routes/tasks.js";
import { homePage, errorPage } from "./views/pages.js";

export function createApp() {
  const app = express();

  // Statische Dateien (CSS).
  app.use(express.static(path.join(config.projectRoot, "public")));

  // Formular-Bodies parsen.
  app.use(express.urlencoded({ extended: false }));

  // Sitzung über signiertes Cookie. In Produktion nur über HTTPS (secure).
  app.use(
    cookieSession({
      name: "taskflow_session",
      secret: config.sessionSecret,
      httpOnly: true,
      sameSite: "lax",
      secure: config.isProduction,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 Tage
    })
  );

  // Aktuellen Benutzer für alle Routen verfügbar machen.
  app.use(loadUser);

  // Seiten.
  app.get("/", (req, res) => res.send(homePage(req.user)));
  app.use("/", authRouter);
  app.use("/tasks", tasksRouter);

  // 404 – alles, was keine Route getroffen hat.
  app.use((req, res) => {
    res
      .status(404)
      .send(errorPage(req.user, { code: 404, message: "Seite nicht gefunden." }));
  });

  // Zentrale Fehlerbehandlung.
  app.use((err, req, res, next) => {
    console.error(err);
    res
      .status(500)
      .send(errorPage(req.user, { code: 500, message: "Interner Serverfehler." }));
  });

  return app;
}
