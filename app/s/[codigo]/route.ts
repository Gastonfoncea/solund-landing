import { manejarToque } from "@/app/lib/redireccion";

/* Redirección con conteo de toques. Ver app/lib/redireccion.ts y app/lib/toques.ts. */

export const dynamic = "force-dynamic";

async function manejar(
  request: Request,
  { params }: { params: Promise<{ codigo: string }> },
): Promise<Response> {
  const { codigo } = await params;
  return manejarToque(request, codigo);
}

export { manejar as GET, manejar as HEAD };
