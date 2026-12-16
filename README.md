# solund-landing

Sitio de [Solund](https://solund.app) — la landing y, sobre todo, las páginas
legales que App Store Review exige para publicar la app iOS.

## Por qué existe

El paywall de la app linkea a `/privacy` y `/terms` (ver `AppLinks.swift` en el
repo de iOS). Apple rechaza el binario si esas URLs no resuelven, así que este
sitio es un bloqueante de lanzamiento, no un extra de marketing.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · Tailwind CSS 4 · TypeScript.
Todas las rutas son estáticas — no hay backend ni base de datos.

| Ruta | Qué es |
| --- | --- |
| `/` | Landing (dirección D, "Sol de póster") |
| `/faq` | Las 8 preguntas con la respuesta larga. La home muestra 5 cortas; las dos salen de `app/lib/faq.ts` |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Use |
| `/how-to-stop-scrolling-in-bed`, `/best-app-blockers-for-mornings`, `/solund-vs-opal`, `/solund-vs-brick` | Guías por intención (STE-154). Registro en `app/lib/guides.ts`, plantilla en `app/components/guide-page.tsx` |
| `/llms.txt` | Resumen para agentes; sale de `app/lib/facts.ts` y del registro de guías |
| `/<clave>.txt` | Clave de IndexNow (`public/`). `.github/workflows/indexnow.yml` corre `scripts/indexnow.mjs` después de cada deploy de producción y le avisa a Bing qué URLs del sitemap hay |
| 404 | `app/not-found.tsx`: no se indexa y linkea a la home, la FAQ y las guías |

Los hechos de "Solund at a glance" (home) y de `/llms.txt` salen de
`app/lib/facts.ts`. Lo que las guías dicen de otras apps tiene fuente y fecha
en el PR de STE-154: al tocar un dato, actualizar `dateModified` en
`app/lib/guides.ts`.

Cómo se trabaja el SEO, AEO y GEO del sitio (reglas, rutina, plan y cómo se
agrega una guía): `distribution/usa/seo/PLAYBOOK.md` en `solund-distribution`.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # prerenderiza todas las rutas
```

## Antes de publicar

Los textos legales salen de `app/lib/site.ts`. Hay dos campos que **hay que
confirmar**, porque los documentos los citan:

- `legalEntity` — quién responde legalmente por la app
- `jurisdiction` — ley aplicable de los términos

Los textos son un borrador informado, escrito contra lo que la app realmente
hace: sin cuentas, sin analytics, sin backend propio, y RevenueCat como único
destino de red. No son asesoramiento legal — conviene que los lea alguien del
rubro antes del submit.

## Design system

Sale entero de la app iOS, no al revés:

- **Color** — los tokens de `app/globals.css` son los mismos que
  `steptime/DesignSystem/Theme.swift`, más los dos anillos del ícono
  (`peach` #FFB870 y `cream` #FFF3E2). La home es el ícono hecho página: de
  la noche (`night`) a las bandas brasa → naranja → durazno y el día en crema.
  El naranja se gasta solo en esas bandas, en el sol y en el CTA. Sobre crema,
  el texto secundario es `umber` (`muted` no llega a AA ahí).
- **Sol** — `app/components/sun.tsx` es la geometría exacta del ícono de la
  app (12 rayos en gota y tres discos), exportada del Figma. Va en la marca, en
  el hero (desktop) y en el cierre; `icon.svg` y `apple-icon` usan el mismo
  dibujo.
- **Tipografía** — una sola familia, Archivo, porque la app es toda SF Pro y la
  jerarquía la hacen el peso y el ancho. Es variable en `wght` y `wdth`:
  `.poster` (wdth 62 / 900) para titulares de póster, `.numeral` (wdth 125 /
  900) para los numerales héroe de `MissionView` y wdth 100 para el texto.
  `.font-display` (wdth 112) queda para guías y legales.
- **Movimiento** — uno solo: al scrollear, el color de cada banda sube sobre
  el de la anterior (`.band` / `.band-light`, con `animation-timeline`). Es
  aditivo: sin soporte, sin JavaScript o con `prefers-reduced-motion` se ve la
  banda terminada, y el texto nunca depende de la animación.

## Screenshots

`app/shots/shield.png` es la captura real del shield ("Instagram can wait.")
del simulador, exportada del frame D del Figma (la imagen original) a resolución
completa (1320×2868); `next/image` la sirve en AVIF/WebP al tamaño de cada
recorte. No es un mockup: si la UI de la app cambia, la landing miente hasta
que se regenere. En mobile va en el hero, sin marco (su fondo es el mismo
#15100F de la página); en desktop, recortada a media altura en la banda
naranja.
