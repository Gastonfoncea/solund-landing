"use client";

import { usePathname } from "next/navigation";
import { SITE, appStoreUrlFor } from "@/app/lib/site";

/**
 * El botón "Get the app" del header. El header vive en el layout, así que
 * necesita saber en qué página está para usar el mismo `ct` que el link al App
 * Store de esa página. `ctByPath` lo arma `SiteHeader` desde `GUIDES` y
 * `FAQ_PAGE` (la fuente de cada `ct`); lo que no está ahí (home, legales,
 * 404) usa `SITE.appStoreUrl` (`ct=web`). Se renderiza en el HTML estático:
 * no vuelve dinámica ninguna ruta.
 */
export function HeaderCta({
  ctByPath,
}: {
  ctByPath: Readonly<Record<string, string>>;
}) {
  const ct = ctByPath[usePathname()];
  return (
    <a
      href={ct ? appStoreUrlFor(ct) : SITE.appStoreUrl}
      className="rounded-[0.6rem] bg-signal px-4 py-2.5 text-sm font-bold text-onsignal transition-colors hover:bg-flare"
    >
      Get the app
    </a>
  );
}
