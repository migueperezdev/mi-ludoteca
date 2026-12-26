import Link from "next/link";
import { asc } from "drizzle-orm";

import { getDb } from "@/db";
import { juegos } from "@/db/catalogo";

export const dynamic = "force-dynamic";

export default async function CatalogoPage() {
  const db = await getDb();

  const catalogo = await db
    .select({
      id: juegos.id,
      titulo: juegos.titulo,
    })
    .from(juegos)
    .orderBy(asc(juegos.titulo));

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-cyan-300 underline underline-offset-4"
        >
          Volver al inicio
        </Link>

        <h1 className="mt-8 text-4xl font-bold">
          Catálogo de videojuegos
        </h1>

        {catalogo.length === 0 ? (
          <p className="mt-6 text-slate-300">
            Todavía no hay juegos disponibles en el catálogo.
          </p>
        ) : (
          <ul className="mt-8 space-y-4">
            {catalogo.map((juego) => (
              <li
                key={juego.id}
                className="rounded-xl border border-slate-700 bg-slate-900 p-5"
              >
                <h2 className="text-xl font-semibold">
                  {juego.titulo}
                </h2>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}