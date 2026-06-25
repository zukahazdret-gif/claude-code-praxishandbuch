// Tests für die Kernlogik (Kapitel 24.9).
// Laufen gegen eine SEPARATE In-Memory-Datenbank – die echte Datei wird nie angefasst.
// Aufruf: npm test

import { test, before, after, describe } from "node:test";
import assert from "node:assert/strict";

import { getDb, closeDb } from "../src/db/index.js";
import {
  createUser,
  createTask,
  getTaskForOwner,
  updateTask,
  listTasks,
} from "../src/repositories.js";

let userA;
let userB;

before(() => {
  // Wichtig: VOR dem ersten DB-Zugriff eine eigene In-Memory-DB öffnen.
  getDb(":memory:");
  userA = createUser({ email: "a@test.de", password: "geheim123", displayName: "Anna" });
  userB = createUser({ email: "b@test.de", password: "geheim123", displayName: "Bert" });
});

after(() => {
  closeDb();
});

describe("Aufgaben anlegen und laden", () => {
  test("legt eine Aufgabe an und liest sie zurück", () => {
    const task = createTask(userA.id, { title: "Erste Aufgabe", description: "Test" });
    assert.ok(task.id);
    const loaded = getTaskForOwner(userA.id, task.id);
    assert.equal(loaded.title, "Erste Aufgabe");
    assert.equal(loaded.status, "offen"); // Default
  });
});

describe("Statuswechsel", () => {
  test("ändert den Status von offen auf erledigt", () => {
    const task = createTask(userA.id, { title: "Statuswechsel" });
    const updated = updateTask(userA.id, task.id, {
      title: task.title,
      description: "",
      status: "erledigt",
      dueDate: null,
    });
    assert.equal(updated.status, "erledigt");
    assert.equal(getTaskForOwner(userA.id, task.id).status, "erledigt");
  });
});

describe("Besitzer-Trennung (Kapitel 24.7)", () => {
  test("Benutzer B sieht die Aufgabe von Benutzer A nicht per id", () => {
    const taskA = createTask(userA.id, { title: "Privat von A" });
    assert.equal(getTaskForOwner(userB.id, taskA.id), undefined);
  });

  test("Benutzer B kann die Aufgabe von Benutzer A nicht bearbeiten", () => {
    const taskA = createTask(userA.id, { title: "Nicht anfassen" });
    const result = updateTask(userB.id, taskA.id, {
      title: "Gekapert",
      description: "",
      status: "erledigt",
      dueDate: null,
    });
    assert.equal(result, undefined); // kein Treffer -> keine Änderung
    assert.equal(getTaskForOwner(userA.id, taskA.id).title, "Nicht anfassen");
  });

  test("die Liste zeigt nur eigene Aufgaben", () => {
    const all = listTasks(userB.id);
    assert.ok(all.every((t) => t.owner_id === userB.id));
  });
});

describe("Kombinierter Filter aus Suche + Status (Kapitel 24.8)", () => {
  test("Suchtext und Status werden zusammen angewendet", () => {
    const owner = createUser({ email: "c@test.de", password: "geheim123", displayName: "Cara" });
    createTask(owner.id, { title: "Angebot schreiben", status: "offen" });
    createTask(owner.id, { title: "Angebot versenden", status: "erledigt" });
    createTask(owner.id, { title: "Rechnung buchen", status: "offen" });

    const result = listTasks(owner.id, { q: "Angebot", status: "offen" });
    assert.equal(result.length, 1);
    assert.equal(result[0].title, "Angebot schreiben");
  });

  test("leeres Ergebnis wird sauber als leere Liste geliefert", () => {
    const owner = createUser({ email: "d@test.de", password: "geheim123", displayName: "Dora" });
    const result = listTasks(owner.id, { q: "existiert-nicht", status: "alle" });
    assert.deepEqual(result, []);
  });
});
