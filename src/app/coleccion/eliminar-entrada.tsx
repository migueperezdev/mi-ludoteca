"use client";

import { useActionState } from "react";

import { eliminarEntrada } from "./acciones-eliminar";

type Props = {
  entradaId: string;
  titulo: string;
  plataforma: string;
};

const estadoInicial = {
  exito: false,
  mensaje: "",
};

export default function EliminarEntrada({
  entradaId,
  titulo,
  plataforma,
}: Props) {
  const [resultado, accion, enviando] = useActionState(
    eliminarEntrada,
    estadoInicial,
  );

  return (
    <form
      action={accion}
      onSubmit={(event) => {
        const confirmado = window.confirm(
          `¿Quieres quitar "${titulo}" para ${plataforma} de tu colección?`,
        );

        if (!confirmado) {
          event.preventDefault();
        }
      }}
      className="mt-5 border-t border-slate-700 pt-5"
    >
      <input type="hidden" name="entradaId" value={entradaId} />

      <button
        type="submit"
        disabled={enviando}
        className="rounded-lg border border-red-400 px-4 py-2 font-medium text-red-300 hover:bg-red-950 disabled:opacity-60"
      >
        {enviando ? "Eliminando..." : "Eliminar de mi colección"}
      </button>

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