import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { and, asc, desc, eq } from "drizzle-orm";

import { getAuth } from "@/lib/auth";
import { getDb } from "@/db";
import { entradasColeccion } from "@/db/coleccion";
import {
  juegos,
  juegosPlataformas,
  plataformas,
} from "@/db/catalogo";

import FormularioEstado from "./formulario-estado";
import FormularioPlataforma from "./formulario-plataforma";
import EliminarEntrada from "./eliminar-entrada";

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{
    estado?: string | string[];
    plataforma?: string | string[];
  }>;
};

const nombresEstados = {
  pendiente: "Pendiente",
  jugando: "Jugando",
  terminado: "Terminado",
  abandonado: "Abandonado",
};

export default async function ColeccionPage({ searchParams }: Props) {
  const auth = await getAuth();

  const sesion = await auth.api.getSession({
    headers: await headers(),
  });

  if (!sesion) {
    redirect("/login");
  }

  const parametros = await searchParams;
  const db = await getDb();

  const plataformasFiltro = await db
    .select({
      id: plataformas.id,
      nombre: plataformas.nombre,
    })
    .from(plataformas)
    .orderBy(asc(plataformas.nombre));

  const opcionesPlataforma = await db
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

  const valorEstado = parametros.estado;

  const filtroEstado =
    valorEstado === "pendiente" ||
    valorEstado === "jugando" ||
    valorEstado === "terminado" ||
    valorEstado === "abandonado"
      ? valorEstado
      : "";

  const valorPlataforma = parametros.plataforma;

  const filtroPlataforma =
    typeof valorPlataforma === "string" &&
    plataformasFiltro.some(
      (plataforma) => plataforma.id === valorPlataforma,
    )
      ? valorPlataforma
      : "";

  const filtrosInvalidos =
    (parametros.estado !== undefined &&
      parametros.estado !== "" &&
      filtroEstado === "") ||
    (parametros.plataforma !== undefined &&
      parametros.plataforma !== "" &&
      filtroPlataforma === "");

  const hayFiltros = filtroEstado !== "" || filtroPlataforma !== "";

  const entradas = await db
    .select({
      id: entradasColeccion.id,
      juegoId: juegos.id,
      juegoPlataformaId: entradasColeccion.juegoPlataformaId,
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
    .where(
      and(
        eq(entradasColeccion.userId, sesion.user.id),
        filtroEstado
          ? eq(entradasColeccion.estado, filtroEstado)
          : undefined,
        filtroPlataforma
          ? eq(plataformas.id, filtroPlataforma)
          : undefined,
      ),
    )
    .orderBy(
      desc(entradasColeccion.createdAt),
      asc(entradasColeccion.id),
    );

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

        <form
          key={`${filtroEstado}-${filtroPlataforma}`}
          action="/coleccion"
          method="get"
          className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-5"
        >
          <fieldset>
            <legend className="font-semibold">
              Filtrar mi colección
            </legend>

            <div className="mt-4 flex flex-wrap items-end gap-4">
              <div>
                <label
                  htmlFor="filtro-estado"
                  className="block text-sm font-medium"
                >
                  Estado
                </label>

                <select
                  id="filtro-estado"
                  name="estado"
                  defaultValue={filtroEstado}
                  className="mt-2 rounded-lg border border-slate-600 bg-slate-950 p-3"
                >
                  <option value="">Todos los estados</option>
                  <option value="pendiente">Pendiente</option>
                  <option value="jugando">Jugando</option>
                  <option value="terminado">Terminado</option>
                  <option value="abandonado">Abandonado</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="filtro-plataforma"
                  className="block text-sm font-medium"
                >
                  Plataforma
                </label>

                <select
                  id="filtro-plataforma"
                  name="plataforma"
                  defaultValue={filtroPlataforma}
                  className="mt-2 rounded-lg border border-slate-600 bg-slate-950 p-3"
                >
                  <option value="">Todas las plataformas</option>

                  {plataformasFiltro.map((plataforma) => (
                    <option key={plataforma.id} value={plataforma.id}>
                      {plataforma.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="rounded-lg bg-cyan-300 px-4 py-3 font-semibold text-slate-950"
              >
                Aplicar filtros
              </button>

              <Link
                href="/coleccion"
                className="py-3 text-cyan-300 underline underline-offset-4"
              >
                Limpiar filtros
              </Link>
            </div>
          </fieldset>
        </form>

        {filtrosInvalidos && (
          <p role="alert" className="mt-4 text-amber-300">
            Algún filtro no es válido y se ha ignorado. Selecciona las
            opciones del formulario para volver a filtrar.
          </p>
        )}

        {entradas.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-6">
            <p className="text-slate-300">
              {hayFiltros
                ? "No hay juegos en tu colección que coincidan con estos filtros."
                : "Todavía no tienes juegos en tu colección."}
            </p>

            <Link
              href={hayFiltros ? "/coleccion" : "/catalogo"}
              className="mt-4 inline-block text-cyan-300 underline underline-offset-4"
            >
              {hayFiltros ? "Ver toda mi colección" : "Ver el catálogo"}
            </Link>
          </div>
        ) : (
          <ul className="mt-8 space-y-4">
            {entradas.map((entrada) => {
              const plataformasDelJuego = opcionesPlataforma.filter(
                (opcion) => opcion.juegoId === entrada.juegoId,
              );

              return (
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

                  {plataformasDelJuego.length > 1 ? (
                    <FormularioPlataforma
                      entradaId={entrada.id}
                      juegoPlataformaActual={entrada.juegoPlataformaId}
                      plataformas={plataformasDelJuego}
                    />
                  ) : (
                    <p className="mt-5 text-sm text-slate-400">
                      Este juego solo tiene una plataforma disponible.
                    </p>
                  )}

                  <EliminarEntrada
                    entradaId={entrada.id}
                    titulo={entrada.titulo}
                    plataforma={entrada.plataforma}
                  />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}