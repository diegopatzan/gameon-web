import { MapPin, Navigation, ArrowUpRight } from "lucide-react";
import { ADDRESS, LINKS } from "@/lib/site";

export function Location() {
  return (
    <section id="ubicacion" className="scroll-mt-20 border-t border-hair bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:grid-cols-2 md:py-32">
        <div className="flex flex-col justify-center">
          <p className="font-accent text-sm uppercase tracking-widest text-neon">Ubicación</p>
          <h2 className="mt-3 text-4xl font-bold font-display tracking-tight md:text-5xl">
            Estamos en Cardales de Cayalá.
          </h2>
          <p className="mt-5 flex items-start gap-2.5 text-lg text-muted">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-neon" aria-hidden />
            <span>
              {ADDRESS.short}.<br />
              <span className="text-base">{ADDRESS.full}</span>
            </span>
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={LINKS.googleMaps} target="_blank" rel="noopener noreferrer" className="btn-neon">
              <MapPin className="h-4 w-4" aria-hidden /> Abrir en Google Maps
            </a>
            <a href={LINKS.waze} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Navigation className="h-4 w-4" aria-hidden /> Abrir en Waze
            </a>
          </div>
        </div>

        <a
          href={LINKS.googleMaps}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block overflow-hidden rounded-card border border-hair"
          aria-label="Ver GameOn en Google Maps"
        >
          <iframe
            src={LINKS.googleMapsEmbed}
            title="Mapa de GameOn en Cardales de Cayalá"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-72 w-full grayscale transition-all duration-500 group-hover:grayscale-0 md:h-full md:min-h-[360px]"
          />
          <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-night/80 px-3 py-1 text-xs text-foreground backdrop-blur">
            Ver mapa <ArrowUpRight className="h-3.5 w-3.5 text-neon" aria-hidden />
          </span>
        </a>
      </div>
    </section>
  );
}
