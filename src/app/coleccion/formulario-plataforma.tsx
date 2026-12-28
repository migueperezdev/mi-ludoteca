"use client";

import { useActionState, useId, useState } from "react";

import { cambiarPlataforma } from "./acciones-plataforma";

type Plataforma = {
  id: string;
  nombre: string;
};

type Props = {
  entradaId: string;
  juegoPlataformaActual: string;
  plataformas: Plataforma[];
};

const estadoInicial = {
  exito: false,
  mensaje: "",
};

export default function FormularioPlataforma({
  entradaId,
  juegoPlataformaActual,
  plataformas,
}: Props) {
  const selectorId = useId();

  const [plataformaSeleccionada, setPlataformaSeleccionada] =
    useState(juegoPlataformaActual);

  const [resultado, accion, enviando] = useActionState(
    cambiarPlataforma,
    estadoInicial,
  );

  return (
    <form
      action={accion}
      onReset={(event) => event.preventDefault()}
      className="mt-5 border-t border-slate-700 pt-5"
    >
      <input type="hidden" name="entradaId" value={entradaId} />

      <fieldset disabled={enviando}>
        <legend className="sr-only">Cambiar plataforma del juego</legend>

        <label htmlFor={selectorId} className="block text-sm font-medium">
          Plataforma del juego
        </label>

        <div className="mt-2 flex flex-wrap gap-3">
          <select
            id={selectorId}
            name="juegoPlataformaId"
            value={plataformaSeleccionada}
            onChange={(event) =>
              setPlataformaSeleccionada(event.target.value)
            }
            required
            className="rounded-lg border border-slate-600 bg-slate-950 p-3"
          >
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
            {enviando ? "Guardando..." : "Guardar plataforma"}
          </button>
        </div>
      </fieldset>

      {resultado.mensaje && (
        <p
          role={resultado.exito ? "status" : "alert"}
          className={`mt-3 ${
            resultado.exito ? "text-green-300" : "text-red-300"
          }`}
        >
          {resultado.mensaje}
        </p>
      )}
    </form>
  );
}