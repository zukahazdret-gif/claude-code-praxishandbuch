#!/usr/bin/env node
// MCP-Server fuer die Anfragen-Triage (Kapitel 25.7).
//
// Stellt Claude Code ZUR BAUZEIT zwei Tools bereit, mit denen das Modell
// die echte Struktur deiner Daten kennt und passenden Code schreibt:
//   - lookup_customer:       Kundendaten zu einer Absenderadresse
//   - search_knowledge_base: passende Wissensbasis-Artikel zu einer Anfrage
//
// Transport: stdio (Standard fuer lokale MCP-Server in Claude Code).
// Start ueber:  npm start   bzw.   claude mcp add ... (siehe README).

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

import { lookupCustomer, searchKnowledgeBase } from "./store.js";

const server = new Server(
  { name: "anfrage-triage-mcp", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

// Tool-Katalog: was der Server kann.
const TOOLS = [
  {
    name: "lookup_customer",
    description:
      "Liefert die wichtigsten Kundendaten (Name, Firma, Plan, Lizenz-Ablauf, offene Tickets, Sprache) zu einer E-Mail-Adresse. Bewusst knapp im Sinne der Datenminimierung.",
    inputSchema: {
      type: "object",
      properties: {
        email: { type: "string", description: "E-Mail-Adresse des Absenders" },
      },
      required: ["email"],
    },
  },
  {
    name: "search_knowledge_base",
    description:
      "Sucht die relevantesten Wissensbasis-Artikel zu einer Anfrage und gibt sie (Titel + Text) zurueck.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Suchtext, z. B. Betreff + Anfragetext" },
        limit: { type: "number", description: "Maximale Trefferzahl (Standard 2)" },
      },
      required: ["query"],
    },
  },
];

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === "lookup_customer") {
      const result = await lookupCustomer(args?.email);
      return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
    }

    if (name === "search_knowledge_base") {
      const result = await searchKnowledgeBase(args?.query, args?.limit ?? 2);
      return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
    }

    // Unbekanntes Tool -> sauberer Fehler statt stiller Luecke.
    return {
      isError: true,
      content: [{ type: "text", text: `Unbekanntes Tool: ${name}` }],
    };
  } catch (err) {
    return {
      isError: true,
      content: [{ type: "text", text: `Fehler bei ${name}: ${err.message}` }],
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  // Logs auf stderr – stdout ist dem MCP-Protokoll vorbehalten.
  console.error("anfrage-triage-mcp laeuft (stdio).");
}

main().catch((err) => {
  console.error("Fataler Fehler beim Start:", err);
  process.exit(1);
});
