import { Logo } from "@/components/ui/Logo";
import { ReleaseForm } from "@/components/release/ReleaseForm";

export const metadata = { title: "Deslinde — GameOn" };

// Pantalla optimizada para móvil: se abre escaneando el QR del local.
export default function DeslindePage({ params }: { params: { bookingId: string } }) {
  return (
    <main className="min-h-dvh bg-night">
      <div className="mx-auto max-w-md px-5 py-10">
        <header className="mb-8 text-center">
          <Logo className="mx-auto h-8 w-auto" />
          <h1 className="mt-4 text-xl font-semibold">Antes de jugar, firma tu deslinde</h1>
        </header>
        <ReleaseForm bookingId={params.bookingId} />
      </div>
    </main>
  );
}
