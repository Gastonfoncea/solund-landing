import Link from "next/link";
import { Wordmark } from "@/app/components/wordmark";
import { FAQ_PAGE } from "@/app/lib/faq";
import { SITE } from "@/app/lib/site";

/* Va encima del primer bloque de cada página, que siempre es de noche (el
   hero de la home, la cabecera de `/faq`, guías y legales). En mobile quedan
   la marca y el CTA, como en el Figma D. */
export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-6 px-6 py-5 sm:px-10 lg:px-20">
        <Link
          href="/"
          className="text-[1.05rem] text-ink transition-opacity hover:opacity-80 sm:text-lg"
        >
          <Wordmark />
        </Link>

        <nav className="flex items-center gap-8 text-[0.95rem] text-muted">
          <Link
            href="/#how"
            className="hidden transition-colors hover:text-ink md:inline"
          >
            How it works
          </Link>
          <Link
            href="/#price"
            className="hidden transition-colors hover:text-ink md:inline"
          >
            Pricing
          </Link>
          <Link
            href={FAQ_PAGE.path}
            className="hidden transition-colors hover:text-ink md:inline"
          >
            FAQ
          </Link>
          <a
            href={SITE.appStoreUrl}
            className="rounded-[0.6rem] bg-signal px-4 py-2.5 text-sm font-bold text-onsignal transition-colors hover:bg-flare"
          >
            Get the app
          </a>
        </nav>
      </div>
    </header>
  );
}
