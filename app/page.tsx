import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StoreButton } from "@/app/components/store-button";
import { Sun } from "@/app/components/sun";
import { FACTS } from "@/app/lib/facts";
import { FAQ_PAGE, homeFaq } from "@/app/lib/faq";
import { GUIDES, guidePath } from "@/app/lib/guides";
import { PRICING, SITE } from "@/app/lib/site";
import { homeJsonLd, serializeJsonLd } from "@/app/lib/structured-data";
import shieldShot from "@/app/shots/shield.png";

/* STE-152: título y descripción con la categoría ("app blocker") y la mañana.
   Canonical en www, que es donde sirve el sitio. */
export const metadata: Metadata = {
  title: { absolute: SITE.title },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    title: SITE.title,
    description: SITE.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
};

/* Dirección D, "Sol de póster" (Figma, página "Landing · Alternativas"):
   el ícono hecho página. Arriba es de noche y el sol sale del borde; al
   bajar, las bandas planas del ícono (brasa, naranja, durazno, crema) cuentan
   la mañana hasta el día. Todo es server component: el texto está en el HTML
   y se ve sin JavaScript y sin animación. */

/** Ancho y márgenes de todas las secciones (80 px a los lados en 1440). */
const WRAP = "mx-auto w-full max-w-[90rem] px-6 sm:px-10 lg:px-20";

/** Titular de sección: póster condensado. */
const H2 = "poster text-[clamp(3rem,6.7vw,6rem)] leading-[0.95] text-balance";

/** Titular de cada banda: el paso de la mañana. */
const BAND_H3 =
  "poster text-[clamp(3.4rem,7.5vw,6.75rem)] leading-[0.95] text-balance";

/** Texto corrido de las bandas (wdth 100). */
const BAND_BODY = "max-w-[30rem] text-[1.0625rem] leading-relaxed";

const SHIELD_ALT =
  "Solund’s block screen on iPhone: the Solund sun above the message “Instagram can wait.” and “Walk 30 steps.”";

/* STE-154: qué pregunta contesta cada guía, para la sección de links. */
const GUIDE_BLURBS: Record<(typeof GUIDES)[number]["slug"], string> = {
  "how-to-stop-scrolling-in-bed":
    "Six things that help, most of them free, and where an app fits.",
  "best-app-blockers-for-mornings":
    "Solund, Social Limits, MornDash, Brick, Opal, one sec and Screen Time, compared honestly.",
  "solund-vs-opal":
    "A full screen time app or an alarm that locks your apps. Which one you need.",
  "solund-vs-brick":
    "A physical blocker you tap or an app you walk to unlock. Price and trade-offs.",
};

const NEVER = [
  {
    title: "It never sees your screen.",
    body: "Screen Time hands the app opaque tokens, not content. Solund knows an app is blocked. It has no idea what's inside it.",
  },
  {
    title: "Your history stays on your phone.",
    body: "Alarms, streaks and your detailed history live in local storage on your device. No account, no sign-up.",
  },
  {
    title: "No trackers, no ads.",
    body: "No advertising ID, no data sold. RevenueCat processes your subscription; TelemetryDeck receives usage events, never the names of your blocked apps.",
  },
];

