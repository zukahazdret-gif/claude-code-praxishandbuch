// Seed-Skript: legt einen Demo-Benutzer mit ein paar Beispielaufgaben an (Kapitel 24.5).
// Aufruf: npm run seed
// Demo-Login:  demo@taskflow.test  /  passwort123

import { getDb } from "./index.js";
import { getUserByEmail, createUser, createTask } from "../repositories.js";

getDb();

const EMAIL = "demo@taskflow.test";
let user = getUserByEmail(EMAIL);

if (!user) {
  user = createUser({
    email: EMAIL,
    password: "passwort123",
    displayName: "Demo-Nutzer",
  });
  console.log(`Demo-Benutzer angelegt: ${EMAIL} / passwort123`);
} else {
  console.log(`Demo-Benutzer existiert bereits: ${EMAIL}`);
}

const examples = [
  { title: "Angebot für Kundin Meier schreiben", status: "offen", dueDate: "2026-07-01",
    description: "Pauschalangebot für die neue Website." },
  { title: "Rechnung 2026-014 versenden", status: "in_arbeit", dueDate: "2026-06-28",
    description: "PDF erstellen und per E-Mail schicken." },
  { title: "Steuerunterlagen sortieren", status: "offen", dueDate: "2026-07-15",
    description: "Belege Q2 ablegen." },
  { title: "Backup eingerichtet", status: "erledigt", dueDate: "2026-06-20",
    description: "Automatisches tägliches Backup läuft." },
];

for (const t of examples) {
  createTask(user.id, t);
}
console.log(`${examples.length} Beispielaufgaben angelegt.`);
