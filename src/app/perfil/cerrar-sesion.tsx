"use client";

import { useState } from "react";

import { authClient } from "@/lib/auth-client";

export default function CerrarSesion() {
  const [cerrando, setCerrando] = useState(false);
  const [error, setError] = useState("");

  async function cerrarSesion() {
    setError("");
    setCerrando(true);

    try {
      const resultado = await authClient.signOut();

      if (resultado.error) {
        setError("No se ha podido cerrar la sesión. Inténtalo de nuevo.");
        return;
      }

      window.location.replace("/login");
    } catch {
      setError("No se ha podido conectar con el servidor.");
    } finally {
      setCerrando(false);
    }
  }

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={cerrarSesion}
        disabled={cerrando}
        className="rounded-lg border border-slate-600 px-4 py-2 font-medium hover:bg-slate-800 disabled:opacity-60"
      >
        {cerrando ? "Cerrando sesión..." : "Cerrar sesión"}
      </button>

      {error && (
        <p role="alert" className="mt-3 text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}