import Link from "next/link";
import { SITE } from "@/app/lib/site";
import { FAQ_PAGE } from "@/app/lib/faq";
import { GUIDES, guidePath } from "@/app/lib/guides";
import { Wordmark } from "@/app/components/wordmark";

/* SEO 15/12: las guías se linkeaban solo desde la home y desde las otras
   guías. En el footer quedan a un clic de cualquier página (FAQ y legales
   incluidas), que es lo que más ayuda a que el buscador las encuentre y les
   dé peso. Salen del registro de `guides.ts`: una guía nueva aparece sola.
   El rótulo "Guides" es un `<p>`, no un heading, para no tocar la estructura
   de headings de cada página (regla 7 del playbook de SEO). */
export function SiteFooter() {
  return (
    <footer className="border-t border-faint/25">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-10 px-6 py-12 sm:px-10 lg:px-20">
        <nav aria-labelledby="footer-guides" className="text-sm">
          <p id="footer-guides" className="font-bold text-ink">
            Guides
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-3 text-muted">
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <Link
                  href={guidePath(g)}
                  className="transition-colors hover:text-ink"
                >
                  {g.linkLabel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <Wordmark className="text-base text-ink" />
            <p className="text-sm leading-relaxed text-muted">{SITE.tagline}</p>
          </div>

          <nav className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-muted">
            <Link href={FAQ_PAGE.path} className="transition-colors hover:text-ink">
              FAQ
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-ink">
              Terms of Use
            </Link>
            <a
              href={`mailto:${SITE.supportEmail}`}
              className="transition-colors hover:text-ink"
            >
              Support
            </a>
            <span className="text-muted">
              © {new Date().getFullYear()} {SITE.legalEntity}
            </span>
          </nav>
        </div>
      </div>
    </footer>
  );
}
