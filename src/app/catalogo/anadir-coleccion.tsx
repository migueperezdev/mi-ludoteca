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

  const [estado, accion, enviando] = useActionState(
    anadirColeccion,
    estadoInicial,
  );

  return (
    <form action={accion} className="mt-5 border-t border-slate-700 pt-5">
      <fieldset disabled={enviando}>
        <legend className="sr-only">Añadir a mi colección</legend>

        <label htmlFor={selectorId} className="block text-sm font-medium">
          Plataforma para tu colección
        </label>

        <div className="mt-2 flex flex-wrap gap-3">
          <select
            id={selectorId}
            name="juegoPlataformaId"
            defaultValue=""
            required
            className="min-w-0 rounded-lg border border-slate-600 bg-slate-950 p-3"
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