export default function Home() {
  const faq = homeFaq();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd()) }}
      />

      {/* ── Hero: la noche ───────────────────────────────────────
          En desktop, el sol del ícono sale enorme del borde inferior. En
          mobile, el primer viewport muestra la prueba: el shield real, sin
          marco (su fondo es el mismo #15100F de la página), con su sol. */}
      <section className="relative overflow-hidden bg-night">
        <div className={`${WRAP} pt-[5.5rem] text-center sm:pt-28 md:pt-36`}>
          <h1 className="poster mx-auto max-w-[11ch] text-[clamp(3.5rem,16vw,5.75rem)] leading-[0.92] text-cream text-balance md:max-w-[68.75rem] md:text-[clamp(5.5rem,10.3vw,9.25rem)] md:leading-[0.92]">
            The app blocker that gets you out of bed.
          </h1>

          <p className="mx-auto mt-4 max-w-[22rem] text-base leading-normal text-ink sm:max-w-[37.5rem] md:mt-7 md:text-xl md:leading-[1.5]">
            Solund keeps Instagram, TikTok and other distracting apps locked
            every morning until you get out of bed and walk. Your alarm turns
            off normally.
          </p>

          <div className="mt-5 flex flex-col items-center gap-2.5 sm:flex-row sm:justify-center sm:gap-5 md:mt-7">
            <StoreButton href={SITE.appStoreUrl} />
            <p className="text-[0.9rem] text-ink sm:text-[0.95rem]">
              {PRICING.trialDays} days free, then {PRICING.annual} a year.
            </p>
          </div>
        </div>

        {/* Mobile: el shield real, recortado entre el sol y el texto. */}
        <div className="relative mx-auto mt-1 aspect-[390/304] w-full max-w-[26rem] overflow-hidden md:hidden">
          <Image
            src={shieldShot}
            alt={SHIELD_ALT}
            sizes="(min-width: 768px) 1px, 100vw"
            className="absolute inset-x-0 top-0 h-auto w-full -translate-y-[27.5%]"
          />
        </div>

        {/* Desktop: medio sol, del tamaño del póster. Decorativo. */}
        <div className="relative mx-auto mt-4 hidden aspect-[2/1] w-[min(65rem,100%)] overflow-hidden md:block">
          <Sun className="absolute inset-x-0 top-0 aspect-square w-full" />
        </div>
      </section>

      {/* ── Cómo funciona: la mañana en tres bandas ──────────────
          Cada banda es un anillo del ícono, de afuera hacia adentro. El color
          de cada una sube sobre el de la anterior al scrollear (`.band`, en
          globals.css): es el único movimiento del sitio. */}
      <section id="how" aria-labelledby="how-title">
        {/* 1 · Brasa: suena. Texto en `ink` (4.6:1 sobre brasa). */}
        <div className="band bg-night text-ink">
          <div className="band-light bg-ember" aria-hidden="true" />
          <div
            className={`${WRAP} grid gap-x-12 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:py-44`}
          >
            <h2
              id="how-title"
              className="poster text-[1.75rem] leading-none md:col-start-1 md:row-start-1 md:text-[2.75rem]"
            >
              Three steps, once.
            </h2>
            {/* Decorativo: el sentido lo llevan el h3 y el texto. */}
            <p
              aria-hidden="true"
              className="numeral mt-6 text-[clamp(6.5rem,28vw,9rem)] whitespace-nowrap text-cream md:col-start-2 md:row-span-3 md:row-start-1 md:mt-0 md:self-center md:justify-self-end md:text-[clamp(8rem,17vw,15.5rem)]"
            >
              7:00
            </p>
            <h3
              className={`${BAND_H3} mt-6 md:col-start-1 md:row-start-2 md:mt-20`}
            >
              It rings.
            </h3>
            <p className={`${BAND_BODY} mt-5 md:col-start-1 md:row-start-3`}>
              Turn the alarm off like any other. Phone calls are never blocked.
              Everything else you picked is about to lock.
            </p>
          </div>
        </div>

        {/* 2 · Naranja: se cierran. El shield real, recortado a media altura
            y apoyado en el borde de la banda. En mobile ya se vio en el hero. */}
        <div className="band on-light bg-ember text-onsignal">
          <div className="band-light bg-signal" aria-hidden="true" />
          <div
            className={`${WRAP} grid gap-x-16 md:grid-cols-[minmax(0,1fr)_auto]`}
          >
            <div className="py-16 md:self-center md:py-24">
              <h3 className={BAND_H3}>Instagram can wait.</h3>
              <p className={`${BAND_BODY} mt-6`}>
                The apps you picked lock the moment it rings. Instagram,
                TikTok, whatever steals your first hour. They stay locked until
                you walk.
              </p>
            </div>
            <div className="relative mt-40 hidden aspect-[440/700] w-[clamp(17rem,30vw,27.5rem)] overflow-hidden rounded-t-[2.75rem] md:block lg:mr-10">
              <Image
                src={shieldShot}
                alt={SHIELD_ALT}
                sizes="(min-width: 1467px) 440px, (min-width: 768px) 30vw, 1px"
                className="absolute inset-x-0 top-0 h-auto w-full"
              />
            </div>
          </div>
        </div>

        {/* 3 · Durazno: caminás. El 30 gigante, cortado por el borde. */}
        <div className="band on-light bg-signal text-onsignal">
          <div className="band-light bg-peach" aria-hidden="true" />
          <div
            className={`${WRAP} grid items-center gap-x-12 py-14 md:grid-cols-2 md:py-32 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]`}
          >
            <p
              aria-hidden="true"
              className="numeral text-[clamp(13rem,60vw,15rem)] leading-[0.78] whitespace-nowrap md:col-start-2 md:row-start-1 md:text-[26vw] lg:text-[clamp(18rem,34vw,35rem)]"
            >
              30
            </p>
            <div className="mt-8 md:col-start-1 md:row-start-1 md:mt-0">
              <h3 className={BAND_H3}>Walk 30 steps.</h3>
              <p className={`${BAND_BODY} mt-6`}>
                Out of bed and down the hall. Your iPhone counts every step, and
                you choose 15, 30 or 50. Reach your number and every blocked app
                unlocks at once.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Solund at a glance (STE-154) ─────────────────────────
          El día: crema hasta el final. Los hechos en frases cortas y
          citables salen de `app/lib/facts.ts`, la misma fuente que
          `/llms.txt`. */}
      <section
        id="at-a-glance"
        className="band on-light scroll-mt-24 bg-peach text-night"
      >
        <div className="band-light bg-cream" aria-hidden="true" />
        <div
          className={`${WRAP} grid gap-10 py-20 md:py-40 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:gap-24`}
        >
          <div>
            <h2 className={H2}>Solund at a glance.</h2>
            <p className="mt-5 max-w-[22rem] text-lg leading-relaxed text-umber">
              Everything you need to decide, in one place.
            </p>
          </div>

          <dl className="border-b border-night/70">
            {FACTS.map(({ label, value }) => (
              <div
                key={label}
                className="grid gap-1.5 border-t border-night/70 py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8"
              >
                <dt className="font-display text-sm font-bold">{label}</dt>
                <dd className="text-[1.0625rem] leading-relaxed">{value}</dd>
              </div>
            ))}
            <div className="grid gap-1.5 border-t border-night/70 py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
              <dt className="font-display text-sm font-bold">App Store</dt>
              <dd className="text-[1.0625rem] leading-relaxed">
                <a
                  href={SITE.appStoreUrl}
                  className="underline decoration-night/40 underline-offset-4 transition-colors hover:decoration-night"
                >
                  Solund on the App Store
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* El resto del día, en crema. */}
      <div className="on-light bg-cream text-night">
        {/* ── Confianza ──────────────────────────────────────────
            Lo que Solund ve y lo que no, y una nota corta de quien la hace.
            Sin foto: la nota va sola, firmada. */}
        <section className={WRAP}>
          <div className="border-t border-night/70 pt-20 pb-24 md:pt-28 md:pb-32">
            <h2 className={`${H2} max-w-[15ch]`}>
              An app that blocks apps should be the last one you trust.
            </h2>
            <p className="mt-7 max-w-[36rem] text-lg leading-relaxed text-umber">
              So here is exactly what Solund can and cannot see. The long
              version is in the{" "}
              <Link
                href="/privacy"
                className="text-night underline decoration-night/40 underline-offset-4 transition-colors hover:decoration-night"
              >
                Privacy Policy
              </Link>
              .
            </p>

            <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
              {NEVER.map((item) => (
                <li key={item.title}>
                  <h3 className="poster text-[1.85rem] leading-[1.02]">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-umber">{item.body}</p>
                </li>
              ))}
            </ul>

            <figure className="mt-20 max-w-[52rem] md:mt-28">
              <blockquote className="text-[clamp(1.3rem,2.2vw,1.85rem)] leading-snug font-medium">
                <p>
                  &ldquo;I built Solund because my phone was the first thing I
                  touched every morning, and the first hour went with it.&rdquo;
                </p>
              </blockquote>
              <figcaption className="mt-4 text-[0.95rem] text-umber">
                {SITE.legalEntity}, who makes Solund
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── Precio ─────────────────────────────────────────── */}
        <section id="price" className={`${WRAP} scroll-mt-0`}>
          <div className="border-t border-night/70 pt-20 pb-24 md:pt-28 md:pb-32">
            <div className="grid items-end gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] xl:gap-12">
              <h2 className="poster text-[clamp(5.25rem,24vw,12rem)] leading-[0.85] xl:text-[min(13.5vw,13rem)] xl:whitespace-nowrap">
                {PRICING.trialDays} days free.
              </h2>
              <p className="max-w-[30rem] text-lg leading-relaxed text-umber xl:pb-3">
                Long enough to find out whether your mornings actually change.
                Cancel from the App Store before it ends and you pay nothing.
              </p>
            </div>

            <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
              <dl className="grid gap-10 md:col-span-2 md:grid-cols-2 md:gap-12">
                <div className="border-t border-night/70 pt-6">
                  <dt className="font-display font-bold">Annual</dt>
                  <dd className="numeral mt-3 text-[clamp(3.5rem,6.4vw,5.75rem)]">
                    {PRICING.annual}
                  </dd>
                  <dd className="mt-3 text-umber">
                    a year, after {PRICING.trialDays} days free
                  </dd>
                </div>
                <div className="border-t border-night/70 pt-6">
                  <dt className="font-display font-bold">Monthly</dt>
                  <dd className="numeral mt-3 text-[clamp(3.5rem,6.4vw,5.75rem)]">
                    {PRICING.monthly}
                  </dd>
                  <dd className="mt-3 text-umber">a month, no trial</dd>
                </div>
              </dl>

              <div className="border-t border-night/70 pt-6">
                <StoreButton href={SITE.appStoreUrl} />
                <p className="mt-5 text-sm leading-relaxed text-umber">
                  Prices shown in USD. What you actually pay is set by your App
                  Store region and appears in the app before you confirm.
                  Subscriptions renew automatically until cancelled. The details
                  are in the{" "}
                  <Link
                    href="/terms"
                    className="text-night underline decoration-night/40 underline-offset-4 transition-colors hover:decoration-night"
                  >
                    Terms of Use
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ corta (STE-152) ────────────────────────────────
            Las 5 preguntas con `onHome` de `app/lib/faq.ts`, con la respuesta
            corta. Son exactamente las del `FAQPage` de la home. Todas
            visibles, sin acordeón. Las 8 completas están en `/faq`. */}
        <section id="faq" className={`${WRAP} scroll-mt-24`}>
          <div className="border-t border-night/70 pt-20 pb-24 md:pt-28 md:pb-32">
            <h2 className={H2}>Questions, answered.</h2>
            <div className="mt-12 grid gap-x-20 md:mt-14 md:grid-cols-2">
              {faq.map(({ q, a }) => (
                <div key={q} className="border-t border-night/70 py-6">
                  <h3 className="poster text-[1.85rem] leading-[1.05]">{q}</h3>
                  <p className="mt-2.5 max-w-[36rem] leading-relaxed text-umber">
                    {a}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8">
              <Link
                href={FAQ_PAGE.path}
                className="font-display text-lg font-bold underline decoration-2 underline-offset-[6px] transition-colors hover:decoration-signal"
              >
                All questions
              </Link>
            </p>
          </div>
        </section>

        {/* ── Guías (STE-154) ────────────────────────────────────
            Links internos a las páginas por intención, así no quedan
            huérfanas y el buscador las encuentra desde la home. */}
        <section id="guides" className={`${WRAP} scroll-mt-24`}>
          <div className="border-t border-night/70 pt-20 pb-24 md:pt-28 md:pb-32">
            <h2 className={H2}>How Solund compares.</h2>
            <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-umber">
              Honest guides, including the options that aren&rsquo;t Solund.
            </p>
            <ul className="mt-12 border-b border-night/70">
              {GUIDES.map((g) => (
                <li key={g.slug} className="border-t border-night/70">
                  <Link
                    href={guidePath(g)}
                    className="group grid gap-x-12 gap-y-2 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] md:items-center md:py-7"
                  >
                    <span className="poster text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] underline decoration-2 underline-offset-[0.14em] transition-colors group-hover:decoration-signal">
                      {g.linkLabel}
                    </span>
                    <span className="leading-relaxed text-umber">
                      {GUIDE_BLURBS[g.slug]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Cierre: el día ─────────────────────────────────────
            El sol entero, por fin arriba. */}
        <section className={`${WRAP} pt-8 pb-24 text-center md:pb-32`}>
          <Sun className="mx-auto aspect-square w-[clamp(11rem,25vw,22.5rem)]" />
          <h2 className="poster mx-auto mt-10 text-[clamp(4rem,12vw,11.5rem)] leading-[0.9] text-balance">
            Up. The day is yours.
          </h2>
          <p className="mx-auto mt-7 max-w-[32rem] text-lg leading-relaxed text-umber">
            Solund is on the App Store for iPhone. {PRICING.trialDays} days free
            to see if your mornings change.
          </p>
          <StoreButton href={SITE.appStoreUrl} className="mt-10" />
        </section>
      </div>
    </>
  );
}
