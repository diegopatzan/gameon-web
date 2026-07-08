import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { ReservationFlow } from "@/components/booking/ReservationFlow";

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
        <ReservationFlow />
      </section>
    </main>
  );
}
