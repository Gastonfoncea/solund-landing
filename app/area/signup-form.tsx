"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { normalizarEmail } from "@/app/lib/waitlist";
import styles from "./area.module.css";

type Estado = "inicial" | "enviando" | "listo" | "invalido" | "error";

const MENSAJES: Partial<Record<Estado, string>> = {
  invalido: "That email doesn’t look right. Check it and try again.",
  error: "We couldn’t save your email. Please try again.",
};

const nada = () => () => {};

export function SignupForm() {
  const [estado, setEstado] = useState<Estado>("inicial");
  const input = useRef<HTMLInputElement>(null);
  const listo = useRef<HTMLParagraphElement>(null);
  /* Antes de hidratar el botón no envía: un envío nativo no llegaría. */
  const hidratado = useSyncExternalStore(
    nada,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (estado === "listo") listo.current?.focus();
    if (estado === "invalido") input.current?.focus();
  }, [estado]);

  async function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (estado === "enviando") return;
    const datos = new FormData(evento.currentTarget);
    const email = String(datos.get("email") ?? "");
    if (!normalizarEmail(email)) {
      setEstado("invalido");
      input.current?.focus();
      return;
    }
    setEstado("enviando");
    try {
      const res = await fetch("/area/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email,
          hp: datos.get("hp"),
          from: new URLSearchParams(window.location.search).get("from"),
        }),
        signal: AbortSignal.timeout?.(15000),
      });
      const cuerpo = await res.json();
      if (res.ok && cuerpo.ok === true) setEstado("listo");
      else setEstado(cuerpo.error === "email" ? "invalido" : "error");
    } catch {
      setEstado("error");
    }
  }

  return (
    <>
      {estado !== "listo" && (
        <form
          className={styles.form}
          method="post"
          onSubmit={enviar}
          noValidate
        >
          <label htmlFor="email" className={styles.srOnly}>
            Email address
          </label>
          <input
            ref={input}
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            placeholder="Your email"
            maxLength={254}
            required
            aria-invalid={estado === "invalido"}
            aria-describedby="signup-status"
            onChange={() => {
              if (estado === "invalido" || estado === "error") {
                setEstado("inicial");
              }
            }}
          />
          {/* Campo trampa: fuera de la vista y del orden de foco. */}
          <div className={styles.trap} aria-hidden="true">
            <input type="text" name="hp" tabIndex={-1} autoComplete="off" />
          </div>
          <button type="submit" disabled={!hidratado}>
            {estado === "enviando" ? "Sending…" : "Join the waitlist"}
          </button>
        </form>
      )}

      {/* Siempre en el DOM, para que el lector de pantalla anuncie el cambio. */}
      <div id="signup-status" aria-live="polite">
        {estado === "listo" ? (
          <p ref={listo} tabIndex={-1} className={styles.done}>
            <strong>You’re on the list.</strong>
            We’ll email you when you can try Area.
          </p>
        ) : (
          <p
            className={MENSAJES[estado] ? styles.problem : styles.note}
          >
            {estado === "enviando" && (
              <span className={styles.srOnly}>Sending your email.</span>
            )}
            {MENSAJES[estado] ?? (
              <>
                Only for news about Area.{" "}
                <a href="/privacy#area-waitlist">Privacy</a>
              </>
            )}
          </p>
        )}
      </div>
    </>
  );
}
