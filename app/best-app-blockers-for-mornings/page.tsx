import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  CompareTable,
  GuidePage,
  GuideSection,
  GuideSub,
  InternalLink,
  Source,
  Strong,
} from "@/app/components/guide-page";
import { MIN_IOS } from "@/app/lib/facts";
import { getGuide, guideMetadata } from "@/app/lib/guides";
import { PRICING } from "@/app/lib/site";

/* STE-154. Lista honesta que incluye a la competencia. Cada dato de otra app
   sale de su ficha del App Store en EE.UU. o su web oficial, leídas el
   4/12/2026 (tabla de fuentes en el PR). Lo que no figura en esas fuentes no
   se afirma: de una alarma decimos "not in its listed features".
   DIAL (id6747267370), que salía en el research de noviembre, no está: el
   4/12/2026 su ficha de EE.UU. daba 404 y la API de Apple no la encontraba. */
const guide = getGuide("best-app-blockers-for-mornings");

export const metadata: Metadata = guideMetadata(guide);

const SRC = {
  socialLimits: "https://apps.apple.com/us/app/social-limits-screen-time-app/id6471964510",
  mornDash: "https://apps.apple.com/us/app/morndash-screen-time-detox/id6757863001",
  brickAppStore: "https://apps.apple.com/us/app/brick-ditch-distractions/id6448794069",
  brickSite: "https://getbrick.com",
  opalAppStore: "https://apps.apple.com/us/app/opal-screen-time-control/id1497465230",
  opalPricing: "https://opalapp.com/pricing",
  oneSec: "https://apps.apple.com/us/app/one-sec-screen-time-focus/id1532875441",
  screenTime: "https://support.apple.com/guide/iphone/iphb0c7313c9/ios/26",
};

const FAQ = [
  {
    q: "What’s the best app to stop scrolling in the morning?",
    a: "It depends on what you want to do to get your apps back. If you want to have to get out of bed, look at apps that unlock with steps (Solund, Social Limits) or with a physical device (Brick). If you want to finish a routine first, MornDash unlocks after your task list. If you want something free, start with Apple’s Screen Time and Downtime.",
  },
  {
    q: "Is there an app that locks my apps until I get out of bed?",
    a: "Yes. Solund locks the apps you choose when your alarm rings and unlocks them after you walk 15, 30 or 50 steps. Social Limits blocks apps until you reach a daily step goal (a paid feature). With Brick, you unlock by tapping your phone on the device, so leaving it in another room means getting up.",
  },
  {
    q: "Is there a free option?",
    a: "Apple’s Screen Time is free and built into every iPhone: Downtime with Block at Downtime and a Screen Time passcode can keep apps blocked in the morning. Opal has a free plan with up to 3 rules, and one sec is free for one app.",
  },
  {
    q: "Which of these apps include an alarm?",
    a: "Solund has one built in: the block starts when its alarm rings, and the alarm turns off normally with Stop and Snooze. MornDash says it has no alarms. For the others, an alarm isn’t in their listed features, so you’d use your regular alarm alongside them.",
  },
  {
    q: "Do these work on Android?",
    a: "Opal says it’s available on iPhone, Mac and Android. Solund is iPhone only. The others here are on the US App Store; check each one’s website if you need Android.",
  },
];

type Entry = {
  name: string;
  what: ReactNode;
  bestFor: ReactNode;
  keepInMind: ReactNode;
  source: ReactNode;
};

