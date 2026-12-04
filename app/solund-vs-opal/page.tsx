import type { Metadata } from "next";
import {
  Bullets,
  CompareTable,
  GuidePage,
  GuideSection,
  InternalLink,
  Source,
  Strong,
} from "@/app/components/guide-page";
import { getGuide, guideMetadata } from "@/app/lib/guides";
import { PRICING } from "@/app/lib/site";

/* STE-154. Todo lo de Opal sale de dos fuentes, leídas el 4/12/2026:
   - su ficha del App Store en EE.UU. (id1497465230): funciones, iOS 18+;
   - opalapp.com/pricing (opal.so redirige ahí): plan gratis, Pro, precios,
     trials, plataformas y qué trae Pro.
   Lo que no figura en esas fuentes no se afirma: de la alarma decimos que "no
   aparece en su lista de funciones", no que "no tiene". Fuentes y fechas en el
   PR de STE-154; si cambian, se actualiza `dateModified` en `guides.ts`. */
const guide = getGuide("solund-vs-opal");

export const metadata: Metadata = guideMetadata(guide);

const OPAL_APP_STORE = "https://apps.apple.com/us/app/opal-screen-time-control/id1497465230";
const OPAL_PRICING = "https://opalapp.com/pricing";

const FAQ = [
  {
    q: "Is Solund a good Opal alternative?",
    a: "If your main problem is the morning, yes. Solund locks the apps you choose when your alarm rings and unlocks them after you walk. If you want website blocking, app limits, detailed focus reports, or Mac and Android support, Opal does much more.",
  },
  {
    q: "Can Opal lock my apps until I get out of bed?",
    a: "Opal can block apps on a schedule, for example every morning until a time you pick. Its App Store feature list doesn’t include an alarm or a walk-to-unlock option, so the block ends on the clock, not when you get up.",
  },
  {
    q: "Which one is cheaper?",
    a: `Opal has a free plan with up to 3 rules. Opal Pro is $99.99 a year, $19.99 a month or $399 once. Solund has no free plan: it’s ${PRICING.trialDays} days free, then ${PRICING.annual} a year, or ${PRICING.monthly} a month with no trial. Prices checked December 4, 2026, in USD.`,
  },
  {
    q: "Does Solund work on Android or Mac?",
    a: "No. Solund is iPhone only and needs iOS 26 or later. Opal says it’s available on iPhone, Mac and Android.",
  },
  {
    q: "Can I get around Solund’s block?",
    a: "Walking is meant to be the easy way out. For a real emergency, Settings has an emergency unlock: keep the screen open for 20 seconds and you get 15 minutes, then the block comes back. If you never walk, the apps unlock on their own four hours after the alarm.",
  },
];

