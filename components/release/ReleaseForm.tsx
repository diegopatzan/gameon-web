"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { useOdooBookings } from "@/hooks/useOdooBookings";
import { FloatingInput } from "@/components/ui/FloatingInput";
import { SignaturePad } from "./SignaturePad";
import { CONTRACT } from "./contract";

export function ReleaseForm({ bookingId }: { bookingId: string }) {
  const { submitRelease, releaseState } = useOdooBookings();
  const [fullName, setFullName] = useState("");
  const [documentId, setDocumentId] = useState("");
  const [signature, setSignature] = useState<string | null>(null);
  const [readToEnd, setReadToEnd] = useState(false);
  const [done, setDone] = useState(false);

  // Validación estricta (sin checkbox genérico): leer todo el contrato +
  // nombre legal + documento + firma trazada.
  const ready =
    readToEnd &&
    fullName.trim().length >= 3 &&
    documentId.trim().length >= 5 &&
    !!signature;

  function onScroll(e: React.UIEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 24) setReadToEnd(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!ready) return;
    const res = await submitRelease({
      bookingId,
      fullName: fullName.trim(),
      documentId: documentId.trim(),
      signatureBase64: signature!,
      acceptedAt: new Date().toISOString(),
    });
    if (res) setDone(true);
  }

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-card border border-neon/40 bg-panel/40 p-8 text-center shadow-neon-sm"
      >
        <CheckCircle2 className="mx-auto h-14 w-14 text-neon" aria-hidden />
        <h2 className="mt-4 text-2xl font-bold">Deslinde firmado</h2>
        <p className="mt-2 text-muted">
          Gracias, {fullName.split(" ")[0]}. Tu firma quedó registrada. ¡A jugar!
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-neon">
        <ShieldCheck className="h-4 w-4" aria-hidden />
        Documento legal · Reserva{" "}
        <span className="font-mono text-foreground">{bookingId}</span>
      </div>

      {/* Contrato con scroll fluido */}
      <div
        onScroll={onScroll}
        className="h-72 overflow-y-auto rounded-card border border-hair bg-panel/40 p-5 text-sm leading-relaxed text-muted [scrollbar-width:thin]"
      >
        <h2 className="mb-3 text-base font-semibold text-foreground">{CONTRACT.title}</h2>
        {CONTRACT.paragraphs.map((p, i) => (
          <p key={i} className="mb-3">
            {p}
          </p>
        ))}
        <p className="mt-4 font-medium text-foreground">
          Al firmar declaro haber leído y aceptado este documento en su totalidad.
        </p>
      </div>

      {!readToEnd && (
        <p className="text-center text-xs text-amber-400">
          Desplázate hasta el final del documento para continuar.
        </p>
      )}

      <fieldset
        disabled={!readToEnd}
        className="space-y-4 transition-opacity disabled:pointer-events-none disabled:opacity-40"
      >
        <FloatingInput
          label="Nombre legal completo"
          autoComplete="name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
        <FloatingInput
          label="DPI / Documento de identificación"
          inputMode="numeric"
          value={documentId}
          onChange={(e) => setDocumentId(e.target.value)}
          required
        />
        <div>
          <label className="mb-2 block text-sm text-muted">Firma</label>
          <SignaturePad onChange={setSignature} />
        </div>
      </fieldset>

      {releaseState.error && (
        <p role="alert" className="rounded-card border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {releaseState.error}
        </p>
      )}

      <button type="submit" disabled={!ready || releaseState.loading} className="btn-neon w-full">
        {releaseState.loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Enviando…
          </>
        ) : (
          "Firmar y aceptar"
        )}
      </button>
    </form>
  );
}