const ENTRIES: Entry[] = [
  {
    name: "Solund",
    what: (
      <>
        An alarm that doubles as an app blocker. When it rings, the apps you
        chose lock, and they open again after you walk 15, 30 or 50 steps,
        counted by your iPhone. The alarm itself turns off normally, with Stop
        and Snooze.
      </>
    ),
    bestFor: "People who use their phone as their alarm and lose the first hour in bed.",
    keepInMind: (
      <>
        No free plan: {PRICING.trialDays} days free, then {PRICING.annual} a
        year, or {PRICING.monthly} a month with no trial. iPhone only, iOS{" "}
        {MIN_IOS}{" "}or later. There&rsquo;s an emergency unlock (20 seconds for
        15 minutes), and apps unlock on their own 4 hours after the alarm. We
        make it.
      </>
    ),
    source: <>This site and the Solund app.</>,
  },
  {
    name: "Social Limits",
    what: (
      <>
        Blocks the social media apps you choose in the morning until you reach
        a daily step goal you set.
      </>
    ),
    bestFor: "People who want their morning to start with movement before social media.",
    keepInMind: (
      <>
        The step-goal block is listed as a paid feature; the App Store shows
        plans from $4.99 to $49.99. An alarm isn&rsquo;t in its listed
        features. Requires iOS 26 or later.
      </>
    ),
    source: <Source href={SRC.socialLimits}>App Store listing</Source>,
  },
  {
    name: "MornDash",
    what: (
      <>
        Blocks the apps you pick every morning from a start time you set. The
        block lifts when you check off every task on your morning list, like
        stretching, water or journaling.
      </>
    ),
    bestFor: "People building a full morning routine, not just getting up.",
    keepInMind: (
      <>
        It says it has no alarms, so it works next to your usual alarm. A
        15-minute unlock is available when you need the phone, and every unlock
        is logged. Free to download; the App Store lists MornDash Pro at $0.99,
        $1.99 and $11.99. Requires iOS 26 or later.
      </>
    ),
    source: <Source href={SRC.mornDash}>App Store listing</Source>,
  },
  {
    name: "Brick",
    what: (
      <>
        A physical device. Tap your phone on it to block apps, then tap again
        to unblock. Schedules can start a block automatically, and Brick Night
        blocks apps when you enter your bedroom, using Bluetooth.
      </>
    ),
    bestFor: "People who want a physical off switch and a block that works for any part of the day.",
    keepInMind: (
      <>
        Brick costs $59 and Brick Night $129, one-time, with a 30-day
        money-back guarantee; the app is free. Includes 5 Emergency Unbricks.
        An alarm isn&rsquo;t in its listed features.{" "}
        <InternalLink href="/solund-vs-brick">Solund vs Brick</InternalLink>.
      </>
    ),
    source: (
      <>
        <Source href={SRC.brickAppStore}>App Store listing</Source> and{" "}
        <Source href={SRC.brickSite}>getbrick.com</Source>
      </>
    ),
  },
  {
    name: "Opal",
    what: (
      <>
        A full screen time app: block apps and websites on a schedule, set
        daily limits, run focus sessions and track a focus score. Deep Focus
        won&rsquo;t let you cancel or bypass a session.
      </>
    ),
    bestFor: "People who want to manage their phone all day, on iPhone, Mac or Android.",
    keepInMind: (
      <>
        Free plan with up to 3 rules. Opal Pro is $99.99 a year (free week),
        $19.99 a month (3 days free) or $399 lifetime. A morning block ends on
        the clock, not when you get up; an alarm isn&rsquo;t in its listed
        features. <InternalLink href="/solund-vs-opal">Solund vs Opal</InternalLink>.
      </>
    ),
    source: (
      <>
        <Source href={SRC.opalAppStore}>App Store listing</Source> and{" "}
        <Source href={SRC.opalPricing}>pricing page</Source>
      </>
    ),
  },
  {
    name: "one sec",
    what: (
      <>
        Doesn&rsquo;t block apps: it adds a short pause, with a breathing
        animation, before the apps you pick open, so you can decide whether you
        really want to. It can kick you out after a set time and make you go
        through the pause again.
      </>
    ),
    bestFor: "People who want less autopilot scrolling all day, not a hard morning lock.",
    keepInMind: (
      <>
        Free for one app; one sec pro (annual, monthly or lifetime) for more.
        Not built specifically for mornings.
      </>
    ),
    source: <Source href={SRC.oneSec}>App Store listing</Source>,
  },
  {
    name: "Apple Screen Time",
    what: (
      <>
        Built into every iPhone. Downtime blocks apps during the hours you
        choose, so it can cover the night and the start of your morning.
      </>
    ),
    bestFor: "Anyone who wants to start for free, without installing anything.",
    keepInMind: (
      <>
        By default you can ignore a limit, and Downtime only reminds you. To
        really block, set a Screen Time passcode and turn on Block at
        Downtime. It ends on the clock, not when you get up.{" "}
        <InternalLink href="/how-to-stop-scrolling-in-bed">
          How to set it up
        </InternalLink>
        .
      </>
    ),
    source: <Source href={SRC.screenTime}>Apple Support</Source>,
  },
];

