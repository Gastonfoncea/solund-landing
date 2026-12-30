import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import Image from "next/image";
import { SITE } from "@/app/lib/site";
import styles from "./area.module.css";
import apps from "./assets/apps.webp";
import area from "./assets/area.webp";
import no from "./assets/no.webp";
import screen from "./assets/screen.webp";
import scrolling from "./assets/scrolling.webp";
import { SignupForm } from "./signup-form";

/* Lista de espera de AREA. Identidad propia (blanco, #0B0D12, grises, Geist):
   el header y el footer de Solund se ocultan desde area.module.css. */

const geist = Geist({ subsets: ["latin"], display: "swap" });

const TITLE = "Area: an app to help you scroll less";
const DESCRIPTION =
  "We’re building an app that closes your feeds in the places you choose. Join the waitlist.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  applicationName: "Area",
  /* Sin el Smart App Banner de Solund que pone el layout. */
  itunes: null,
  alternates: { canonical: "/area" },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "Area",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    url: "/area",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

/* Cada capa va donde estaba en el render original (lienzo de 780x1169).
   El orden del DOM es el de apilado; el de caída lo dan los delays. */
const LAYERS = [
  { id: "apps", src: apps, x: 156, y: 988 },
  { id: "area", src: area, x: 73, y: 664 },
  { id: "scrolling", src: scrolling, x: 83, y: 476 },
  { id: "no", src: no, x: 0, y: 0 },
] as const;

const STEPS = [
  ["Mark your places.", "Home, the library, the office, the gym."],
  [
    "Give each one a rule.",
    "No scrolling, a time limit, or hours when it’s closed.",
  ],
  [
    "Go about your day.",
    "When you get to a place, your phone will close the feeds you picked.",
  ],
] as const;

export default function Area() {
  return (
    <div className={`${geist.className} ${styles.root}`}>
      <div className={styles.hero}>
        <div className={styles.head}>
          <p className={styles.wordmark}>Area</p>
          <h1 className={styles.title}>
            <span>Pick the places</span> where scrolling stops.
          </h1>
          <p className={styles.lede}>
            <strong>We’re building it.</strong> Leave your email to hear when
            you can try it.
          </p>
        </div>

        <div className={styles.stage}>
          <div
            className={styles.letters}
            role="img"
            aria-label="No scrolling area, in large white letters falling into place"
          >
            {LAYERS.map((l) => (
              <Image
                key={l.id}
                src={l.src}
                alt=""
                className={`${styles.layer} ${styles[l.id]}`}
                style={{
                  left: `${(l.x / 780) * 100}%`,
                  top: `${(l.y / 1169) * 100}%`,
                  width: `${(l.src.width / 780) * 100}%`,
                }}
                sizes="(min-width: 900px) 420px, 240px"
                loading="eager"
                fetchPriority={l.id === "no" ? "high" : "auto"}
              />
            ))}
          </div>
        </div>

        <div className={styles.join} id="join">
          <SignupForm />
        </div>
      </div>

      <section className={styles.how} aria-labelledby="how">
        <h2 id="how">How it will work</h2>
        <ol>
          {STEPS.map(([title, body]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.screen}>
        <figure>
          <Image
            src={screen}
            alt="Design of the Area home screen. It reads: You’re at the Library. No scrolling until you leave. Below, three apps closed and a list of saved places."
            className={styles.phone}
            sizes="(min-width: 400px) 320px, 80vw"
          />
          <figcaption>A design preview. The app is still being built.</figcaption>
        </figure>
      </section>

      <section className={styles.end}>
        <p>
          The waitlist keeps your email, the date, your country and which link
          brought you here. Nothing else goes on the list.
        </p>
        <a className={styles.again} href="#join">
          Join the waitlist
        </a>
        <div className={styles.links}>
          <a href="/privacy#area-waitlist">Privacy</a>
          <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>
        </div>
      </section>
    </div>
  );
}
