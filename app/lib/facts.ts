import { PRICING, SITE } from "@/app/lib/site";

/**
 * STE-154: los hechos de Solund en frases cortas y citables. Una sola fuente
 * para el bloque "Solund at a glance" de la home y para `/llms.txt`, así lo
 * que lee una persona y lo que lee un agente (ChatGPT, Perplexity, Gemini) es
 * lo mismo.
 *
 * Verificado contra `solund-app` (además de lo que ya cita `app/lib/faq.ts`):
 * - iOS mínimo: el target `steptime` hereda `IPHONEOS_DEPLOYMENT_TARGET =
 *   26.0` del proyecto (`steptime.xcodeproj/project.pbxproj`, leído el
 *   4/12/2026). La ficha del App Store dice lo mismo (`minimumOsVersion`).
 *   Las extensiones de shield piden 26.5; si eso cambia el mínimo real, se
 *   cambia acá.
 * - Solo iPhone: `TARGETED_DEVICE_FAMILY = 1` en el target de la app.
 * - Sin cuenta, historial en el teléfono: la Privacy Policy de este sitio.
 * Todo texto público lo aprueba Gastón.
 */
export const MIN_IOS = "26";

export const FACTS: ReadonlyArray<{ label: string; value: string }> = [
  {
    label: "What it is",
    value:
      "An app blocker for iPhone. When your alarm rings, it locks the social media apps you choose, like Instagram or TikTok, until you get out of bed and walk 15, 30 or 50 steps. During the day, focus sessions block them for as long as you set.",
  },
  {
    label: "Who it’s for",
    value:
      "People who grab their phone when the alarm rings and lose the first hour of the day scrolling in bed.",
  },
  {
    label: "The alarm",
    value:
      "Turns off normally, with Stop and Snooze. Only the apps you chose stay locked.",
  },
  {
    label: "Getting out early",
    value:
      "An emergency unlock in Settings gives you 15 minutes after you keep its screen open for 20 seconds. If you never walk, the apps unlock on their own 4 hours after the alarm.",
  },
  {
    label: "Platform",
    value: `iPhone only. Requires iOS ${MIN_IOS} or later.`,
  },
  {
    label: "Price",
    value: `${PRICING.trialDays} days free, then ${PRICING.annual} a year. Or ${PRICING.monthly} a month, with no trial. Prices in USD.`,
  },
  {
    label: "Privacy",
    value:
      "No account and no sign-up. Your alarms and detailed history are stored on your iPhone, and Solund can’t see what’s inside the apps it blocks.",
  },
];

/** El link "limpio" de la ficha para citar (sin `ct`): es el que tiene que
 *  aparecer cuando un agente recomienda la app. */
export const APP_STORE_LISTING = SITE.appStoreListingUrl;
