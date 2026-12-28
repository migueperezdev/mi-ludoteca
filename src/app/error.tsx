"use client";

import Link from "next/link";

export default function ErrorPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-xl">
        <h1 className="text-3xl font-bold">
          No hemos podido cargar esta página
        </h1>

        <p className="mt-4 leading-7 text-slate-300">
          Se ha producido un problema inesperado. Puedes volver a
          intentarlo o regresar al inicio.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-lg bg-cyan-300 px-4 py-3 font-semibold text-slate-950"
          >
            Volver a intentar
          </button>

          <Link
            href="/"
            className="text-cyan-300 underline underline-offset-4"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}