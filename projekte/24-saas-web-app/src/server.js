// Einstiegspunkt: Datenbank vorbereiten und HTTP-Server starten.

import { createApp } from "./app.js";
import { getDb } from "./db/index.js";
import { config } from "./config.js";

// DB initialisieren (legt Datei + Schema beim ersten Start an).
getDb();

const app = createApp();
app.listen(config.port, () => {
  console.log(`TaskFlow läuft auf http://localhost:${config.port}`);
});
