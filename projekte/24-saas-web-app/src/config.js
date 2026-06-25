// Zentrale Konfiguration – liest Werte aus Umgebungsvariablen mit sinnvollen Defaults.
// Bewusst ohne externe Abhängigkeit (kein dotenv): Wer eine .env nutzen will,
// startet z. B. mit `node --env-file=.env src/server.js` (Node 20+).

import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

export const config = {
  port: Number(process.env.PORT) || 3000,
  // Im Test wird die DB-Datei überschrieben (siehe test/*).
  dbPath: process.env.DB_PATH
    ? path.resolve(projectRoot, process.env.DB_PATH)
    : path.join(projectRoot, "data", "taskflow.sqlite"),
  sessionSecret: process.env.SESSION_SECRET || "dev-secret-bitte-aendern",
  isProduction: process.env.NODE_ENV === "production",
  projectRoot,
};
