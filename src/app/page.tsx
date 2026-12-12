export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold tracking-widest text-cyan-300">
          PIXEL SUR
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Mi Ludoteca
        </h1>

        <p className="mt-6 text-lg leading-8 text-slate-300">
          Un espacio para organizar tu colección de videojuegos y llevar el
          seguimiento de tus partidas.
        </p>

        <section
          aria-labelledby="coleccion-heading"
          className="mt-10 rounded-2xl border border-slate-700 bg-slate-900 p-6"
        >
          <h2
            id="coleccion-heading"
            className="text-2xl font-semibold"
          >
            Tu colección, a tu manera
          </h2>

          <p className="mt-4 leading-7 text-slate-300">
            Selecciona juegos de un catálogo compartido, elige la plataforma
            en la que juegas y organiza tus títulos como pendientes, jugando,
            terminados o abandonados.
          </p>
        </section>
      </div>
    </main>
  );
}