// HTTP-Kontext-Server fuer die LAUFZEIT (Kapitel 25.7, "Zur Laufzeit").
//
// Der MCP-Server (mcp-server.js) bedient Claude Code zur Bauzeit.
// n8n dagegen braucht zur Laufzeit eine gewoehnliche HTTP-Schnittstelle,
// um Kontext zu einer Anfrage nachzuladen. Beide nutzen dieselbe
// Datenzugriffs-Schicht (store.js) – eine Quelle der Wahrheit.
//
// Abhaengigkeitsarm: nur node:http, kein Framework.
// Start:  npm run context-api   (Default-Port 8787, via PORT ueberschreibbar)

import { createServer } from "node:http";
import { lookupCustomer, searchKnowledgeBase } from "./store.js";

const PORT = Number(process.env.PORT) || 8787;

function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(payload),
  });
  res.end(payload);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
      if (data.length > 1e6) reject(new Error("Body zu gross"));
    });
    req.on("end", () => {
      if (!data) return resolve({});
      try {
        resolve(JSON.parse(data));
      } catch {
        reject(new Error("Ungueltiges JSON im Request-Body"));
      }
    });
    req.on("error", reject);
  });
}

const server = createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url === "/health") {
      return sendJson(res, 200, { ok: true });
    }

    // POST /context  { email, subject, text }
    // Buendelt Kundendaten + passende Wissensbasis-Artikel –
    // genau der Kontext-Schritt der Pipeline.
    if (req.method === "POST" && req.url === "/context") {
      const { email, subject = "", text = "" } = await readBody(req);
      if (!email) return sendJson(res, 400, { error: "Feld 'email' fehlt" });

      const [customer, articles] = await Promise.all([
        lookupCustomer(email),
        searchKnowledgeBase(`${subject} ${text}`, 2),
      ]);

      return sendJson(res, 200, { customer, knowledgeBase: articles });
    }

    sendJson(res, 404, { error: "Nicht gefunden" });
  } catch (err) {
    sendJson(res, 500, { error: err.message });
  }
});

server.listen(PORT, () => {
  console.log(`Kontext-Server laeuft auf http://localhost:${PORT}`);
  console.log(`  GET  /health`);
  console.log(`  POST /context  { email, subject, text }`);
});
