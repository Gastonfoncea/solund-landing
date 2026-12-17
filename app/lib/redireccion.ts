import { after } from "next/server";
import {
  appStoreUrl,
  armarToque,
  esBot,
  registrarToque,
  resolverCodigo,
} from "@/app/lib/toques";

/* Redirección con conteo de toques, compartida por /s/[codigo] y /download. Ver app/lib/toques.ts y SPEC §5.8. */

function redirigir(ct: string): Response {
  return new Response(null, {
    status: 302,
    headers: { location: appStoreUrl(ct), "cache-control": "no-store" },
  });
}

export async function manejarToque(request: Request, codigo: string): Promise<Response> {
  const conocido = resolverCodigo(codigo);
  if (!conocido) return redirigir("ig-otro");

  const respuesta = redirigir(conocido.ct);
  if (esBot(request.headers.get("user-agent"), request.method)) return respuesta;

  const sal = process.env.TOQUES_SAL;
  if (!sal) {
    console.warn("[toques] falta TOQUES_SAL: toque no registrado");
    return respuesta;
  }

  const toque = armarToque({
    codigo,
    origen: conocido.origen,
    usuario: new URL(request.url).searchParams.get("u"),
    headers: request.headers,
    sal,
    ahora: new Date(),
  });
  const url = process.env.TOQUES_APPS_SCRIPT_URL;
  after(() => registrarToque(toque, url));

  return respuesta;
}
