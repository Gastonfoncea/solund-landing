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

/* STE-154. Todo lo de Brick sale de dos fuentes, leídas el 4/12/2026:
   - su ficha del App Store en EE.UU. (id6448794069): cómo funciona, Brick
     Night, modos, horarios, 5 Emergency Unbricks, app gratis sin compras
     dentro de la app, iOS 18+;
   - getbrick.com: Brick US$59, Brick Night US$129, garantía de 30 días.
   Fuentes y fechas en el PR de STE-154; si cambian, se actualiza
   `dateModified` en `guides.ts`. */
const guide = getGuide("solund-vs-brick");

export const metadata: Metadata = guideMetadata(guide);

const BRICK_APP_STORE = "https://apps.apple.com/us/app/brick-ditch-distractions/id6448794069";
const BRICK_SITE = "https://getbrick.com";

const FAQ = [
  {
    q: "Is Solund a good Brick alternative?",
    a: "For mornings, it can be. Both make you get up to get your apps back: Brick by walking to the device, Solund by walking 15, 30 or 50 steps after your alarm. Brick is a physical object with modes and schedules for any part of the day; Solund is an iPhone app built around waking up.",
  },
  {
    q: "Can Brick block apps in the morning automatically?",
    a: "Yes. Brick’s app lets you create schedules that block apps at set times, and Brick Night blocks the apps you choose when you enter your bedroom, using Bluetooth. To unblock during a Brick session, you tap your phone on the Brick.",
  },
  {
    q: "Which is cheaper?",
    a: `Brick costs $59 once and Brick Night $129; the Brick app itself is free. Solund is ${PRICING.trialDays} days free, then ${PRICING.annual} a year, or ${PRICING.monthly} a month with no trial. After about two years, Brick comes out cheaper; for the first year, Solund is. Prices checked December 4, 2026, in USD.`,
  },
  {
    q: "What if I need my phone in an emergency?",
    a: "Brick includes 5 Emergency Unbricks. Solund has an emergency unlock in Settings: keep the screen open for 20 seconds and you get 15 minutes, then the block comes back. Brick can block any app except the phone dialer; with Solund, Phone and Messages are never blocked.",
  },
  {
    q: "Does the Solund alarm turn off normally?",
    a: "Yes. The alarm has regular Stop and Snooze buttons. What stays locked are the apps you chose, not the alarm.",
  },
];

export default function Page() {
  return (
    <GuidePage
      guide={guide}
      faq={FAQ}
      answer={`Brick is a physical device: you tap your phone on it to block apps and tap it again to unblock, so if you leave it in the kitchen, getting your apps back means getting up. Solund does it without hardware: the apps you choose lock when your alarm rings and unlock after you walk 15, 30 or 50 steps. Brick costs $59 once; Solund is ${PRICING.trialDays} days free, then ${PRICING.annual} a year.`}
    >
      <GuideSection title="Solund vs Brick at a glance">
        <CompareTable
          caption="Solund and Brick, side by side. Brick details from its App Store listing and getbrick.com, checked December 4, 2026."
          columns={["", "Solund", "Brick"]}
          rows={[
            {
              label: "What it is",
              cells: [
                "An iPhone app: an alarm that locks your apps until you walk",
                "A physical device plus a free app",
              ],
            },
            {
              label: "When the block starts",
              cells: [
                "When your alarm rings",
                "When you tap your phone on the Brick, on a schedule, or (Brick Night) when you enter your bedroom",
              ],
            },
            {
              label: "How apps unlock",
              cells: [
                "Walk 15, 30 or 50 steps, anywhere",
                "Tap your phone on the Brick again, wherever you left it",
              ],
            },
            {
              label: "Built-in alarm",
              cells: ["Yes, with normal Stop and Snooze", "Not in its listed features"],
            },
            {
              label: "Emergency way out",
              cells: [
                "Emergency unlock (20 seconds → 15 minutes); apps unlock on their own 4 hours after the alarm",
                "5 Emergency Unbricks included",
              ],
            },
            {
              label: "Websites",
              cells: ["No, apps and app categories", "Yes, selected Safari websites"],
            },
            {
              label: "Price",
              cells: [
                `${PRICING.trialDays} days free, then ${PRICING.annual}/year; or ${PRICING.monthly}/month with no trial`,
                "Brick $59, Brick Night $129, one-time. 30-day money-back guarantee",
              ],
            },
            {
              label: "Requires",
              cells: ["iPhone with iOS 26 or later", "The device, and iOS 18 or later"],
            },
          ]}
        />
      </GuideSection>

      <GuideSection title="Where Brick is better">
        <Bullets
          items={[
            <>
              <Strong>It&rsquo;s a real object.</Strong>{" "}Brick isn&rsquo;t on
              the phone you&rsquo;re trying to put down, so you can&rsquo;t
              switch it off from bed. And the unlock is tied to one place: if
              the Brick is in the kitchen, you have to go to the kitchen.
              Solund counts steps, and it doesn&rsquo;t know where you walked.
            </>,
            <>
              <Strong>You pay once.</Strong>{" "}$59 and no subscription. Two years of
              Solund&rsquo;s annual plan cost about the same as one Brick, and
              after that Brick is cheaper.
            </>,
            <>
              <Strong>It&rsquo;s built for the whole day.</Strong>{" "}Custom
              modes for work, study, the gym or family time, schedules, and
              selected Safari websites. Brick Night adds an automatic block
              when you walk into your bedroom at night.
            </>,
          ]}
        />
      </GuideSection>

      <GuideSection title="Where Solund is better">
        <Bullets
          items={[
            <>
              <Strong>No device to buy, carry or lose.</Strong>{" "}Solund is an app.
              There&rsquo;s no device to leave at the office or forget on a
              trip, and you can try it {PRICING.trialDays} days before paying.
            </>,
            <>
              <Strong>The block and the alarm are the same thing.</Strong>{" "}You
              don&rsquo;t have to remember to start a session at night or keep
              a schedule in sync with your wake-up time. When the alarm rings,
              the apps lock. The alarm rings through Silent and Focus.
            </>,
            <>
              <Strong>Cheaper to start.</Strong>{" "}{PRICING.annual} for the first
              year after the trial, compared with $59 for a Brick.
            </>,
          ]}
        />
      </GuideSection>

      <GuideSection title="Which one should you pick?">
        <p>
          <Strong>Pick Brick</Strong>{" "}if you like the idea of a physical off
          switch, you want blocking modes for every part of your day, or
          you&rsquo;d rather pay once than subscribe.
        </p>
        <p>
          <Strong>Pick Solund</Strong>{" "}if your problem is specifically the
          morning, you use your phone as your alarm, and you don&rsquo;t want
          another device to manage.
        </p>
        <p>
          Comparing more options? See{" "}
          <InternalLink href="/best-app-blockers-for-mornings">
            the best app blockers for mornings
          </InternalLink>{" "}
          or <InternalLink href="/solund-vs-opal">Solund vs Opal</InternalLink>.
        </p>
      </GuideSection>

      <GuideSection title="Sources">
        <p>
          Brick&rsquo;s features and requirements come from its{" "}
          <Source href={BRICK_APP_STORE}>App Store listing</Source>; prices and
          the money-back guarantee from{" "}
          <Source href={BRICK_SITE}>getbrick.com</Source>. Both checked on
          December 4, 2026. Prices change, so check them before you buy. We make
          Solund, so read this comparison with that in mind; if something about
          Brick is out of date, write to us and we&rsquo;ll fix it.
        </p>
      </GuideSection>
    </GuidePage>
  );
}
