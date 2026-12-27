"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";

import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [sesionIniciada, setSesionIniciada] = useState(false);

  async function iniciarSesion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    const formulario = event.currentTarget;
    const datos = new FormData(formulario);

    const correo = String(datos.get("correo") ?? "").trim();
    const contraseña = String(datos.get("password") ?? "");

    setEnviando(true);

    try {
      const resultado = await authClient.signIn.email({
        email: correo,
        password: contraseña,
      });

      if (resultado.error) {
        setError(
          "No se ha podido iniciar sesión. Comprueba el correo y la contraseña.",
        );
        return;
      }

      formulario.reset();
      setSesionIniciada(true);
    } catch {
      setError(
        "No se ha podido conectar con el servidor. Inténtalo de nuevo.",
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

        <h1 className="mt-8 text-3xl font-bold">Iniciar sesión</h1>

        <p className="mt-4 text-slate-300">
          Accede con el correo y la contraseña de tu cuenta.
        </p>

        {sesionIniciada ? (
          <div className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-6">
            <p role="status" className="text-green-300">
              Has iniciado sesión correctamente.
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
            onSubmit={iniciarSesion}
            className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-6"
          >
            <fieldset disabled={enviando} className="space-y-5">
              <legend className="sr-only">Datos de acceso</legend>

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
                  autoComplete="current-password"
                  required
                  className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-950 p-3"
                />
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
                {enviando ? "Entrando..." : "Entrar"}
              </button>
            </fieldset>

            <p className="mt-6 text-sm text-slate-300">
              ¿Todavía no tienes cuenta?{" "}
              <Link
                href="/registro"
                className="text-cyan-300 underline underline-offset-4"
              >
                Crear una cuenta
              </Link>
            </p>
          </form>
        )}
      </div>
    </main>
  );
}