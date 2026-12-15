import type { Metadata } from "next";
import Link from "next/link";
import { FAQ_PAGE } from "@/app/lib/faq";
import { GUIDES, guidePath } from "@/app/lib/guides";

/* SEO 15/12: el 404 de Next salía con dos `<title>` (el suyo y el de la home)
   y sin ningún link. Este responde 404 (Next ya le pone `noindex`) y manda a
   la home, a la FAQ y a las guías, así una URL vieja o mal escrita no es un
   callejón. */
export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="bg-night">
      <div className="mx-auto max-w-3xl px-6 pt-36 pb-24 sm:px-10 sm:pt-44">
        <h1 className="font-display text-[clamp(2.2rem,5.5vw,3.4rem)] leading-[1.02] font-extrabold tracking-[-0.035em]">
          This page doesn’t exist.
        </h1>
        <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-muted">
          The link may be old or mistyped. Here’s where to go instead.
        </p>

        <ul className="mt-10 space-y-3 text-[0.975rem]">
          <li>
            <Link
              href="/"
              className="text-ink underline decoration-faint underline-offset-4 transition-colors hover:decoration-signal"
            >
              Solund home
            </Link>
          </li>
          <li>
            <Link
              href={FAQ_PAGE.path}
              className="text-ink underline decoration-faint underline-offset-4 transition-colors hover:decoration-signal"
            >
              FAQ
            </Link>
          </li>
          {GUIDES.map((g) => (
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
      </div>
    </section>
  );
}
