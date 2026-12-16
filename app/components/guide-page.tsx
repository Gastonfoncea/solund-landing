import Link from "next/link";
import type { ReactNode } from "react";
import {
  type Guide,
  GUIDES,
  formatDate,
  guidePath,
} from "@/app/lib/guides";
import { PRICING, SITE, appStoreUrlFor } from "@/app/lib/site";
import { guideJsonLd, serializeJsonLd } from "@/app/lib/structured-data";

/**
 * STE-154: la plantilla de las páginas por intención. Mismo molde de lectura
 * que `legal-page.tsx` (columna angosta, jerarquía marcada), con el orden que
 * pide la card:
 *
 * 1. H1 y una respuesta corta de 2–3 oraciones que una IA pueda citar textual;
 * 2. "Last updated" visible (la misma fecha que `dateModified` del JSON-LD);
 * 3. el detalle (`children`: secciones con H2/H3, tablas);
 * 4. la FAQ visible, que es también el `FAQPage` del JSON-LD;
 * 5. el CTA al App Store con el `ct` de la página y links a las otras guías.
 *
 * Todo es server component: el texto sale en el HTML estático.
 */
export function GuidePage({
  guide,
  answer,
  faq,
  children,
}: {
  guide: Guide;
  answer: ReactNode;
  faq: ReadonlyArray<{ q: string; a: string }>;
  children: ReactNode;
}) {
  const related = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <article className="mx-auto max-w-3xl px-6 pt-32 pb-24 sm:px-10 sm:pt-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(guideJsonLd(guide, faq)),
        }}
      />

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
            {guide.h1}
          </li>
        </ol>
      </nav>

      <header className="mt-8 border-b border-faint/25 pb-10">
        <h1 className="font-display text-[clamp(2.1rem,5.5vw,3.4rem)] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance">
          {guide.h1}
        </h1>

        <div className="mt-8 border-l-2 border-signal pl-5">
          <p className="text-[0.7rem] font-bold tracking-[0.14em] text-signal uppercase">
            The short answer
          </p>
          <p className="mt-2 text-lg leading-relaxed text-ink">{answer}</p>
        </div>

        {/* CTA de arriba (STE-154): mismo `ct` que el de abajo, para que App
            Store Connect sume las descargas de la página en una sola cifra. */}
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={appStoreUrlFor(guide.ct)}
            className="inline-flex items-center rounded-full bg-signal px-6 py-3 text-sm font-bold text-onsignal transition-transform duration-200 ease-[var(--ease-out-swift)] hover:scale-[1.03]"
          >
            Get Solund on the App Store
          </a>
          <span className="text-sm text-muted">
            iPhone · {PRICING.trialDays} days free, then {PRICING.annual}/year
          </span>
        </div>

        <p className="mt-8 text-sm text-muted">
          Last updated{" "}
          <time dateTime={guide.dateModified}>
            {formatDate(guide.dateModified)}
          </time>{" "}
          ·{" "}
          {guide.author
            ? `Written by ${guide.author}, who makes ${SITE.name}`
            : `Written by the team that makes ${SITE.name}`}
        </p>
      </header>

      <div className="mt-14 space-y-14">{children}</div>

      {faq.length > 0 && (
        <section id="faq" className="mt-16 scroll-mt-24">
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] sm:text-[1.7rem]">
            Frequently asked questions
          </h2>
          <dl className="mt-8 space-y-9">
            {faq.map(({ q, a }) => (
              <div key={q}>
                <dt className="font-display text-lg font-extrabold tracking-[-0.015em]">
                  {q}
                </dt>
                <dd className="mt-2.5 text-[0.975rem] leading-[1.75] text-muted">
                  {a}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <aside className="mt-16 rounded-3xl border border-signal/30 bg-surface/50 px-6 py-9 sm:px-10">
        <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-balance">
          Get out of bed before the feed gets you.
        </h2>
        <p className="mt-4 max-w-[52ch] text-[0.975rem] leading-relaxed text-muted">
          {SITE.name} locks the apps you choose when your alarm rings and opens
          them again after you walk. iPhone only. {PRICING.trialDays} days free,
          then {PRICING.annual} a year.
        </p>
        <a
          href={appStoreUrlFor(guide.ct)}
          className="mt-7 inline-flex items-center rounded-full bg-signal px-7 py-3.5 text-sm font-bold text-onsignal transition-transform duration-200 ease-[var(--ease-out-swift)] hover:scale-[1.03]"
        >
          Download on the App Store
        </a>
      </aside>

      <nav aria-label="More guides" className="mt-16 border-t border-faint/25 pt-10">
        <h2 className="font-display text-lg font-extrabold tracking-[-0.015em]">
          More guides
        </h2>
        <ul className="mt-5 space-y-3 text-[0.975rem]">
          {related.map((g) => (
            <li key={g.slug}>
              <Link
                href={guidePath(g)}
                className="text-ink underline decoration-faint underline-offset-4 transition-colors hover:decoration-signal"
              >
                {g.linkLabel}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}

/** Una sección con H2. `id` para poder linkearla. */
export function GuideSection({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={id ? "scroll-mt-24" : undefined}>
      <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-balance sm:text-[1.7rem]">
        {title}
      </h2>
      <div className="mt-5 space-y-5 text-[1.0125rem] leading-[1.75] text-muted">
        {children}
      </div>
    </section>
  );
}

/** Un bloque con H3 dentro de una sección. */
export function GuideSub({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="pt-2">
      <h3 className="font-display text-lg font-extrabold tracking-[-0.015em] text-ink sm:text-xl">
        {title}
      </h3>
      <div className="mt-3 space-y-4">{children}</div>
    </div>
  );
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="border-l border-signal/30 pl-5">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Énfasis en el color de texto principal (el cuerpo va en `muted`). */
export function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>;
}

/** Link externo a una fuente: abre en otra pestaña y no pasa referrer. */
export function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-ink underline decoration-faint underline-offset-4 transition-colors hover:decoration-signal"
    >
      {children}
    </a>
  );
}

export function InternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="text-ink underline decoration-faint underline-offset-4 transition-colors hover:decoration-signal"
    >
      {children}
    </Link>
  );
}

/**
 * Tabla comparativa. En mobile no achica el texto hasta volverlo ilegible: si
 * la tabla es ancha (`minWidth`), se desplaza en horizontal DENTRO de su caja
 * (la página no) y la primera columna queda fija. La primera columna es el
 * encabezado de fila (`th scope="row"`), que es lo que leen los lectores de
 * pantalla y los buscadores para entender cada fila. El caption va fuera de la
 * caja que se desplaza, para que no quede cortado en pantallas chicas.
 */
export function CompareTable({
  caption,
  columns,
  rows,
  minWidth,
}: {
  caption: string;
  columns: string[];
  rows: { label: string; cells: ReactNode[] }[];
  /** Solo para tablas de 4+ columnas que no entran en un teléfono. */
  minWidth?: string;
}) {
  const scrolls = Boolean(minWidth);
  const sticky = scrolls ? "sticky left-0 z-10 bg-night" : "";

  return (
    <figure>
      <figcaption className="pb-3 text-sm text-muted">
        {caption}
        {scrolls && <span className="sm:hidden"> Swipe the table sideways to see every column.</span>}
      </figcaption>
      <div className={scrolls ? "-mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0" : ""}>
        <table
          className="w-full border-collapse text-left text-[0.85rem] leading-relaxed sm:text-[0.9rem]"
          style={minWidth ? { minWidth } : undefined}
        >
          <thead>
            <tr className="border-b border-faint/40">
              {columns.map((c, i) => (
                <th
                  key={c || i}
                  scope="col"
                  className={`py-3 pr-3 align-bottom font-display text-[0.9rem] font-extrabold tracking-[-0.01em] sm:pr-4 sm:text-[0.95rem] ${
                    i === 0 ? `text-muted ${sticky}` : "text-ink"
                  }`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-faint/20 align-top">
                <th
                  scope="row"
                  className={`py-3.5 pr-3 font-semibold text-ink sm:pr-4 ${sticky}`}
                >
                  {row.label}
                </th>
                {row.cells.map((cell, i) => (
                  <td key={i} className="py-3.5 pr-3 text-muted sm:pr-4">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
