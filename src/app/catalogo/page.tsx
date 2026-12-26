import Link from "next/link";
import { asc, eq } from "drizzle-orm";

import { getDb } from "@/db";
import {
  juegos,
  juegosPlataformas,
  plataformas,
} from "@/db/catalogo";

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

  const plataformasDisponibles = await db
    .select({
      id: juegosPlataformas.id,
      juegoId: juegosPlataformas.juegoId,
      nombre: plataformas.nombre,
    })
    .from(juegosPlataformas)
    .innerJoin(
      plataformas,
      eq(juegosPlataformas.plataformaId, plataformas.id),
    )
    .orderBy(asc(plataformas.nombre));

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
            {catalogo.map((juego) => {
              const plataformasDelJuego =
                plataformasDisponibles.filter(
                  (plataforma) => plataforma.juegoId === juego.id,
                );

              return (
                <li
                  key={juego.id}
                  className="rounded-xl border border-slate-700 bg-slate-900 p-5"
                >
                  <h2 className="text-xl font-semibold">
                    {juego.titulo}
                  </h2>

                  {plataformasDelJuego.length === 0 ? (
                    <p className="mt-3 text-slate-400">
                      Sin plataformas disponibles.
                    </p>
                  ) : (
                    <ul
                      aria-label="Plataformas disponibles"
                      className="mt-3 flex flex-wrap gap-2"
                    >
                      {plataformasDelJuego.map((plataforma) => (
                        <li
                          key={plataforma.id}
                          className="rounded-full bg-slate-800 px-3 py-1 text-sm text-cyan-200"
                        >
                          {plataforma.nombre}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}