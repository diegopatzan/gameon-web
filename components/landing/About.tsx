export function About() {
  const stats = [
    { value: "09", label: "Salas interactivas" },
    { value: "1-5", label: "Jugadores por sala" },
    { value: "100%", label: "Cuerpo en movimiento" },
  ];

  return (
    <section id="nosotros" className="scroll-mt-20 border-y border-hair bg-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-2 md:py-32">
        <div>
          <p className="font-accent text-sm uppercase tracking-widest text-neon">Sobre nosotros</p>
          <h2 className="mt-3 text-4xl font-bold font-display leading-tight tracking-tight md:text-5xl">
            No es una pantalla. Es tu cuerpo contra el reto.
          </h2>
        </div>
        <div className="space-y-6 text-lg text-muted">
          <p>
            GameOn es un centro de salas interactivas de alta tecnología en Cardales de Cayalá.
            Sensores, luz y sonido se combinan para convertir cada sala en un juego físico real:
            sin mandos, sin pantallas de por medio. Solo tú y tu equipo.
          </p>
          <p>
            Ideal para grupos de amigos, familias, cumpleaños y eventos corporativos. Llegas,
            eliges tu sala y juegas.
          </p>
          <dl className="grid grid-cols-3 gap-4 pt-2">
            {stats.map((s) => (
              <div key={s.label} className="rounded-card border border-hair bg-panel p-4">
                <dt className="tnum text-3xl font-bold text-neon">{s.value}</dt>
                <dd className="mt-1 text-sm text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
