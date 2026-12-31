import {
  MAX_BYTES,
  guardarAlta,
  normalizarEmail,
  normalizarOrigen,
  normalizarPais,
} from "@/app/lib/waitlist";

/* Alta en la lista de espera (/waitlist). Ver app/lib/waitlist.ts. */

type Motivo = "request" | "email" | "unavailable";

function responder(status: number, error?: Motivo): Response {
  return Response.json(error ? { ok: false, error } : { ok: true }, {
    status,
    headers: { "cache-control": "no-store" },
  });
}

/** Lee el cuerpo cortando apenas pasa el máximo; null si se pasó. */
async function leerConLimite(request: Request): Promise<string | null> {
  const lector = request.body?.getReader();
  if (!lector) return "";
  const decoder = new TextDecoder();
  let texto = "";
  let bytes = 0;
  for (;;) {
    const { done, value } = await lector.read();
    if (done) return texto + decoder.decode();
    bytes += value.byteLength;
    if (bytes > MAX_BYTES) {
      await lector.cancel();
      return null;
    }
    texto += decoder.decode(value, { stream: true });
  }
}

export async function POST(request: Request): Promise<Response> {
  /* Solo JSON: un formulario de otro sitio no puede mandarlo sin preflight. */
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return responder(415, "request");
  }

  let datos: Record<string, unknown>;
  try {
    const texto = await leerConLimite(request);
    if (texto === null) return responder(413, "request");
    const json: unknown = JSON.parse(texto);
    if (!json || typeof json !== "object") return responder(400, "request");
    datos = json as Record<string, unknown>;
  } catch {
    return responder(400, "request");
  }

  /* Campo trampa: una persona no lo ve. Se contesta error y no "ok", por si
     lo llenó el autocompletado de alguien real. */
  if (datos.hp) return responder(400, "request");

  const email = normalizarEmail(datos.email);
  if (!email) return responder(400, "email");

  const url = process.env.WAITLIST_APPS_SCRIPT_URL;
  const secreto = process.env.WAITLIST_SECRET;
  if (!url || !secreto) {
    console.error(
      "[waitlist] falta WAITLIST_APPS_SCRIPT_URL o WAITLIST_SECRET",
    );
    return responder(503, "unavailable");
  }

  const guardado = await guardarAlta(
    {
      ts: new Date().toISOString(),
      email,
      origen: normalizarOrigen(datos.from),
      pais: normalizarPais(request.headers.get("x-vercel-ip-country")),
    },
    { url, secreto },
  );
  /* Nuevo o repetido contestan igual: no se revela quién está en la lista. */
  return guardado ? responder(200) : responder(502, "unavailable");
}
