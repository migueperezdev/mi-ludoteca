import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { asc, eq } from "drizzle-orm";

import { getAuth } from "@/lib/auth";
import { getDb } from "@/db";
import { entradasColeccion } from "@/db/coleccion";
import {
  juegos,
  juegosPlataformas,
  plataformas,
} from "@/db/catalogo";

import FormularioEstado from "./formulario-estado";
import EliminarEntrada from "./eliminar-entrada";

export const dynamic = "force-dynamic";

const nombresEstados = {
  pendiente: "Pendiente",
  jugando: "Jugando",
  terminado: "Terminado",
  abandonado: "Abandonado",
};

export default async function ColeccionPage() {
  const auth = await getAuth();

  const sesion = await auth.api.getSession({
    headers: await headers(),
  });

  if (!sesion) {
    redirect("/login");
  }

  const db = await getDb();

  const entradas = await db
    .select({
      id: entradasColeccion.id,
      titulo: juegos.titulo,
      plataforma: plataformas.nombre,
      estado: entradasColeccion.estado,
    })
    .from(entradasColeccion)
    .innerJoin(
      juegosPlataformas,
      eq(entradasColeccion.juegoPlataformaId, juegosPlataformas.id),
    )
    .innerJoin(
      juegos,
      eq(juegosPlataformas.juegoId, juegos.id),
    )
    .innerJoin(
      plataformas,
      eq(juegosPlataformas.plataformaId, plataformas.id),
    )
    .where(eq(entradasColeccion.userId, sesion.user.id))
    .orderBy(asc(juegos.titulo), asc(plataformas.nombre));

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Navegación de la colección">
          <ul className="flex flex-wrap gap-5">
            <li>
              <Link
                href="/perfil"
                className="text-cyan-300 underline underline-offset-4"
              >
                Volver a mi perfil
              </Link>
            </li>

            <li>
              <Link
                href="/catalogo"
                className="text-cyan-300 underline underline-offset-4"
              >
                Ver el catálogo
              </Link>
            </li>
          </ul>
        </nav>

        <h1 className="mt-8 text-3xl font-bold">Mi colección</h1>

        <p className="mt-4 text-slate-300">
          Tus videojuegos, sus plataformas y el estado de tus partidas.
        </p>

        {entradas.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-6">
            <p className="text-slate-300">
              Todavía no tienes juegos en tu colección.
            </p>

            <Link
              href="/catalogo"
              className="mt-4 inline-block text-cyan-300 underline underline-offset-4"
            >
              Ver el catálogo
            </Link>
          </div>
        ) : (
          <ul className="mt-8 space-y-4">
            {entradas.map((entrada) => (
              <li
                key={entrada.id}
                className="rounded-xl border border-slate-700 bg-slate-900 p-5"
              >
                <h2 className="text-xl font-semibold">
                  {entrada.titulo}
                </h2>

                <p className="mt-3 text-cyan-200">
                  {entrada.plataforma}
                </p>

                <p className="mt-2 text-slate-300">
                  Estado: {nombresEstados[entrada.estado]}
                </p>

                <FormularioEstado
                  entradaId={entrada.id}
                  estadoActual={entrada.estado}
                />

                <EliminarEntrada
                  entradaId={entrada.id}
                  titulo={entrada.titulo}
                  plataforma={entrada.plataforma}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}