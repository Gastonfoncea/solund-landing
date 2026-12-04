import Link from "next/link";
import { SITE } from "@/app/lib/site";
import { FAQ_PAGE } from "@/app/lib/faq";
import { Wordmark } from "@/app/components/wordmark";

export function SiteFooter() {
  return (
    <footer className="border-t border-faint/25">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-8 px-6 py-12 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-20">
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
    </footer>
  );
}
