"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useOdooBookings } from "@/hooks/useOdooBookings";
import { CIRCUIT } from "@/data/rooms";
import type { CreateBookingResponse } from "@/services/odooApi";
import { Stepper } from "./Stepper";
import { CalendarStep } from "./CalendarStep";
import { TimeSlotStep } from "./TimeSlotStep";
import { DetailsStep, type DetailsValue } from "./DetailsStep";

const ease = [0.16, 1, 0.3, 1] as const;

export function BookingWizard({ onConfirmed }: { onConfirmed?: () => void } = {}) {
  const { submitBooking, bookingState } = useOdooBookings();
  const [step, setStep] = useState(0);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<CreateBookingResponse | null>(null);

  async function handleDetails(value: DetailsValue) {
    if (!date || !time) return;
    const res = await submitBooking({ date, time, ...value });
    if (res) {
      setConfirmed(res);
      onConfirmed?.();
    }
  }

  if (confirmed) return <Success booking={confirmed} />;

  return (
    <div className="mx-auto max-w-2xl">
      <Stepper current={step} />

      <div className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.3, ease }}
          >
            {step === 0 && (
              <CalendarStep
                selected={date}
                onSelect={(d) => {
                  setDate(d);
                  setTime(null);
                  setStep(1);
                }}
              />
            )}
            {step === 1 && date && (
              <TimeSlotStep
                date={date}
                selected={time}
                onSelect={(t) => {
                  setTime(t);
                  setStep(2);
                }}
              />
            )}
            {step === 2 && (
              <DetailsStep
                loading={bookingState.loading}
                submitError={bookingState.error}
                maxAttendees={CIRCUIT.maxPerBooking}
                onSubmit={handleDetails}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {step > 0 && (
        <button
          type="button"
          onClick={() => setStep((s) => s - 1)}
          className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> Atrás
        </button>
      )}
    </div>
  );
}

function Success({ booking }: { booking: CreateBookingResponse }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease }}
      className="mx-auto max-w-md rounded-card border border-neon/40 bg-panel/40 p-8 text-center shadow-neon-sm"
    >
      <CheckCircle2 className="mx-auto h-14 w-14 text-neon" aria-hidden />
      <h2 className="mt-4 font-display text-2xl font-bold">¡Reserva confirmada!</h2>

      {/* QR con la referencia: el personal lo escanea al llegar. Fondo claro
          para que la pistola lo lea bien. */}
      <div className="mx-auto mt-6 w-fit rounded-card bg-white p-4">
        <QRCodeSVG value={booking.qrUrl ?? booking.reference} size={160} />
      </div>
      <p className="mt-3 text-muted">
        Tu referencia es{" "}
        <span className="tnum font-mono font-semibold text-neon">{booking.reference}</span>.
        Muestra este código al llegar a GameOn.
      </p>

      <Link href={`/deslinde/${booking.bookingId}`} className="btn-ghost mt-6 w-full">
        Firmar deslinde ahora
      </Link>
    </motion.div>
  );
}
