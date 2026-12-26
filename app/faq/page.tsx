import type { Metadata } from "next";
import Link from "next/link";
import { StoreButton } from "@/app/components/store-button";
import { FAQ, FAQ_PAGE } from "@/app/lib/faq";
import { SHARE_IMAGE } from "@/app/lib/guides";
import { PRICING, SITE, appStoreUrlFor } from "@/app/lib/site";
import { faqPageJsonLd, serializeJsonLd } from "@/app/lib/structured-data";

/* Todas las preguntas, con la respuesta larga. La home muestra 5 cortas y
   linkea acá ("All questions"). Las dos FAQ salen de `app/lib/faq.ts`, y el
   `FAQPage` de cada página marca lo que esa página muestra. */
const TITLE = "Solund FAQ: How the Morning App Blocker Works";
const DESCRIPTION =
  "How Solund works: the alarm, how you unlock your apps by walking, the emergency unlock, which apps you can block, price and Android. Every answer in one place.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: FAQ_PAGE.path },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    url: FAQ_PAGE.path,
    /* SEO 15/12: al redefinir `openGraph`, `/faq` perdía la imagen para
       compartir (no salían `og:image` ni `twitter:image`). */
    images: [{ url: "/opengraph-image", ...SHARE_IMAGE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/twitter-image", ...SHARE_IMAGE }],
  },
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqPageJsonLd()) }}
      />

      {/* La cabecera es de noche, como el hero de la home: el header va
          encima y es claro. */}
      <header className="bg-night">
        <div className="mx-auto max-w-[90rem] px-6 pt-28 pb-16 sm:px-10 md:pt-40 md:pb-24 lg:px-20">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-faint">
                /
              </li>
              <li aria-current="page" className="text-ink/80">
                FAQ
              </li>
            </ol>
          </nav>
          <h1 className="poster mt-6 text-[clamp(3.75rem,13vw,9.25rem)] leading-[0.92] text-cream">
            {FAQ_PAGE.name}
          </h1>
          <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-ink">
            How Solund works, from the alarm to the last step. Can&rsquo;t find
            your question? Write to{" "}
            <a
              href={`mailto:${SITE.supportEmail}`}
              className="underline decoration-faint underline-offset-4 transition-colors hover:decoration-signal"
            >
              {SITE.supportEmail}
            </a>
            .
          </p>
        </div>
      </header>

      <div className="on-light bg-cream text-night">
        <div className="mx-auto max-w-[90rem] px-6 pt-16 pb-24 sm:px-10 md:pt-24 md:pb-32 lg:px-20">
          {/* Todas visibles, sin acordeón: lo que se lee es lo que marca el
              JSON-LD. */}
          <div className="border-b border-night/70">
            {FAQ.map(({ q, a }) => (
              <section
                key={q}
                className="grid gap-x-16 gap-y-3 border-t border-night/70 py-8 md:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] md:py-10"
              >
                <h2 className="poster text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.02]">
                  {q}
                </h2>
                <p className="max-w-[40rem] text-[1.0625rem] leading-relaxed text-umber md:pt-1">
                  {a}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6 md:mt-20">
            <StoreButton href={appStoreUrlFor(FAQ_PAGE.ct)} />
            <p className="text-[0.95rem] text-umber">
              iPhone only. {PRICING.trialDays} days free, then {PRICING.annual}{" "}
              a year.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
