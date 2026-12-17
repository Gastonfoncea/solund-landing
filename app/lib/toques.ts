import { createHash } from "node:crypto";

/*
 * Redirección /s/[codigo] (STE-199, spec distribution/usa/pipeline/SPEC.md §5.8 y §10).
 * Lógica pura, sin Next, para poder probarla sola. El contrato de la fila
 * {ts, codigo, origen, u_hash, ua_tipo, pais} lo lee la hoja "Toques" (H3).
 */

const APP_STORE_BASE = "https://apps.apple.com/app/apple-store/id6794460644";

export type Origen = "dm" | "bio";

export type Toque = {
  ts: string;
  codigo: string;
  origen: Origen;
  u_hash: string;
  ua_tipo: string;
  pais: string;
};

type Codigo = { origen: Origen; ct: string };

const CODIGOS: Record<string, Codigo> = {
  steps: { origen: "dm", ct: "ig-dm" },
  bio: { origen: "bio", ct: "ig-bio" },
  // solund.app/download (bio de Instagram): mismo ct que bio para no cortar la serie de ASC.
  download: { origen: "bio", ct: "ig-bio" },
};

export function resolverCodigo(codigo: string): Codigo | null {
  return Object.hasOwn(CODIGOS, codigo) ? CODIGOS[codigo] : null;
}

export function appStoreUrl(ct: string): string {
  return `${APP_STORE_BASE}?pt=126821892&ct=${ct}&mt=8`;
}

const BOT_RE =
  /facebookexternalhit|facebot|meta-externalagent|bot|crawler|spider|preview/i;

/** Bots, previews de Meta, HEAD y user agent vacío no cuentan. */
export function esBot(userAgent: string | null | undefined, method: string): boolean {
  if (method.toUpperCase() === "HEAD") return true;
  if (!userAgent || !userAgent.trim()) return true;
  return BOT_RE.test(userAgent);
}

export function tipoUa(userAgent: string): string {
  if (/iphone|ipad|ipod/i.test(userAgent)) return "ios";
  if (/android/i.test(userAgent)) return "android";
  if (/windows|macintosh|linux|cros/i.test(userAgent)) return "escritorio";
  return "otro";
}

function sha256(texto: string): string {
  return createHash("sha256").update(texto).digest("hex");
}

export function diaUtc(fecha: Date): string {
  return fecha.toISOString().slice(0, 10);
}

export function normalizarUsuario(u: string): string {
  return u.trim().replace(/^@/, "").toLowerCase();
}

/**
 * DM: sha256(sal + usuario en minúsculas).
 * Bio (o DM sin usuario): sha256(sal + IP + user agent + fecha UTC).
 * Nunca se guarda el usuario ni la IP en claro.
 */
export function calcularHash(args: {
  sal: string;
  origen: Origen;
  usuario: string | null;
  ip: string;
  userAgent: string;
  dia: string;
}): string {
  const usuario = args.usuario ? normalizarUsuario(args.usuario) : "";
  if (args.origen === "dm" && usuario) return sha256(args.sal + usuario);
  return sha256(args.sal + args.ip + args.userAgent + args.dia);
}

export function ipDe(headers: Headers): string {
  const xff = headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return headers.get("x-real-ip")?.trim() ?? "";
}

export function armarToque(args: {
  codigo: string;
  origen: Origen;
  usuario: string | null;
  headers: Headers;
  sal: string;
  ahora: Date;
}): Toque {
  const userAgent = args.headers.get("user-agent") ?? "";
  return {
    ts: args.ahora.toISOString(),
    codigo: args.codigo,
    origen: args.origen,
    u_hash: calcularHash({
      sal: args.sal,
      origen: args.origen,
      usuario: args.usuario,
      ip: ipDe(args.headers),
      userAgent,
      dia: diaUtc(args.ahora),
    }),
    ua_tipo: tipoUa(userAgent),
    pais: args.headers.get("x-vercel-ip-country") ?? "",
  };
}

/** Manda el toque al Apps Script. Nunca lanza: si falla, loguea. */
export async function registrarToque(
  toque: Toque,
  url: string | undefined,
  fetchFn: typeof fetch = fetch,
): Promise<void> {
  if (!url) {
    console.warn("[toques] falta TOQUES_APPS_SCRIPT_URL: toque no registrado");
    return;
  }
  try {
    const res = await fetchFn(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(toque),
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error(`[toques] Apps Script respondió ${res.status}`);
  } catch (err) {
    console.error("[toques] no se pudo registrar el toque", err);
  }
}
