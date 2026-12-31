import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import Image from "next/image";
import { SITE } from "@/app/lib/site";
import instagram from "./assets/instagram.webp";
import tiktok from "./assets/tiktok.webp";
import youtube from "./assets/youtube.webp";
import { Places } from "./places";
import { SignupForm } from "./signup-form";
import styles from "./waitlist.module.css";

/* Lista de espera de la app que estamos haciendo, todavía sin nombre.
   Identidad propia (blanco, #0B0D12, grises, Geist): el header y el footer de
   Solund se ocultan desde waitlist.module.css. */

const geist = Geist({ subsets: ["latin"], display: "swap" });

const TITLE = "Your feeds can’t come in.";
const DESCRIPTION =
  "We’re building an iPhone app that blocks your feeds in the places you pick. Join the waitlist.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  /* Sin el nombre ni el Smart App Banner de Solund que pone el layout. */
  applicationName: null,
  itunes: null,
  alternates: { canonical: "/waitlist" },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    url: "/waitlist",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

/* Los íconos van por el orden en que avanzan hacia la zona. */
const FEEDS = [
  { id: "ig", src: instagram },
  { id: "tt", src: tiktok },
  { id: "yt", src: youtube },
] as const;

export default function Waitlist() {
  return (
    <div className={`${geist.className} ${styles.root}`}>
      <div className={styles.hero}>
        <div
          className={styles.map}
          role="img"
          aria-label="A map with a dark zone around the library. Instagram, TikTok and YouTube stay outside it."
        >
          <div className={styles.zone}>
            <span>
              The
              <br />
              library
            </span>
          </div>
          {FEEDS.map((f) => (
            <div key={f.id} className={`${styles.feed} ${styles[f.id]}`}>
              <Image src={f.src} alt="" sizes="64px" loading="eager" />
            </div>
          ))}
        </div>

        <div className={styles.intro}>
          <h1 className={styles.title}>
            Your feeds
            <br />
            can’t come in.
          </h1>
          <p className={styles.lede}>
            Mark a place on the map and your phone blocks them there. We’re
            building it for iPhone.
          </p>
          <div className={styles.join} id="join">
            <SignupForm />
          </div>
        </div>
      </div>

      <Places />

      <div className={styles.end}>
        <a className={styles.button} href="#join">
          Join the waitlist
        </a>
        <div className={styles.links}>
          <a href="/privacy#waitlist">Privacy</a>
          <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>
        </div>
      </div>
    </div>
  );
}
