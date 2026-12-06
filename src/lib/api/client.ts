/**
 * Base pública del gateway. Relativa por defecto: en Docker la resuelve nginx
 * (/api → gateway) y en `next dev` el rewrite de next.config.ts.
 */
export const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "/api/v1";

export class ApiRequestError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly code: string | null = null,
  ) {
    super(message);
    this.name = "ApiRequestError";
  }
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, init);
  } catch {
    throw new ApiRequestError(0, "No se pudo conectar con el servidor");
  }

  if (!res.ok) {
    if (res.status === 429) {
      throw new ApiRequestError(429, "Demasiadas peticiones. Espera unos minutos e inténtalo de nuevo.");
    }
    // Los errores pueden venir como JSON ({message}, {detail}) o texto plano.
    const text = await res.text().catch(() => "");
    let body: { message?: string; detail?: unknown; error_code?: string } | null = null;
    try {
      body = JSON.parse(text);
    } catch {}
    const message =
      body?.message ??
      (Array.isArray(body?.detail)
        ? body.detail.map((d: { msg?: string }) => d.msg).join(", ")
        : typeof body?.detail === "string"
          ? body.detail
          : text || res.statusText || "Error desconocido");
    throw new ApiRequestError(res.status, message, body?.error_code ?? null);
  }
  return res.json() as Promise<T>;
}

export function errorMessage(err: unknown): string {
  if (err instanceof ApiRequestError) {
    if (err.status === 404) return "No encontrado.";
    if (err.status === 400) return "Enlace inválido.";
    return err.message;
  }
  return "Ocurrió un error inesperado.";
}
