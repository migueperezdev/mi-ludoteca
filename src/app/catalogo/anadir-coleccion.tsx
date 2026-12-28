"use client";

import Link from "next/link";
import { useActionState, useId } from "react";

import { anadirColeccion } from "@/app/coleccion/acciones";

type Plataforma = {
  id: string;
  nombre: string;
};

type Props = {
  plataformas: Plataforma[];
};

const estadoInicial = {
  exito: false,
  mensaje: "",
};

export default function AnadirColeccion({ plataformas }: Props) {
  const selectorId = useId();
  const estadoId = useId();

  const [estado, accion, enviando] = useActionState(
    anadirColeccion,
    estadoInicial,
  );

  return (
    <form action={accion} className="mt-5 border-t border-slate-700 pt-5">
      <fieldset disabled={enviando}>
        <legend className="sr-only">Añadir a mi colección</legend>

        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label
              htmlFor={selectorId}
              className="block text-sm font-medium"
            >
              Plataforma para tu colección
            </label>

            <select
              id={selectorId}
              name="juegoPlataformaId"
              defaultValue=""
              required
              className="mt-2 max-w-full rounded-lg border border-slate-600 bg-slate-950 p-3"
            >
              <option value="" disabled>
                Selecciona una plataforma
              </option>

              {plataformas.map((plataforma) => (
                <option key={plataforma.id} value={plataforma.id}>
                  {plataforma.nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={estadoId}
              className="block text-sm font-medium"
            >
              Estado inicial
            </label>

            <select
              id={estadoId}
              name="estado"
              defaultValue="pendiente"
              required
              className="mt-2 rounded-lg border border-slate-600 bg-slate-950 p-3"
            >
              <option value="pendiente">Pendiente</option>
              <option value="jugando">Jugando</option>
              <option value="terminado">Terminado</option>
              <option value="abandonado">Abandonado</option>
            </select>
          </div>

          <button
            type="submit"
            className="rounded-lg bg-cyan-300 px-4 py-3 font-semibold text-slate-950 disabled:opacity-60"
          >
            {enviando ? "Añadiendo..." : "Añadir a mi colección"}
          </button>
        </div>
      </fieldset>

      {estado.mensaje && (
        <p
          role={estado.exito ? "status" : "alert"}
          className={`mt-3 ${
            estado.exito ? "text-green-300" : "text-red-300"
          }`}
        >
          {estado.mensaje}
        </p>
      )}

      {estado.exito && (
        <Link
          href="/coleccion"
          className="mt-3 inline-block text-cyan-300 underline underline-offset-4"
        >
          Ver mi colección
        </Link>
      )}
    </form>
  );
}