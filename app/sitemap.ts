import type { MetadataRoute } from "next";
import { GUIDES, guideUrl } from "@/app/lib/guides";
import { SITE } from "@/app/lib/site";

/* STE-152: las rutas del sitio, con la URL canónica (www). `/privacy` y
   `/terms` entran aunque no venden nada: son las que linkea la App Store.
   STE-154: las guías salen del registro de `guides.ts`, con su
   `dateModified` como `lastModified`. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE.url}/`, changeFrequency: "weekly", priority: 1 },
    ...GUIDES.map((g) => ({
      url: guideUrl(g),
      lastModified: g.dateModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE.url}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE.url}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
