import { FAQ, FAQ_PAGE, homeFaq } from "@/app/lib/faq";
import { type Guide, guideUrl } from "@/app/lib/guides";
import { PRICING, SITE } from "@/app/lib/site";

/**
 * STE-152: JSON-LD de la home (`SoftwareApplication`, `Organization`,
 * `FAQPage`; STE-154 suma `WebSite`) en un solo `@graph`. El `FAQPage` de la
 * home es la FAQ corta que se ve en la home; las 8 largas van en `/faq`.
 *
 * - **Sin `aggregateRating`:** la app no tiene calificaciones que citar.
 * - **El trial va como componente de precio, no como oferta a $0.** Una oferta
 *   con `price: 0` la muestran los buscadores como "Free", y el precio se dice
 *   "7 days free", nunca "free" solo. Por eso el anual es una oferta de
 *   US$29.99 cuyo `priceSpecification` dice: 7 días a $0, y desde el día 7,
 *   US$29.99 por año.
 */
const price = (s: string) => s.replace("$", "");

const ORG_ID = `${SITE.url}/#organization`;
const APP_ID = `${SITE.url}/#app`;
const WEBSITE_ID = `${SITE.url}/#website`;

/** El mismo nodo `Organization` (mismo `@id`) en la home y en cada guía: así
 *  `author`/`publisher` de las guías resuelven aunque el buscador lea una sola
 *  página. */
function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: `${SITE.url}/apple-icon`,
    email: SITE.supportEmail,
    sameAs: [SITE.appStoreListingUrl, SITE.instagramUrl],
  };
}

/** STE-154: el sitio como entidad. Sin `SearchAction`: no hay buscador. */
function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    inLanguage: "en-US",
    publisher: { "@id": ORG_ID },
  };
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      websiteNode(),
      {
        "@type": "SoftwareApplication",
        "@id": APP_ID,
        name: SITE.name,
        description: SITE.description,
        operatingSystem: "iOS",
        applicationCategory: "LifestyleApplication",
        url: `${SITE.url}/`,
        installUrl: SITE.appStoreListingUrl,
        image: `${SITE.url}/opengraph-image`,
        publisher: { "@id": ORG_ID },
        offers: [
          {
            "@type": "Offer",
            name: "Annual",
            description: `${PRICING.trialDays} days free, then ${PRICING.annual}/year`,
            price: price(PRICING.annual),
            priceCurrency: "USD",
            url: SITE.appStoreListingUrl,
            availability: "https://schema.org/InStock",
            priceSpecification: [
              {
                "@type": "UnitPriceSpecification",
                name: `${PRICING.trialDays} days free`,
                price: "0",
                priceCurrency: "USD",
                billingDuration: `P${PRICING.trialDays}D`,
              },
              {
                "@type": "UnitPriceSpecification",
                name: "Annual subscription",
                price: price(PRICING.annual),
                priceCurrency: "USD",
                billingDuration: "P1Y",
                billingStart: PRICING.trialDays,
                unitCode: "DAY",
              },
            ],
          },
          {
            "@type": "Offer",
            name: "Monthly",
            description: `${PRICING.monthly}/month, no trial`,
            price: price(PRICING.monthly),
            priceCurrency: "USD",
            url: SITE.appStoreListingUrl,
            availability: "https://schema.org/InStock",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: price(PRICING.monthly),
              priceCurrency: "USD",
              billingDuration: "P1M",
            },
          },
        ],
      },
      /* La FAQ corta de la home: las mismas preguntas y respuestas que se
         ven en la página (`homeFaq()`), no las 8 largas de `/faq`. */
      faqPageNode(`${SITE.url}/#faq`, homeFaq()),
    ],
  };
}

/** Un `FAQPage` con las preguntas tal como se ven en la página. */
function faqPageNode(
  id: string,
  faq: ReadonlyArray<{ q: string; a: string }>,
  extra: Record<string, unknown> = {},
) {
  return {
    "@type": "FAQPage",
    "@id": id,
    ...extra,
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

/**
 * JSON-LD de `/faq`: el `FAQPage` con las 8 preguntas y sus respuestas largas
 * (las que se ven), con `publisher` = la `Organization`, y el
 * `BreadcrumbList` Home → FAQ. Mismo `@graph` que las guías.
 */
export function faqPageJsonLd() {
  const url = `${SITE.url}${FAQ_PAGE.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      websiteNode(),
      faqPageNode(`${url}#faq`, FAQ, {
        url,
        name: FAQ_PAGE.name,
        inLanguage: "en-US",
        isPartOf: { "@id": WEBSITE_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        publisher: { "@id": ORG_ID },
      }),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE.url}/`,
          },
          { "@type": "ListItem", position: 2, name: FAQ_PAGE.name, item: url },
        ],
      },
    ],
  };
}

/**
 * STE-154: JSON-LD de una guía en un `@graph`: `WebPage` + `Article` (con
 * fechas y autor/publisher = la `Organization`), `BreadcrumbList` (Home → la
 * guía) y, si la página tiene FAQ visible, `FAQPage` con las mismas preguntas.
 */
export function guideJsonLd(
  guide: Guide,
  faq: ReadonlyArray<{ q: string; a: string }>,
) {
  const url = guideUrl(guide);
  const graph: Record<string, unknown>[] = [
    organizationNode(),
    websiteNode(),
    {
      "@type": "WebPage",
      "@id": url,
      url,
      name: guide.title,
      description: guide.description,
      inLanguage: "en-US",
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      datePublished: guide.datePublished,
      dateModified: guide.dateModified,
    },
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: guide.h1,
      description: guide.description,
      inLanguage: "en-US",
      mainEntityOfPage: { "@id": url },
      datePublished: guide.datePublished,
      dateModified: guide.dateModified,
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      image: `${SITE.url}/opengraph-image`,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE.url}/`,
        },
        { "@type": "ListItem", position: 2, name: guide.h1, item: url },
      ],
    },
  ];

  if (faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/** Serializa para un `<script>`: escapa `<` como pide la guía de JSON-LD de
 *  Next, para que ningún texto pueda cerrar el tag. */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