export default function Page() {
  return (
    <GuidePage
      guide={guide}
      faq={FAQ}
      answer={`Opal is a full screen time app: schedules, time limits, focus sessions, website blocking and a strict mode, on iPhone, Mac and Android, with a free plan. Solund is built for one moment: when your alarm rings, it locks the apps you chose until you get out of bed and walk 15, 30 or 50 steps. Pick Opal to manage your phone all day; pick Solund if the problem is the first hour in bed.`}
    >
      <GuideSection title="Solund vs Opal at a glance">
        <CompareTable
          caption="Solund and Opal, side by side. Opal details from its App Store listing and pricing page, checked December 4, 2026."
          columns={["", "Solund", "Opal"]}
          rows={[
            {
              label: "What it is",
              cells: [
                "An alarm that locks your apps until you walk",
                "A screen time app with schedules, limits and focus sessions",
              ],
            },
            {
              label: "When the block starts",
              cells: [
                "When your alarm rings",
                "On a schedule you set, when you start a session, or when you hit a time or open limit",
              ],
            },
            {
              label: "How apps unlock",
              cells: [
                "Walk 15, 30 or 50 steps",
                "When the session or scheduled block ends",
              ],
            },
            {
              label: "Built-in alarm",
              cells: ["Yes, with normal Stop and Snooze", "Not in its listed features"],
            },
            {
              label: "Strictest setting",
              cells: [
                "Emergency unlock takes 20 seconds and gives 15 minutes; apps unlock on their own 4 hours after the alarm",
                "Deep Focus: you can’t cancel or bypass the session. Hard Mode (Pro): you can’t turn Opal off",
              ],
            },
            {
              label: "Websites",
              cells: ["No, apps and app categories", "Yes, apps and websites"],
            },
            {
              label: "Platforms",
              cells: ["iPhone (iOS 26 or later)", "iPhone (iOS 18 or later), Mac and Android"],
            },
            {
              label: "Free plan",
              cells: ["No", "Yes, up to 3 rules"],
            },
            {
              label: "Paid price",
              cells: [
                `${PRICING.trialDays} days free, then ${PRICING.annual}/year; or ${PRICING.monthly}/month with no trial`,
                "Pro: $99.99/year (free week), $19.99/month (3 days free) or $399 lifetime",
              ],
            },
          ]}
        />
      </GuideSection>

      <GuideSection title="Where Opal is better">
        <Bullets
          items={[
            <>
              <Strong>It does a lot more.</Strong>{" "}App limits, schedules for
              work and sleep, focus sessions, website blocking, focus reports,
              leaderboards and Shortcuts integration.
            </>,
            <>
              <Strong>It has a free plan.</Strong>{" "}You can block apps with up
              to 3 rules without paying. Solund has a {PRICING.trialDays}-day
              trial and then needs a subscription.
            </>,
            <>
              <Strong>It runs on more devices.</Strong>{" "}Opal says it&rsquo;s
              available on iPhone, Mac and Android. Solund is iPhone only.
            </>,
            <>
              <Strong>Its strictest mode is stricter.</Strong>{" "}Opal&rsquo;s
              Deep Focus won&rsquo;t let you cancel or bypass a session, and
              Hard Mode (Pro) won&rsquo;t let you turn Opal off. Solund always
              leaves an emergency unlock.
            </>,
          ]}
        />
      </GuideSection>

      <GuideSection title="Where Solund is better">
        <Bullets
          items={[
            <>
              <Strong>It&rsquo;s built around waking up.</Strong>{" "}Your alarm
              and your block are the same thing, so the apps lock the moment you
              wake up without a separate schedule to maintain. The alarm rings
              through Silent and Focus.
            </>,
            <>
              <Strong>The unlock needs you out of bed.</Strong>{" "}A time-based
              block ends whether you got up or not. Solund&rsquo;s ends when you
              walk 15, 30 or 50 steps, and you can&rsquo;t do that lying down.
            </>,
            <>
              <Strong>It&rsquo;s simple to set up and cheaper per year.</Strong>{" "}
              Your morning is one alarm, one list of apps and one step goal.{" "}
              {PRICING.annual} a year after the trial, compared with $99.99 a
              year for Opal Pro.
            </>,
          ]}
        />
      </GuideSection>

      <GuideSection title="Which one should you pick?">
        <p>
          <Strong>Pick Opal</Strong>{" "}if you want to manage your phone all day:
          deep work at the office, limits on TikTok in the evening, blocking
          websites on your Mac. Start with its free plan.
        </p>
        <p>
          <Strong>Pick Solund</Strong>{" "}if your day goes wrong in the first
          hour: the alarm rings, you grab the phone, and you&rsquo;re still in
          bed scrolling. That moment is what Solund is built around.
        </p>
        <p>
          Not sure the problem needs an app at all? Our guide on{" "}
          <InternalLink href="/how-to-stop-scrolling-in-bed">
            how to stop scrolling in bed
          </InternalLink>{" "}
          starts with the free options. And if Brick is also on your list, see{" "}
          <InternalLink href="/solund-vs-brick">Solund vs Brick</InternalLink>.
        </p>
      </GuideSection>

      <GuideSection title="Sources">
        <p>
          Opal&rsquo;s features and requirements come from its{" "}
          <Source href={OPAL_APP_STORE}>App Store listing</Source>; plans,
          prices, trials and platforms from its{" "}
          <Source href={OPAL_PRICING}>pricing page</Source>. Both checked on
          December 4, 2026. Prices change, so check them before you buy. We make
          Solund, so read this comparison with that in mind; if something about
          Opal is out of date, write to us and we&rsquo;ll fix it.
        </p>
      </GuideSection>
    </GuidePage>
  );
}
