// Routen für Registrierung, Anmeldung und Abmeldung (Kapitel 24.7).

import { Router } from "express";
import { createUser, getUserByEmail, authenticate } from "../repositories.js";
import { loginPage, registerPage } from "../views/pages.js";

export const authRouter = Router();

// --- Registrierung --------------------------------------------------------

authRouter.get("/register", (req, res) => {
  res.send(registerPage());
});

authRouter.post("/register", (req, res) => {
  const { email, password, display_name: displayName } = req.body;

  if (!email || !password || !displayName) {
    return res.status(400).send(registerPage({ error: "Bitte alle Felder ausfüllen." }));
  }
  if (password.length < 8) {
    return res
      .status(400)
      .send(registerPage({ error: "Das Passwort muss mindestens 8 Zeichen haben." }));
  }
  if (getUserByEmail(email)) {
    return res
      .status(409)
      .send(registerPage({ error: "Für diese E-Mail existiert bereits ein Konto." }));
  }

  const user = createUser({ email, password, displayName });
  req.session.userId = user.id; // Direkt anmelden nach Registrierung.
  res.redirect("/tasks");
});

// --- Anmeldung ------------------------------------------------------------

authRouter.get("/login", (req, res) => {
  res.send(loginPage());
});

authRouter.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = authenticate(email || "", password || "");
  if (!user) {
    return res
      .status(401)
      .send(loginPage({ error: "E-Mail oder Passwort ist falsch." }));
  }
  req.session.userId = user.id;
  res.redirect("/tasks");
});

// --- Abmeldung ------------------------------------------------------------

authRouter.post("/logout", (req, res) => {
  req.session = null;
  res.redirect("/login");
});
