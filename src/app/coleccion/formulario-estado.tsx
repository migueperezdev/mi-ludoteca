"use client";

import { useActionState, useId, useState } from "react";

import { cambiarEstado } from "./acciones-estado";

type Props = {
  entradaId: string;
  estadoActual: "pendiente" | "jugando" | "terminado" | "abandonado";
};

const estadoInicial = {
  exito: false,
  mensaje: "",
};

export default function FormularioEstado({
  entradaId,
  estadoActual,
}: Props) {
  const selectorId = useId();

  const [estadoSeleccionado, setEstadoSeleccionado] =
    useState<string>(estadoActual);

  const [resultado, accion, enviando] = useActionState(
    cambiarEstado,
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
        <legend className="sr-only">Cambiar estado de la partida</legend>

        <label htmlFor={selectorId} className="block text-sm font-medium">
          Estado de la partida
        </label>

        <div className="mt-2 flex flex-wrap gap-3">
          <select
            id={selectorId}
            name="estado"
            value={estadoSeleccionado}
            onChange={(event) =>
              setEstadoSeleccionado(event.target.value)
            }
            required
            className="rounded-lg border border-slate-600 bg-slate-950 p-3"
          >
            <option value="pendiente">Pendiente</option>
            <option value="jugando">Jugando</option>
            <option value="terminado">Terminado</option>
            <option value="abandonado">Abandonado</option>
          </select>

          <button
            type="submit"
            className="rounded-lg bg-cyan-300 px-4 py-3 font-semibold text-slate-950 disabled:opacity-60"
          >
            {enviando ? "Guardando..." : "Guardar estado"}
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