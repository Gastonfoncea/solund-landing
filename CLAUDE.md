@AGENTS.md

# Solund — landing (solund.app)

> **Leé primero `docs/pivot/ESTADO.md` del repo `solund-app`** (en el workspace: `../app/docs/pivot/ESTADO.md`). Hasta el 18/1/2027 conviven dos páginas: la home vende **Solund**, la app publicada, y no cambia; **`/waitlist`** es la lista de espera de la app nueva, con identidad propia (rama `feat/area-waitlist`, STE-253). "AREA" es la palabra que se comenta en los videos, no el nombre de la app.

Sitio de **Solund** (app iOS, App Store id6794460644): la landing en `/` y, sobre todo, **las páginas legales que usa la App Store**: `/privacy` y `/terms`. El paywall y la ficha de la app linkean a esas URLs (ver `AppLinks.swift` en `solund-app`); si dejan de resolver, Apple puede rechazar el binario. No las rompas ni las muevas.

- **Dominio:** `solund.app` (también `www.solund.app`).
- **Deploy:** proyecto `solund-landing` en Vercel con integración de GitHub: **cada push a `main` sale a producción**. No hay que correr `vercel` a mano. Probá con `npm run build` antes de pushear.
- **Textos legales:** salen de `app/lib/site.ts` y de las páginas en `app/(site)/privacy` y `app/(site)/terms`. Si la app cambia los datos que manda (p. ej. TelemetryDeck), la política se actualiza acá y Gastón edita App Privacy en App Store Connect.
- **Cómo se trabaja:** historial con commits directos a `main` (conventional, en castellano). Cambios grandes, en rama propia. Antes de tocar, `git status`: el checkout principal puede estar en una rama en curso de Gastón con cambios sin commitear.
- Mapa del workspace (app, distribution, landing) → `../CLAUDE.md`.
