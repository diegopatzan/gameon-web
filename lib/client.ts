// Cliente HTTP del navegador hacia NUESTROS Route Handlers (/api/*),
// no hacia Odoo directamente. El token vive en el servidor.

export class ApiError extends Error {
  constructor(
    message: string,
    readonly code?: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function postJson<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(
      (data as { error?: string }).error ?? "Algo salió mal. Intenta de nuevo.",
      (data as { code?: string }).code,
    );
  }
  return data as T;
}
