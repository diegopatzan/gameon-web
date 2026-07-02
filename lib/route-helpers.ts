import { NextResponse } from "next/server";
import { OdooApiError } from "@/services/odooApi";

/** Envuelve un handler: parsea errores de Odoo a JSON limpio y propio. */
export async function withOdoo<T>(fn: () => Promise<T>): Promise<NextResponse> {
  try {
    return NextResponse.json(await fn());
  } catch (err) {
    if (err instanceof OdooApiError) {
      return NextResponse.json(
        { error: err.message, code: err.code },
        { status: err.status },
      );
    }
    return NextResponse.json({ error: "Error inesperado.", code: "unknown" }, { status: 500 });
  }
}

/** Lanza 400 si falta algún campo requerido en el body. */
export function require_(body: Record<string, unknown>, keys: string[]): void {
  const missing = keys.filter((k) => body[k] === undefined || body[k] === null || body[k] === "");
  if (missing.length) {
    throw new OdooApiError(`Campos requeridos: ${missing.join(", ")}.`, 400, "validation");
  }
}
