import Link from "next/link";
import { asc, eq } from "drizzle-orm";

import { getDb } from "@/db";
import {
  juegos,
  juegosPlataformas,
  plataformas,
} from "@/db/catalogo";

import AnadirColeccion from "./anadir-coleccion";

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
        <nav aria-label="Navegación del catálogo">
          <ul className="flex flex-wrap gap-5">
            <li>
              <Link
                href="/"
                className="text-cyan-300 underline underline-offset-4"
              >
                Volver al inicio
              </Link>
            </li>

            <li>
              <Link
                href="/coleccion"
                className="text-cyan-300 underline underline-offset-4"
              >
                Mi colección
              </Link>
            </li>

            <li>
              <Link
                href="/login"
                className="text-cyan-300 underline underline-offset-4"
              >
                Iniciar sesión
              </Link>
            </li>
          </ul>
        </nav>

        <h1 className="mt-8 text-4xl font-bold">
          Catálogo de videojuegos
        </h1>

        <p className="mt-4 text-slate-300">
          Añade juegos a tu colección eligiendo su plataforma.
          Necesitas una sesión iniciada para guardarlos.
        </p>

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
                    <>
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

                      <AnadirColeccion
                        plataformas={plataformasDelJuego}
                      />
                    </>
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