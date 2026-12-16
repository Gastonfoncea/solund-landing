import { PRICING } from "@/app/lib/site";

/**
 * STE-152: la FAQ del sitio. Una sola fuente para lo visible y para el
 * `FAQPage` del JSON-LD: Google pide que las respuestas marcadas sean las
 * mismas que ve la persona, así que no se escriben dos veces.
 *
 * - `/faq` muestra todas las preguntas con la respuesta larga (`a`).
 * - La home muestra solo las que tienen `onHome`, en el orden de este array,
 *   con la respuesta corta (`short`, 1–2 líneas). Si la larga ya es corta, no
 *   lleva `short` y la home usa `a`: el texto no se duplica.
 * El `FAQPage` de cada página marca exactamente lo que esa página muestra
 * (`homeFaq()` y `FAQ`).
 *
 * Cada respuesta que describe la app está verificada contra `solund-app`:
 * - pasos 15/30/50: `MissionDifficulty` en `steptime/Services/AlarmStore.swift`;
 * - la alarma con Stop y Snooze normales: `AlarmPresentationBuilder.swift`;
 * - emergency unlock (20 s con la pantalla abierta → 15 min):
 *   `EmergencyUnlockView.swift`, `ScreenTimeService.swift`, `SettingsView.swift`.
 *   "Unblock everything now" no se menciona: va a cambiar (STE-156);
 * - desbloqueo solo a las 4 h: failsafe de `intervalDidEnd` en
 *   `StepTimeMonitor/DeviceActivityMonitorExtension.swift` y `AlarmStore.swift`;
 * - apps y categorías del picker de Screen Time: `familyActivityPicker` en
 *   `SettingsView.swift` y `OnboardingPlan.swift`.
 * Si la app cambia, esto cambia. Todo texto público lo aprueba Gastón.
 */
/** La página con todas las preguntas: ruta y nombre (breadcrumb, `llms.txt`). */
export const FAQ_PAGE = {
  path: "/faq",
  name: "Solund FAQ",
  /** Parámetro de campaña del link al App Store de `/faq`. */
  ct: "web-faq",
} as const;

export type FaqItem = {
  q: string;
  /** La respuesta completa (`/faq` y su JSON-LD). */
  a: string;
  /** La respuesta corta de la home, escrita desde `a`. */
  short?: string;
  /** Si la pregunta va en la home. */
  onHome?: boolean;
};

export const FAQ: ReadonlyArray<FaqItem> = [
  {
    q: "What is Solund?",
    a: "Solund is an app blocker for your mornings. You set an alarm and choose the apps that eat your first hour, like Instagram or TikTok. When the alarm rings, those apps lock, and they stay locked until you get out of bed and walk.",
  },
  {
    q: "Does the alarm turn off normally?",
    a: "Yes. The alarm has regular Stop and Snooze buttons, and you turn it off like any other alarm. What stays locked are the apps you chose, not the alarm.",
  },
  {
    q: "Can I block apps during the day, not just in the morning?",
    a: "Yes. Start a focus session, choose the apps and how long, and decide how hard it is to leave early: Flexible lets you pause after a minute, Committed gives you 3 breaks a week, and Locked In gives you one emergency pass a month.",
    onHome: true,
  },
  {
    q: "Can I skip it?",
    a: "Only in a real emergency — walking is meant to be the easier way out. Settings has an emergency unlock: keep the screen open for 20 seconds and you get 15 minutes, then the block comes back. And if you never walk, the apps unlock on their own four hours after the alarm.",
    short:
      "Only in an emergency: Settings has a 20-second emergency unlock that gives you 15 minutes. If you never walk, apps unlock 4 hours after the alarm.",
    onHome: true,
  },
  {
    q: "How do I unlock my apps?",
    a: "Walk. You choose 15, 30 or 50 steps, and your iPhone counts them. Reach your number and every blocked app unlocks at once.",
    short:
      "Walk 15, 30 or 50 steps, whichever you chose. Your iPhone counts them, and every blocked app unlocks at once.",
    onHome: true,
  },
  {
    q: "Which apps can I block?",
    a: "Any app or app category you pick in Apple’s Screen Time picker: Instagram, TikTok, YouTube, games, whatever steals your morning. You choose them when you set up Solund and can change them later in Settings.",
    short:
      "Any app or category in Apple’s Screen Time picker, like Instagram, TikTok or YouTube. You can change them later in Settings.",
    onHome: true,
  },
  {
    q: "Does it ring on Silent or in Focus mode?",
    a: "Yes. Solund uses Apple’s alarm system, so it rings through Silent mode and through Focus.",
    onHome: true,
  },
  {
    q: "How much does it cost?",
    a: `${PRICING.trialDays} days free, then ${PRICING.annual} a year. There’s also a monthly plan at ${PRICING.monthly} with no trial. Cancel from the App Store before the trial ends and you won’t be charged. Prices are in USD; what you pay depends on your App Store region.`,
  },
  {
    q: "Does it work on Android?",
    a: "No. Solund is iPhone only, because it’s built on Apple’s Screen Time and alarm features.",
    onHome: true,
  },
];

/** Las preguntas de la home, con la respuesta que muestra (la corta si hay). */
export function homeFaq(): ReadonlyArray<{ q: string; a: string }> {
  return FAQ.filter((item) => item.onHome).map(({ q, a, short }) => ({
    q,
    a: short ?? a,
  }));
}
