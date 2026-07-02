import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { BookingWizard } from "@/components/booking/BookingWizard";

export const metadata = { title: "Reservar — GameOn" };

export default function ReservarPage() {
  return (
    <main className="min-h-dvh bg-night">
      <header className="border-b border-hair">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
          <Link href="/" aria-label="GameOn — inicio">
            <Logo className="h-7 w-auto" />
          </Link>
          <Link href="/" className="text-sm text-muted transition-colors hover:text-foreground">
            ← Volver
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-2xl px-5 py-14">
        <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Reserva tu turno</h1>
        <p className="mt-2 text-muted">
          Una hora de circuito completo. Elige fecha, horario y déjanos tus datos.
        </p>
        <div className="mt-10">
          <BookingWizard />
        </div>
      </section>
    </main>
  );
}
