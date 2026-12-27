import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-bold tracking-widest text-cyan-300">
          PIXEL SUR
        </p>

        <h1 className="mt-4 text-5xl font-bold tracking-tight">
          Mi Ludoteca
        </h1>

        <p className="mt-6 text-lg leading-8 text-slate-300">
          Un espacio para organizar tu colección de videojuegos y llevar
          el seguimiento de tus partidas.
        </p>

        <nav aria-label="Navegación principal" className="mt-8">
          <ul className="flex flex-wrap gap-3">
            <li>
              <Link
                href="/catalogo"
                className="inline-block rounded-lg bg-cyan-300 px-4 py-3 font-semibold text-slate-950 hover:bg-cyan-200"
              >
                Ver catálogo
              </Link>
            </li>

            <li>
              <Link
                href="/perfil"
                className="inline-block rounded-lg border border-slate-600 px-4 py-3 hover:bg-slate-800"
              >
                Mi perfil
              </Link>
            </li>

            <li>
              <Link
                href="/login"
                className="inline-block rounded-lg border border-slate-600 px-4 py-3 hover:bg-slate-800"
              >
                Iniciar sesión
              </Link>
            </li>

            <li>
              <Link
                href="/registro"
                className="inline-block rounded-lg border border-slate-600 px-4 py-3 hover:bg-slate-800"
              >
                Crear cuenta
              </Link>
            </li>
          </ul>
        </nav>

        <section className="mt-10 rounded-2xl border border-slate-700 bg-slate-900 p-6">
          <h2 className="text-2xl font-semibold">
            Tu colección, a tu manera
          </h2>

          <p className="mt-4 leading-7 text-slate-300">
            Selecciona juegos de un catálogo compartido, elige la
            plataforma en la que juegas y organiza tus títulos como
            pendientes, jugando, terminados o abandonados.
          </p>
        </section>
      </div>
    </main>
  );
}