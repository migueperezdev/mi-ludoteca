import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { getAuth } from "@/lib/auth";
import CerrarSesion from "./cerrar-sesion";

export const dynamic = "force-dynamic";

export default async function PerfilPage() {
  const auth = await getAuth();

  const sesion = await auth.api.getSession({
    headers: await headers(),
  });

  if (!sesion) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-cyan-300 underline underline-offset-4"
        >
          Volver al inicio
        </Link>

        <h1 className="mt-8 text-3xl font-bold">Mi perfil</h1>

        <div className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">
            Hola, {sesion.user.name}
          </h2>

          <p className="mt-3 text-slate-300">
            Correo electrónico: {sesion.user.email}
          </p>

          <Link
            href="/catalogo"
            className="mt-6 inline-block text-cyan-300 underline underline-offset-4"
          >
            Ver el catálogo
          </Link>

          <CerrarSesion />
        </div>
      </div>
    </main>
  );
}