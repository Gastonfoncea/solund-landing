import type { MetadataRoute } from "next";
import { FAQ_PAGE } from "@/app/lib/faq";
import { GUIDES, guideUrl } from "@/app/lib/guides";
import { SITE } from "@/app/lib/site";

/* STE-152: las rutas del sitio, con la URL canónica (www). `/privacy` y
   `/terms` entran aunque no venden nada: son las que linkea la App Store.
   STE-154: las guías salen del registro de `guides.ts`, con su
   `dateModified` como `lastModified`. `/faq` tiene todas las preguntas con
   la respuesta larga (la home muestra 5 cortas). */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE.url}/`, changeFrequency: "weekly", priority: 1 },
    {
      url: `${SITE.url}${FAQ_PAGE.path}`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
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
