import { authRouter } from "./auth-router.js";
import { notesRouter } from "./notes-router.js";
import { projectsRouter } from "./projects-router.js";
import { contactsRouter } from "./contacts-router.js";
import { createRouter, publicQuery } from "./middleware.js";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  notes: notesRouter,
  projects: projectsRouter,
  contacts: contactsRouter,
});

export type AppRouter = typeof appRouter;
