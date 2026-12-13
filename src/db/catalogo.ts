import {
  index,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

export const juegos = sqliteTable("juegos", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  titulo: text("titulo").notNull(),
});

export const plataformas = sqliteTable("plataformas", {
  id: text("id").primaryKey(),
  codigo: text("codigo").notNull().unique(),
  nombre: text("nombre").notNull(),
});

export const juegosPlataformas = sqliteTable(
  "juegos_plataformas",
  {
    id: text("id").primaryKey(),

    juegoId: text("juego_id")
      .notNull()
      .references(() => juegos.id, {
        onDelete: "restrict",
      }),

    plataformaId: text("plataforma_id")
      .notNull()
      .references(() => plataformas.id, {
        onDelete: "restrict",
      }),
  },
  (table) => [
    uniqueIndex("juegos_plataformas_juego_plataforma_unique").on(
      table.juegoId,
      table.plataformaId,
    ),

    index("juegos_plataformas_plataforma_idx").on(table.plataformaId),
  ],
);