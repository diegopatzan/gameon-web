/**
 * services/odooApi.ts — capa de integración con Odoo 19.0 (Odoo.sh).
 *
 * SOLO SERVIDOR. Se importa desde los Route Handlers en /app/api/*, nunca
 * desde componentes de cliente: así el Bearer token (ODOO_API_TOKEN) jamás
 * llega al navegador.
 *
 * Contrato: controladores @http.route con type='json', auth='public', que
 * validan `Authorization: Bearer <token>` en los headers. Odoo envuelve la
 * petición en un sobre JSON-RPC ({ jsonrpc, method:"call", params }) y la
 * respuesta en { result } | { error }; `callOdoo` se encarga de envolver y
 * desenvolver.
 */

import "server-only";

// ─── Tipos del dominio ────────────────────────────────────────────────────

/** "YYYY-MM" p.ej. "2026-06" */
export type MonthKey = string;
/** "YYYY-MM-DD" */
export type DateKey = string;

export type DayStatus = "available" | "limited" | "full" | "closed";

export interface DayAvailability {
  date: DateKey;
  status: DayStatus;
}

export interface MonthAvailabilityResponse {
  month: MonthKey;
  days: DayAvailability[];
}

export type SlotStatus = "available" | "limited" | "full";

export interface TimeSlot {
  /** "HH:mm" en hora local de Guatemala */
  time: string;
  capacity: number;
  booked: number;
  /** capacity - booked, ya calculado por Odoo */
  available: number;
  status: SlotStatus;
}

export interface DaySlotsResponse {
  date: DateKey;
  slots: TimeSlot[];
}

export interface CustomerInput {
  name: string;
  phone: string;
  email: string;
}

export interface CreateBookingInput {
  date: DateKey;
  time: string;
  attendees: number;
  customer: CustomerInput;
}

export interface CreateBookingResponse {
  bookingId: string;
  /** Referencia legible para el cliente (p.ej. "GO-000123") */
  reference: string;
  /** URL del resumen de la reserva; es lo que codifica el QR. */
  qrUrl?: string;
  status: "confirmed" | "pending";
}

export interface SubmitReleaseInput {
  bookingId: string;
  fullName: string;
  /** DPI / documento de identificación */
  documentId: string;
  /** Firma del Canvas codificada como data URL Base64 (image/png) */
  signatureBase64: string;
  /** ISO 8601 del momento de aceptación */
  acceptedAt: string;
}

export interface SubmitReleaseResponse {
  releaseId: string;
  status: "stored";
}

// ─── Error tipado ──────────────────────────────────────────────────────────

export class OdooApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    /** Código de negocio devuelto por Odoo, p.ej. "capacity_exceeded" */
    readonly code?: string,
  ) {
    super(message);
    this.name = "OdooApiError";
  }
}

// ─── Cliente JSON-RPC ────────────────────────────────────────────────────────

function getConfig() {
  const baseUrl = process.env.ODOO_BASE_URL;
  const token = process.env.ODOO_API_TOKEN;
  if (!baseUrl || !token) {
    throw new OdooApiError(
      "Faltan ODOO_BASE_URL u ODOO_API_TOKEN en el entorno.",
      500,
      "config_missing",
    );
  }
  return { baseUrl: baseUrl.replace(/\/$/, ""), token };
}

/** appointment.type que agrupa las salas. Las funciones lo añaden a cada llamada. */
function appointmentTypeId(): number {
  const raw = process.env.ODOO_APPOINTMENT_TYPE_ID;
  const id = Number(raw);
  if (!raw || !Number.isInteger(id)) {
    throw new OdooApiError("Falta o es inválido ODOO_APPOINTMENT_TYPE_ID.", 500, "config_missing");
  }
  return id;
}

async function callOdoo<T>(path: string, params: Record<string, unknown>): Promise<T> {
  const { baseUrl, token } = getConfig();

  let res: Response;
  try {
    res = await fetch(`${baseUrl}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ jsonrpc: "2.0", method: "call", params }),
      // Disponibilidad cambia seguido: nunca cachear del lado del servidor.
      cache: "no-store",
    });
  } catch {
    throw new OdooApiError("No se pudo conectar con el servidor de reservas.", 503, "network");
  }

  if (!res.ok) {
    throw new OdooApiError(`Odoo respondió ${res.status}.`, res.status, "http_error");
  }

  // Sobre JSON-RPC de Odoo: { result } | { error }
  const payload = (await res.json()) as {
    result?: T;
    error?: { message?: string; data?: { name?: string; message?: string } };
  };

  if (payload.error) {
    const data = payload.error.data;
    throw new OdooApiError(
      data?.message || payload.error.message || "Error en Odoo.",
      400,
      data?.name,
    );
  }
  if (payload.result === undefined) {
    throw new OdooApiError("Respuesta vacía de Odoo.", 502, "empty_result");
  }
  return payload.result;
}

// ─── Funciones de la API ──────────────────────────────────────────────────

export function fetchMonthAvailability(month: MonthKey): Promise<MonthAvailabilityResponse> {
  return callOdoo<MonthAvailabilityResponse>("/api/gameon/availability", {
    appointmentTypeId: appointmentTypeId(),
    month,
  });
}

export function fetchDaySlots(date: DateKey): Promise<DaySlotsResponse> {
  return callOdoo<DaySlotsResponse>("/api/gameon/slots", {
    appointmentTypeId: appointmentTypeId(),
    date,
  });
}

export function createBooking(input: CreateBookingInput): Promise<CreateBookingResponse> {
  return callOdoo<CreateBookingResponse>("/api/gameon/booking", {
    appointmentTypeId: appointmentTypeId(),
    ...input,
  });
}

export function submitRelease(input: SubmitReleaseInput): Promise<SubmitReleaseResponse> {
  return callOdoo<SubmitReleaseResponse>("/api/gameon/release", { ...input });
}
