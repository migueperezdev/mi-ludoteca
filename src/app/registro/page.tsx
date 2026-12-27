"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";

import { authClient } from "@/lib/auth-client";

export default function RegistroPage() {
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [registroCompletado, setRegistroCompletado] = useState(false);

  async function registrar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    const formulario = event.currentTarget;
    const datos = new FormData(formulario);

    const nombre = String(datos.get("nombre") ?? "").trim();
    const correo = String(datos.get("correo") ?? "").trim();
    const contraseña = String(datos.get("password") ?? "");

    if (!nombre) {
      setError("Introduce tu nombre.");
      return;
    }

    setEnviando(true);

    try {
      const resultado = await authClient.signUp.email({
        name: nombre,
        email: correo,
        password: contraseña,
      });

      if (resultado.error) {
        setError(
          "No se ha podido crear la cuenta. Revisa los datos; puede que el correo ya esté registrado.",
        );
        return;
      }

      formulario.reset();
      setRegistroCompletado(true);
    } catch {
      setError(
        "No se ha podido completar el registro. Inténtalo de nuevo en unos momentos.",
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-md">
        <Link
          href="/"
          className="text-cyan-300 underline underline-offset-4"
        >
          Volver al inicio
        </Link>

        <h1 className="mt-8 text-3xl font-bold">Crear una cuenta</h1>

        <p className="mt-4 text-slate-300">
          Regístrate para empezar a organizar tu colección de videojuegos.
        </p>

        {registroCompletado ? (
          <div className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-6">
            <p role="status" className="text-green-300">
              Tu cuenta se ha creado correctamente.
            </p>

            <Link
              href="/catalogo"
              className="mt-4 inline-block text-cyan-300 underline underline-offset-4"
            >
              Ir al catálogo
            </Link>
          </div>
        ) : (
          <form
            onSubmit={registrar}
            className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-6"
          >
            <fieldset disabled={enviando} className="space-y-5">
              <legend className="sr-only">Datos de registro</legend>

              <div>
                <label htmlFor="nombre" className="block font-medium">
                  Nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  autoComplete="name"
                  required
                  className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-950 p-3"
                />
              </div>

              <div>
                <label htmlFor="correo" className="block font-medium">
                  Correo electrónico
                </label>
                <input
                  id="correo"
                  name="correo"
                  type="email"
                  autoComplete="email"
                  required
                  className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-950 p-3"
                />
              </div>

              <div>
                <label htmlFor="password" className="block font-medium">
                  Contraseña
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  maxLength={128}
                  aria-describedby="ayuda-password"
                  required
                  className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-950 p-3"
                />
                <p
                  id="ayuda-password"
                  className="mt-2 text-sm text-slate-400"
                >
                  Entre 8 y 128 caracteres.
                </p>
              </div>

              {error && (
                <p role="alert" className="text-red-300">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-lg bg-cyan-300 px-4 py-3 font-semibold text-slate-950 disabled:opacity-60"
              >
                {enviando ? "Creando cuenta..." : "Crear cuenta"}
              </button>
            </fieldset>
          </form>
        )}
      </div>
    </main>
  );
}