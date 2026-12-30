/*
 * Lista de espera de AREA (/area). Lógica pura, sin Next, para probarla sola.
 * La fila {ts, email, origen, pais} la recibe docs/area-waitlist/waitlist.gs.
 * No se guarda IP ni user agent, y el mail nunca se loguea.
 */

export const ORIGENES = ["ig-dm", "ig-bio", "otro"] as const;
export type Origen = (typeof ORIGENES)[number];

export type Alta = { ts: string; email: string; origen: Origen; pais: string };

/** Tamaño máximo del cuerpo del pedido, en bytes. */
export const MAX_BYTES = 2048;
const TIEMPO_MAXIMO_MS = 8000;

/** Parte local sin empezar con = + -, que en una planilla pasarían por fórmula. */
const EMAIL_RE =
  /^[a-z0-9_][a-z0-9._%+'=-]*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/;

/** Devuelve el mail normalizado (sin espacios, en minúsculas) o null. */
export function normalizarEmail(valor: unknown): string | null {
  if (typeof valor !== "string") return null;
  const email = valor.trim().toLowerCase();
  if (email.length > 254 || email.includes("..")) return null;
  if (!EMAIL_RE.test(email)) return null;
  const local = email.slice(0, email.indexOf("@"));
  return local.length <= 64 && !local.endsWith(".") ? email : null;
}

export function normalizarOrigen(valor: unknown): Origen {
  return ORIGENES.find((o) => o === valor) ?? "otro";
}

export function normalizarPais(valor: string | null): string {
  const pais = (valor ?? "").trim().toUpperCase();
  return /^[A-Z]{2}$/.test(pais) ? pais : "";
}

/**
 * Manda el alta al Apps Script. Devuelve true solo si el script confirma que
 * la guardó (o que ya estaba): cualquier otra respuesta es un fallo, para no
 * decirle "listo" a alguien que no quedó anotado. Google contesta con un 302
 * a googleusercontent.com, que `fetch` sigue.
 */
export async function guardarAlta(
  alta: Alta,
  config: { url: string; secreto: string },
  fetchFn: typeof fetch = fetch,
): Promise<boolean> {
  try {
    const res = await fetchFn(config.url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ secreto: config.secreto, ...alta }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(TIEMPO_MAXIMO_MS),
    });
    if (!res.ok) {
      console.error(`[waitlist] Apps Script respondió ${res.status}`);
      return false;
    }
    /* Un script mal publicado contesta 200 con HTML: json() falla. */
    const cuerpo = (await res.json()) as { ok?: unknown } | null;
    if (cuerpo?.ok !== true) {
      console.error("[waitlist] Apps Script rechazó el alta");
      return false;
    }
    return true;
  } catch (err) {
    console.error(
      "[waitlist] no se pudo guardar:",
      err instanceof Error ? err.name : "error",
    );
    return false;
  }
}
