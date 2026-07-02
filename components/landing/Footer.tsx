import Link from "next/link";
import { MapPin, Instagram, Facebook } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ADDRESS, LINKS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-hair bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          {/* Marca + dirección + redes */}
          <div>
            <Logo className="h-9 w-auto" />
            <a
              href={LINKS.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex max-w-xs items-start gap-2 text-sm leading-relaxed text-muted transition-colors hover:text-foreground"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-neon" aria-hidden />
              <span>{ADDRESS.full}</span>
            </a>
            <div className="mt-5 flex gap-3">
              <SocialIcon href={LINKS.instagram} label="Instagram">
                <Instagram className="h-4 w-4" aria-hidden />
              </SocialIcon>
              <SocialIcon href={LINKS.facebook} label="Facebook">
                <Facebook className="h-4 w-4" aria-hidden />
              </SocialIcon>
            </div>
          </div>

          <FooterColumn title="Explorar">
            <Link href="/reservar" className="footer-link">
              Reservar una sala
            </Link>
            <a href="#salas" className="footer-link">
              Las salas
            </a>
            <a href="#faq" className="footer-link">
              Preguntas frecuentes
            </a>
          </FooterColumn>

          <FooterColumn title="Cómo llegar">
            <a href={LINKS.googleMaps} target="_blank" rel="noopener noreferrer" className="footer-link">
              Google Maps
            </a>
            <a href={LINKS.waze} target="_blank" rel="noopener noreferrer" className="footer-link">
              Waze
            </a>
            <a href="#ubicacion" className="footer-link">
              Ver ubicación
            </a>
          </FooterColumn>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-hair pt-6 text-xs text-muted/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} GameOn. Todos los derechos reservados.</p>
          <p>{ADDRESS.short}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title} className="flex flex-col gap-3">
      <h3 className="text-xs font-medium uppercase tracking-widest text-muted/60">{title}</h3>
      {children}
    </nav>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`GameOn en ${label}`}
      className="rounded-full border border-hair p-2.5 text-muted transition-colors hover:border-neon/60 hover:text-neon"
    >
      {children}
    </a>
  );
}
