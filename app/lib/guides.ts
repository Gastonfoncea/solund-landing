import type { Metadata } from "next";
import { SITE } from "@/app/lib/site";

/**
 * STE-154: las páginas por intención ("guides"). Un solo registro para el
 * sitemap, los links de la home, `llms.txt`, la metadata y el JSON-LD de cada
 * página, así una página nueva se agrega en un lugar.
 *
 * - `title` es el `<title>` (el layout le suma " — Solund"); `h1` es el
 *   encabezado visible. Pueden diferir: el título busca la consulta, el H1 se
 *   lee.
 * - `ct` es el parámetro de campaña del link al App Store de esa página.
 * - Las fechas van en ISO (`AAAA-MM-DD`). `dateModified` se actualiza cada vez
 *   que cambia el texto o un dato de la competencia; es la fecha que se ve
 *   como "Last updated" y la que va al JSON-LD y al sitemap.
 *
 * Todo texto público lo aprueba Gastón. Lo que se dice de otras apps sale de
 * su ficha del App Store o su web oficial, con la fuente y la fecha en el PR
 * de STE-154.
 */
export type Guide = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  /** Texto corto para listas de links (home, otras guías, llms.txt). */
  linkLabel: string;
  ct: string;
  /** Quién firma la guía en el "Written by". Sin esto, la firma es del
   *  equipo. Las guías en primera persona van con el nombre de Gastón. */
  author?: string;
  datePublished: string;
  dateModified: string;
};

export const GUIDES = [
  {
    slug: "how-to-stop-scrolling-in-bed",
    title: "How to Stop Scrolling in Bed: 6 Things That Help",
    h1: "How to stop scrolling in bed",
    description:
      "Practical ways to stop scrolling in bed in the morning: charge your phone outside the bedroom, use a separate alarm, set Screen Time Downtime, or use an app blocker.",
    linkLabel: "How to stop scrolling in bed",
    ct: "web-bed",
    datePublished: "2026-12-04",
    dateModified: "2026-12-04",
  },
  {
    slug: "best-app-blockers-for-mornings",
    title: "Best App Blockers for Mornings in 2026",
    h1: "The best app blockers for mornings",
    description:
      "An honest comparison of app blockers for your mornings: Solund, Social Limits, MornDash, Brick, Opal, one sec and Apple’s Screen Time. How each one starts, unlocks and what it costs.",
    linkLabel: "Best app blockers for mornings",
    ct: "web-list",
    datePublished: "2026-12-04",
    dateModified: "2026-12-04",
  },
  {
    slug: "solund-vs-opal",
    title: "Solund vs Opal: Which App Blocker Is Right for You?",
    h1: "Solund vs Opal",
    description:
      "Solund vs Opal compared: features, how apps unlock, platforms and price. Opal is a full screen time app; Solund locks your apps every morning until you get out of bed.",
    linkLabel: "Solund vs Opal",
    ct: "web-opal",
    datePublished: "2026-12-04",
    dateModified: "2026-12-04",
  },
  {
    slug: "solund-vs-brick",
    title: "Solund vs Brick: App Blocker vs Physical Phone Blocker",
    h1: "Solund vs Brick",
    description:
      "Solund vs Brick compared: a physical device you tap to block apps vs an alarm that locks your apps until you walk. How each unlocks, what it costs and who each is for.",
    linkLabel: "Solund vs Brick",
    ct: "web-brick",
    datePublished: "2026-12-04",
    dateModified: "2026-12-04",
  },
  {
    slug: "how-to-block-apps-on-iphone",
    title: "How to Block Apps on iPhone (Free and Paid Ways)",
    h1: "How to block apps on iPhone",
    description:
      "Block Instagram, TikTok or any app on iPhone for free with Screen Time, step by step for iOS 27 and iOS 26. Plus why limits stop working and when an app blocker helps.",
    linkLabel: "How to block apps on iPhone",
    ct: "web-block-iphone",
    author: "Gastón Foncea",
    datePublished: "2026-12-16",
    dateModified: "2026-12-16",
  },
  {
    slug: "how-to-stop-doomscrolling",
    title: "How to Stop Doomscrolling: What Actually Works",
    h1: "How to stop doomscrolling",
    description:
      "Why doomscrolling is so hard to stop and what helps, with the research behind it: limits set in advance, a pause before the app, grayscale, batched notifications and more.",
    linkLabel: "How to stop doomscrolling",
    ct: "web-doomscroll",
    author: "Gastón Foncea",
    datePublished: "2026-12-16",
    dateModified: "2026-12-16",
  },
] as const satisfies ReadonlyArray<Guide>;

export type GuideSlug = (typeof GUIDES)[number]["slug"];

export function getGuide(slug: GuideSlug): Guide {
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) throw new Error(`Unknown guide: ${slug}`);
  return guide;
}

export const guidePath = (g: Guide) => `/${g.slug}`;
export const guideUrl = (g: Guide) => `${SITE.url}/${g.slug}`;

/** "2026-12-04" → "December 4, 2026", sin depender de la zona horaria del
 *  servidor (un `new Date("2026-12-04")` es medianoche UTC y en la VPS podía
 *  mostrar el día anterior). */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** La imagen para compartir del sitio (`app/opengraph-image.tsx` y
 *  `twitter-image.tsx`). En una ruta hija que redefine `openGraph`, Next deja
 *  de heredar la imagen del segmento raíz, así que se declara explícita. */
const SHARE_IMAGE = {
  width: 1200,
  height: 630,
  alt: "Solund: the app blocker that gets you out of bed. Walk to unlock your apps.",
};

/** Metadata de una guía: título, descripción, canonical y Open Graph propios.
 *  `openGraph` se define entero porque Next lo pisa en forma superficial (no
 *  hereda `siteName` ni `locale` del layout si la página lo redefine). */
export function guideMetadata(g: Guide): Metadata {
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: guidePath(g) },
    openGraph: {
      type: "article",
      siteName: SITE.name,
      locale: "en_US",
      title: g.title,
      description: g.description,
      url: guidePath(g),
      publishedTime: g.datePublished,
      modifiedTime: g.dateModified,
      images: [{ url: "/opengraph-image", ...SHARE_IMAGE }],
    },
    twitter: {
      card: "summary_large_image",
      title: g.title,
      description: g.description,
      images: [{ url: "/twitter-image", ...SHARE_IMAGE }],
    },
  };
}