export default function Page() {
  return (
    <GuidePage
      guide={guide}
      faq={FAQ}
      answer="It depends on what you want to do to get your apps back. Solund locks your apps when your alarm rings and unlocks them after you walk; Social Limits unlocks after a daily step goal; MornDash after you check off your morning tasks; Brick when you tap your phone on a physical device. Opal and Apple’s free Screen Time block on a schedule, and one sec adds a pause instead of a block."
    >
      <GuideSection title="How we made this list">
        <p>
          <Strong>We make Solund, so we&rsquo;re not neutral.</Strong>{" "}To keep
          this useful anyway, every detail about another app comes from its own
          App Store listing or website, checked on December 4, 2026, and each
          entry links to its source. We say where each app does better than
          ours. There are no affiliate links. Prices are in USD and change, so
          check them before you buy.
        </p>
      </GuideSection>

      <GuideSection title="The apps, side by side">
        <CompareTable
          caption="Morning app blockers compared. Checked December 4, 2026."
          minWidth="44rem"
          columns={["App", "How the morning block starts", "How you get your apps back", "Price"]}
          rows={[
            {
              label: "Solund",
              cells: [
                "When your alarm rings",
                "Walk 15, 30 or 50 steps",
                `${PRICING.trialDays} days free, then ${PRICING.annual}/year`,
              ],
            },
            {
              label: "Social Limits",
              cells: ["In the morning", "Reach your daily step goal", "Paid feature; plans from $4.99"],
            },
            {
              label: "MornDash",
              cells: ["At a start time you set", "Check off your morning tasks", "Free download; Pro from $0.99"],
            },
            {
              label: "Brick",
              cells: [
                "Tap the device, a schedule, or entering your bedroom (Brick Night)",
                "Tap your phone on the Brick",
                "$59 device ($129 Brick Night)",
              ],
            },
            {
              label: "Opal",
              cells: ["On a schedule", "The scheduled block ends", "Free plan; Pro $99.99/year"],
            },
            {
              label: "one sec",
              cells: ["Every time you open the app", "Wait out a short pause", "Free for one app"],
            },
            {
              label: "Apple Screen Time",
              cells: ["Downtime schedule", "Downtime ends", "Free, built in"],
            },
          ]}
        />
      </GuideSection>

      <GuideSection title="Each app, honestly">
        {ENTRIES.map((e) => (
          <GuideSub key={e.name} title={e.name}>
            <p>{e.what}</p>
            <p>
              <Strong>Best for:</Strong>{" "}{e.bestFor}
            </p>
            <p>
              <Strong>Keep in mind:</Strong>{" "}{e.keepInMind}
            </p>
            <p className="text-sm">Source: {e.source}</p>
          </GuideSub>
        ))}
      </GuideSection>

      <GuideSection title="So which one?">
        <p>
          If the hard part is <Strong>getting out of bed</Strong>, pick
          something that makes you stand up to get your apps back: Solund or
          Social Limits (steps) or Brick (a device in another room). If the
          hard part is <Strong>what happens after</Strong>, MornDash ties the
          unlock to your routine. If you want to <Strong>start free</Strong>,
          set up Downtime tonight. And if you want help{" "}
          <Strong>all day</Strong>, Opal or one sec are built for that.
        </p>
      </GuideSection>
    </GuidePage>
  );
}
