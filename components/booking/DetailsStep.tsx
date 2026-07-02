"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { FloatingInput } from "@/components/ui/FloatingInput";
import type { CustomerInput } from "@/services/odooApi";

export interface DetailsValue {
  customer: CustomerInput;
  attendees: number;
}

interface Props {
  loading: boolean;
  submitError: string | null;
  /** Máximo de personas por reserva (un grupo del circuito). */
  maxAttendees: number;
  onSubmit: (value: DetailsValue) => void;
}

type Errors = Partial<Record<"name" | "phone" | "email" | "attendees", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function DetailsStep({ loading, submitError, maxAttendees, onSubmit }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [attendees, setAttendees] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  function validate(): Errors {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = "Ingresa tu nombre.";
    if (phone.trim().length < 8) e.phone = "Teléfono no válido.";
    if (!EMAIL_RE.test(email)) e.email = "Correo no válido.";
    const n = Number(attendees);
    if (!Number.isInteger(n) || n < 1) e.attendees = "Mínimo 1 asistente.";
    else if (n > maxAttendees) e.attendees = `Máximo ${maxAttendees} personas por reserva.`;
    return e;
  }

  // Error en vivo solo para asistentes: avisa el máximo apenas se excede,
  // sin esperar al submit. El resto de campos valida al enviar.
  const typedN = Number(attendees);
  const liveAttendeesError =
    errors.attendees ??
    (attendees !== "" && Number.isInteger(typedN) && typedN > maxAttendees
      ? `Máximo ${maxAttendees} personas por reserva.`
      : undefined);

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    onSubmit({
      customer: { name: name.trim(), phone: phone.trim(), email: email.trim() },
      attendees: Number(attendees),
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <FloatingInput
        label="Nombre completo"
        autoComplete="name"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <FloatingInput
          label="Teléfono"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={errors.phone}
        />
        <FloatingInput
          label="Número de asistentes"
          type="number"
          inputMode="numeric"
          min={1}
          max={maxAttendees}
          required
          value={attendees}
          onChange={(e) => setAttendees(e.target.value)}
          error={liveAttendeesError}
          hint={`Hasta ${maxAttendees} personas por reserva`}
        />
      </div>
      <FloatingInput
        label="Correo electrónico"
        type="email"
        inputMode="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
      />

      {submitError && (
        <p role="alert" className="rounded-card border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {submitError}
        </p>
      )}

      <button type="submit" disabled={loading} className="btn-neon w-full">
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Confirmando…
          </>
        ) : (
          "Confirmar reserva"
        )}
      </button>
    </form>
  );
}
