import { manejarToque } from "@/app/lib/redireccion";

/* solund.app/download: link de la bio de Instagram. Igual que /s/download, con el código fijo. */

export const dynamic = "force-dynamic";

async function manejar(request: Request): Promise<Response> {
  return manejarToque(request, "download");
}

export { manejar as GET, manejar as HEAD };
