// Routen für die Aufgabenverwaltung (CRUD) – alle geschützt (nur angemeldet).
// Kapitel 24.5, 24.6, 24.7, 24.8.

import { Router } from "express";
import {
  listTasks,
  createTask,
  getTaskForOwner,
  updateTask,
  deleteTask,
  isValidStatus,
} from "../repositories.js";
import { tasksPage, taskFormPage, taskDetailPage } from "../views/pages.js";
import { requireAuth } from "../middleware.js";

export const tasksRouter = Router();

// Ab hier ist alles geschützt: nicht angemeldete Aufrufe landen bei /login.
tasksRouter.use(requireAuth);

// Liste mit kombinierbarer Suche + Status-Filter (serverseitig gefiltert).
tasksRouter.get("/", (req, res) => {
  const q = req.query.q || "";
  const status = req.query.status || "alle";
  const tasks = listTasks(req.user.id, { q, status });
  res.send(tasksPage(req.user, tasks, { q, status }));
});

// Formular für eine neue Aufgabe.
tasksRouter.get("/new", (req, res) => {
  res.send(taskFormPage(req.user));
});

// Neue Aufgabe anlegen.
tasksRouter.post("/", (req, res) => {
  const { title, description, status, due_date: dueDate } = req.body;
  if (!title || !title.trim()) {
    return res
      .status(400)
      .send(taskFormPage(req.user, { task: req.body, error: "Titel ist erforderlich." }));
  }
  const safeStatus = isValidStatus(status) ? status : "offen";
  createTask(req.user.id, { title, description, status: safeStatus, dueDate });
  res.redirect("/tasks");
});

// Detailseite. Fremde/unbekannte id -> 404 (Datentrennung über getTaskForOwner).
tasksRouter.get("/:id", (req, res, next) => {
  const task = getTaskForOwner(req.user.id, req.params.id);
  if (!task) return next(); // fällt in den 404-Handler der App
  res.send(taskDetailPage(req.user, task));
});

// Bearbeiten-Formular.
tasksRouter.get("/:id/edit", (req, res, next) => {
  const task = getTaskForOwner(req.user.id, req.params.id);
  if (!task) return next();
  res.send(taskFormPage(req.user, { task }));
});

// Aufgabe aktualisieren.
tasksRouter.post("/:id", (req, res, next) => {
  const existing = getTaskForOwner(req.user.id, req.params.id);
  if (!existing) return next();

  const { title, description, status, due_date: dueDate } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).send(
      taskFormPage(req.user, {
        task: { ...existing, ...req.body, id: existing.id },
        error: "Titel ist erforderlich.",
      })
    );
  }
  const safeStatus = isValidStatus(status) ? status : existing.status;
  updateTask(req.user.id, req.params.id, {
    title,
    description: description ?? "",
    status: safeStatus,
    dueDate,
  });
  res.redirect(`/tasks/${req.params.id}`);
});

// Aufgabe löschen.
tasksRouter.post("/:id/delete", (req, res, next) => {
  const ok = deleteTask(req.user.id, req.params.id);
  if (!ok) return next();
  res.redirect("/tasks");
});
