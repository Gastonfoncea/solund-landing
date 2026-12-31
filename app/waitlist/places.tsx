"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import dmv from "./assets/dmv.jpg";
import grandma from "./assets/grandma.jpg";
import gym from "./assets/gym.jpg";
import instagram from "./assets/instagram.webp";
import library from "./assets/library.jpg";
import tiktok from "./assets/tiktok.webp";
import youtube from "./assets/youtube.webp";
import styles from "./waitlist.module.css";

const PLACES = [
  {
    id: "library",
    tab: "Library",
    lines: ["No Instagram", "in the library."],
    photo: library,
    position: "50% 100%",
    wide: "50% 56%",
    blocked: true,
  },
  {
    id: "gym",
    tab: "Gym",
    lines: ["No TikTok", "at the gym."],
    photo: gym,
    position: "60% 30%",
    wide: "60% 30%",
    blocked: true,
  },
  {
    id: "grandma",
    tab: "Grandma’s",
    lines: ["No YouTube", "at grandma’s."],
    photo: grandma,
    position: "50% 40%",
    wide: "50% 44%",
    blocked: true,
  },
  {
    id: "dmv",
    tab: "DMV",
    lines: ["The DMV?", "Go ahead."],
    photo: dmv,
    position: "50% 60%",
    wide: "50% 44%",
    blocked: false,
  },
] as const;

const APPS = [
  ["Instagram", instagram],
  ["TikTok", tiktok],
  ["YouTube", youtube],
] as const;

/** El relojito que iOS pone junto al nombre de una app bloqueada. */
function Hourglass() {
  return (
    <svg viewBox="0 0 10 12" width="9" height="11" aria-hidden="true">
      <path
        d="M1 .6h8M1 11.4h8M2 .6v2.2L5 6l3-3.200V.6M2 11.400V9.200L5 6l3 3.200v2.200"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function Places() {
  const [active, setActive] = useState(0);
  /* Una foto se pide recién cuando se la elige, y después queda montada. */
  const [seen, setSeen] = useState([0]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const place = PLACES[active];

  function select(i: number) {
    setActive(i);
    setSeen((s) => (s.includes(i) ? s : [...s, i]));
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const last = PLACES.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className={styles.places} aria-label="Places">
      {seen.map((i) => (
        <Image
          key={PLACES[i].id}
          src={PLACES[i].photo}
          alt=""
          fill
          sizes="100vw"
          className={styles.photo}
          style={
            {
              "--pos": PLACES[i].position,
              "--pos-wide": PLACES[i].wide,
              opacity: i === active ? 1 : 0,
            } as React.CSSProperties
          }
        />
      ))}

      <div
        className={styles.panel}
        id="place-panel"
        role="tabpanel"
        aria-labelledby={`tab-${place.id}`}
      >
        <div className={styles.top}>
          <h2>
            {place.lines[0]} <br />
            {place.lines[1]}
          </h2>
        </div>
        <ul className={styles.apps}>
          {APPS.map(([name, icon]) => (
            <li key={name} data-blocked={place.blocked}>
              <Image src={icon} alt="" sizes="64px" />
              <span>
                {place.blocked && <Hourglass />}
                {name}
                <span className={styles.srOnly}>
                  {place.blocked ? ", blocked" : ", open"}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.tabs} role="tablist" aria-label="Pick a place">
        {PLACES.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${p.id}`}
            aria-selected={i === active}
            aria-controls="place-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={onKeyDown}
          >
            <span>{p.tab}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
