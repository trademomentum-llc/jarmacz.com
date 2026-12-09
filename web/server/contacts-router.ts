import { randomUUID } from "node:crypto";
import { put } from "@vercel/blob";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { createRouter, publicQuery } from "./middleware.js";
import { env } from "./lib/env.js";

export const contactsRouter = createRouter({
  submit: publicQuery
    .input(z.object({
      name: z.string().trim().min(1, "Name is required").max(255),
      email: z.string().trim().email("Valid email is required").max(320),
      message: z.string().trim().min(1, "Message is required").max(10000),
    }))
    .mutation(async ({ input }) => {
      const token = env.blobReadWriteToken;
      const id = randomUUID();
      const createdAt = new Date().toISOString();
      const environment = process.env.VERCEL_ENV === "production"
        ? "production"
        : process.env.VERCEL_ENV === "preview" ? "preview" : "development";
      const pathname = `contacts/${environment}/${createdAt.slice(0, 10)}/${id}.json`;

      try {
        await put(pathname, JSON.stringify({ id, ...input, createdAt }), {
          access: "private",
          token,
          contentType: "application/json",
          addRandomSuffix: false,
          allowOverwrite: false,
        });
      } catch (error) {
        // Do not log the message, email address, token, or storage response.
        console.error("[contact] Storage write failed", error instanceof Error ? error.name : "UnknownError");
        throw new TRPCError({
          code: "SERVICE_UNAVAILABLE",
          message: "Your message could not be saved. Please try again or use the email link.",
        });
      }

      // Return only a receipt; submissions are read through the Vercel dashboard.
      return { id };
    }),
});
