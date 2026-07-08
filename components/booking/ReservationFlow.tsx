"use client";

import { useState } from "react";
import { BookingWizard } from "./BookingWizard";

export function ReservationFlow() {
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div>
      {!confirmed && (
        <>
          <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Reserva tu turno
          </h1>
          <p className="mt-2 text-muted">
            Una hora de circuito completo. Elige fecha, horario y déjanos tus datos.
          </p>
        </>
      )}
      <div className="mt-10">
        <BookingWizard onConfirmed={() => setConfirmed(true)} />
      </div>
    </div>
  );
}