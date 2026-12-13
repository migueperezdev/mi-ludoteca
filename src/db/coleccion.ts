import { sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

import { user } from "./auth-schema";
import { juegosPlataformas } from "./catalogo";

export const entradasColeccion = sqliteTable(
  "entradas_coleccion",
  {
    id: text("id").primaryKey(),

    userId: text("user_id")
      .notNull()
      .references(() => user.id, {
        onDelete: "cascade",
      }),

    juegoPlataformaId: text("juego_plataforma_id")
      .notNull()
      .references(() => juegosPlataformas.id, {
        onDelete: "restrict",
      }),

    estado: text("estado", {
      enum: ["pendiente", "jugando", "terminado", "abandonado"],
    })
      .notNull()
      .default("pendiente"),

    createdAt: integer("created_at", {
      mode: "timestamp_ms",
    })
      .notNull()
      .$defaultFn(() => new Date()),

    updatedAt: integer("updated_at", {
      mode: "timestamp_ms",
    })
      .notNull()
      .$defaultFn(() => new Date())
      .$onUpdate(() => new Date()),
  },
  (table) => [
    uniqueIndex("coleccion_usuario_juego_plataforma_unique").on(
      table.userId,
      table.juegoPlataformaId,
    ),

    index("coleccion_juego_plataforma_idx").on(
      table.juegoPlataformaId,
    ),

    check(
      "coleccion_estado_check",
      sql`${table.estado} IN ('pendiente', 'jugando', 'terminado', 'abandonado')`,
    ),
  ],
);