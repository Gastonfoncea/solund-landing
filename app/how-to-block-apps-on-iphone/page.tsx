import type { Metadata } from "next";
import {
  Bullets,
  GuidePage,
  GuideSection,
  GuideSub,
  InternalLink,
  Source,
  Strong,
} from "@/app/components/guide-page";
import { getGuide, guideMetadata } from "@/app/lib/guides";
import { PRICING } from "@/app/lib/site";

/* Guía en primera persona de Gastón. Lo único personal es lo que él contó el
   16/12/2026: probó los límites de Screen Time y en una semana ya tocaba
   Ignore Limit; el problema eran Instagram y TikTok en todo momento (trabajo,
   estudio, baño). No agregar anécdotas ni números suyos que no haya dicho.

   iOS 27 (Time Allowances, Screen Time Schedule, Always Allowed, requisito de
   iOS 27 en todos los dispositivos): guía de Apple "Set Screen Time Schedules
   and Time Allowances in Screen Time on iPhone", leída el 16/12/2026.
   iOS 26 (App Limits, Block at End of Limit): son los nombres de menú de
   iOS 26, pero el 16/12 no pude abrir el cuerpo de la guía de Apple de iOS 26
   desde la sesión que escribió esto. Verificar contra
   support.apple.com/guide/iphone/iphb0c7313c9/ios/26 antes de mergear.
   Los datos salen de `distribution/usa/research/datos-educacion.md` (3 y 18),
   con la prudencia que pide ese banco. */
const guide = getGuide("how-to-block-apps-on-iphone");

export const metadata: Metadata = guideMetadata(guide);

const FAQ = [
  {
    q: "Can you block apps on iPhone without downloading anything?",
    a: "Yes. Screen Time is built into every iPhone and it’s free. On iOS 27, use Time Allowances. On iOS 26, use App Limits. Both are in Settings, under Screen Time.",
  },
  {
    q: "Why can I still open an app after its limit?",
    a: "Without a Screen Time passcode, a limit works more like a reminder: you can keep going. Set a passcode, ideally one that someone else chooses, so you can’t wave the limit away yourself.",
  },
  {
    q: "Does blocking an app delete it or its data?",
    a: "No. Screen Time and app blockers only stop the app from opening for a while. The app, your account and everything in it stay on your phone.",
  },
  {
    q: "Can Solund see what I do inside Instagram or TikTok?",
    a: "No. Solund blocks apps through Apple’s Screen Time framework, which lets it lock an app without seeing what’s inside it. It never sees your feed, your messages or what you watch.",
  },
];

