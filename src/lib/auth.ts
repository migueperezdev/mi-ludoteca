import "server-only";

import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";

import { getDb } from "@/db";
import * as authSchema from "@/db/auth-schema";

export async function getAuth() {
  const secret = process.env.BETTER_AUTH_SECRET;
  const baseURL = process.env.BETTER_AUTH_URL;

  if (!secret || secret.length < 32) {
    throw new Error(
      "BETTER_AUTH_SECRET debe contener al menos 32 caracteres.",
    );
  }

  if (!baseURL) {
    throw new Error("Falta configurar BETTER_AUTH_URL.");
  }

  const db = await getDb();

  return betterAuth({
    secret,
    baseURL,

    database: drizzleAdapter(db, {
      provider: "sqlite",
      schema: authSchema,
      transaction: false,
    }),

    emailAndPassword: {
      enabled: true,
    },
  });
}