export default function Page() {
  return (
    <GuidePage
      guide={guide}
      faq={FAQ}
      answer="Use Screen Time, which is free and built into every iPhone. On iOS 27, go to Settings, Screen Time, Time Allowances, and give a category like Social Media a few minutes a day. On iOS 26, it’s Settings, Screen Time, App Limits, Add Limit. Either way, protect the limit with a Screen Time passcode, or it’s easy to get past."
    >
      <GuideSection title="Block apps on iOS 27 with Time Allowances" id="ios-27">
        <p>
          In iOS 27, Screen Time limits live under Time Allowances. You set
          time per category, like Social Media or Entertainment, plus an
          optional total for the whole phone.
        </p>
        <Bullets
          items={[
            "Open Settings and tap Screen Time.",
            "Tap Time Allowances.",
            "Tap a category, like Social Media, and set its time with the slider or the minus and plus buttons. If the category isn’t there, tap Manage Categories and add it.",
            "If you want a cap for the whole phone, set the total at the top the same way.",
          ]}
        />
        <p>
          Apps in that category work until they use up the category&rsquo;s
          time or the daily total, whichever comes first. If an app also has a
          website, the same allowance covers it.
        </p>
        <p>
          <Strong>One requirement:</Strong> Apple says Time Allowances need iOS
          27 or later on all your Apple devices. If your iPad or Mac is still
          on an older version, update it first.
        </p>
        <GuideSub title="Block apps at certain hours">
          <p>
            To decide which apps work at which time of day, use Screen Time
            Schedule: in Settings, tap Screen Time, then Screen Time Schedule,
            and turn on Schedule. Tap Add Schedule, pick the days, and tap
            Done. Then tap each time window to set when it starts and stops
            and which Time Allowance categories are available in it.
          </p>
          <p>
            Apps you never want blocked go in Settings, Screen Time, Always
            Allowed.
          </p>
        </GuideSub>
        <p>
          Source:{" "}
          <Source href="https://support.apple.com/guide/iphone/iphb0c7313c9/ios">
            Apple, &ldquo;Set Screen Time Schedules and Time Allowances in
            Screen Time on iPhone&rdquo;
          </Source>
          .
        </p>
      </GuideSection>

      <GuideSection title="Block apps on iOS 26 with App Limits" id="ios-26">
        <p>On iOS 26, the same idea lives under App Limits:</p>
        <Bullets
          items={[
            "Open Settings and tap Screen Time. If App & Website Activity is off, turn it on.",
            "Tap App Limits, then Add Limit.",
            "Choose a category, or open it and pick single apps like Instagram or TikTok. Tap Next.",
            "Set the time and tap Add.",
            "Set a Screen Time passcode and turn on Block at End of Limit, so the app actually locks when the time runs out.",
          ]}
        />
        <p>
          For a block at night or first thing in the morning, iOS 26 has
          Downtime. We walk through it in{" "}
          <InternalLink href="/how-to-stop-scrolling-in-bed">
            how to stop scrolling in bed
          </InternalLink>
          .
        </p>
        <p>
          Source:{" "}
          <Source href="https://support.apple.com/guide/iphone/iphb0c7313c9/ios/26">
            Apple, &ldquo;Set schedules with Screen Time on iPhone&rdquo; (iOS
            26)
          </Source>
          .
        </p>
      </GuideSection>

      <GuideSection title="The passcode is what makes it a block">
        <p>
          A limit you can dismiss is a reminder, not a block. The Screen Time
          passcode is what stops changes to your Screen Time settings, so it
          decides whether the limit holds (
          <Source href="https://support.apple.com/guide/iphone/create-change-remove-a-screen-time-passcode-iph272b4c4bd/27/ios/27">
            Apple, &ldquo;Create, change, or remove a Screen Time passcode on
            iPhone&rdquo;
          </Source>
          ).
        </p>
        <p>
          The problem is obvious once you try it: if you set the passcode,
          you know it. The version that works for most people is asking
          someone you trust to type a passcode you don&rsquo;t know. It&rsquo;s
          also the version most people never set up.
        </p>
      </GuideSection>

      <GuideSection title="Why my Screen Time limits stopped working after a week">
        <p>
          I tried this. I put limits on Instagram and TikTok, and within a
          week I was tapping Ignore Limit without thinking about it. My
          problem wasn&rsquo;t one bad hour. It was any moment: at work, while
          studying, in the bathroom.
        </p>
        <p>
          That&rsquo;s not unusual. Most phone checks don&rsquo;t start with a
          notification. In a small study that filmed people&rsquo;s days with
          wearable cameras, 89% of phone use started on the person&rsquo;s
          own, with no alert (
          <Source href="https://researchonline.lse.ac.uk/id/eprint/107820">
            Heitmayer &amp; Lahlou, Computers in Human Behavior, 2021
          </Source>
          ). A limit you can wave away asks you to say no at exactly that
          automatic moment, many times a day.
        </p>
        <p>
          What seems to work better is deciding ahead of time and making the
          decision hard to undo. In a large experiment with U.S. adults,
          giving people tools to set limits on their social apps in advance
          reduced how much they used them (
          <Source href="https://www.aeaweb.org/doi/10.1257/aer.20210867">
            Allcott, Gentzkow &amp; Song, American Economic Review, 2022
          </Source>
          ).
        </p>
      </GuideSection>

      <GuideSection title="When Screen Time is enough, and when it isn’t">
        <p>
          <Strong>Screen Time is enough</Strong> if you want to use an app
          less, not stop it completely, and a nudge is all you need. It&rsquo;s
          also enough if someone else can hold the passcode. It costs nothing
          and it&rsquo;s already on your phone.
        </p>
        <p>
          <Strong>An app blocker makes sense</Strong> when you keep getting
          past the limit and nobody can hold the passcode for you. Blockers
          like Opal, one sec and Solund use the same Apple framework as Screen
          Time. What changes is what you have to do to get your apps back. In
          Solund&rsquo;s case, you walk. We compare them in{" "}
          <InternalLink href="/best-app-blockers-for-mornings">
            the best app blockers for mornings
          </InternalLink>
          .
        </p>
      </GuideSection>

      <GuideSection title="How I block apps now">
        <p>
          That&rsquo;s why I built Solund. In the morning, the apps I pick stay
          locked after my alarm until I get out of bed and walk. The alarm
          itself turns off normally, and there&rsquo;s an emergency unlock for
          real emergencies.
        </p>
        <p>
          During the day, I start a focus session, choose the apps and how
          long, and decide how hard it is to leave early. Flexible lets me
          pause after a minute, Committed gives me 3 breaks a week, and Locked
          In gives me one emergency pass a month.
        </p>
        <p>
          It&rsquo;s iPhone only. {PRICING.trialDays} days free, then{" "}
          {PRICING.annual} a year. If Screen Time with someone else&rsquo;s
          passcode works for you, start there.
        </p>
      </GuideSection>
    </GuidePage>
  );
}
