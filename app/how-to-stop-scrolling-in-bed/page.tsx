import type { Metadata } from "next";
import {
  Bullets,
  CompareTable,
  GuidePage,
  GuideSection,
  GuideSub,
  InternalLink,
  Source,
  Strong,
} from "@/app/components/guide-page";
import { getGuide, guideMetadata } from "@/app/lib/guides";
import { PRICING } from "@/app/lib/site";

/* STE-154. Consejos que sirven aunque no bajen la app. Los datos salen solo de
   `distribution/usa/research/datos-educacion.md` (números 8, 16, 18 y 25), con
   la misma prudencia que pide ese banco: lo correlacional se dice "linked to".
   Lo de Screen Time sale de la guía de Apple para iOS 26 (Set schedules with
   Screen Time on iPhone, leída el 4/12/2026). */
const guide = getGuide("how-to-stop-scrolling-in-bed");

export const metadata: Metadata = guideMetadata(guide);

const FAQ = [
  {
    q: "Is scrolling in bed bad for sleep?",
    a: "It’s linked to worse sleep. In a study of about 1,760 U.S. adults aged 19 to 32, those who checked social media most in the last 30 minutes before bed were more likely to sleep poorly (Levenson et al., Sleep, 2017). It’s a correlation: the study can’t tell whether scrolling hurts sleep or poor sleep leads to more scrolling.",
  },
  {
    q: "Does Screen Time Downtime actually block apps?",
    a: "Only if you set it up that way. By default, Downtime shows a reminder and you can keep using your apps. To block them, set a Screen Time passcode and turn on Block at Downtime. Then restricted apps appear dimmed and can’t be opened until Downtime ends.",
  },
  {
    q: "What if I can’t keep my phone out of the bedroom?",
    a: "Then make the phone less useful in bed instead. Turn on Downtime with Block at Downtime, move social apps off your home screen, or use an app blocker that locks them in the morning. Solund, for example, keeps the apps you choose locked after your alarm until you get up and walk.",
  },
  {
    q: "Does Solund block apps at night?",
    a: "Solund’s alarm lock is built for the morning: the apps you choose lock when your alarm rings and open again after you walk. For bedtime, Apple’s Downtime is the simplest option.",
  },
  {
    q: "Can I still turn off the alarm normally with Solund?",
    a: "Yes. The alarm has regular Stop and Snooze buttons. What stays locked are the apps you chose, not the alarm.",
  },
];

export default function Page() {
  return (
    <GuidePage
      guide={guide}
      faq={FAQ}
      answer="Make scrolling harder than getting up. Charge your phone outside the bedroom and use a separate alarm clock, or, if the phone has to stay by the bed, turn on Screen Time Downtime with Block at Downtime so your apps stay locked. If you use your phone as your alarm, an app blocker like Solund keeps the apps you choose locked after the alarm until you get out of bed and walk."
    >
      <GuideSection title="Why it’s so hard to put the phone down in bed">
        <p>
          It isn&rsquo;t a lack of willpower. The first minutes after waking up
          are the worst time to make a good decision: morning grogginess, called
          sleep inertia, slows your thinking, and full recovery can take an hour
          (
          <Source href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6710480/">
            Hilditch &amp; McHill, Nature and Science of Sleep, 2019
          </Source>
          ). Meanwhile, the phone is already in your hand because it was your
          alarm.
        </p>
        <p>
          Research on self-control points the same way. People who are good at
          self-control don&rsquo;t seem to win by resisting harder. In one
          study, they reported resisting temptations less often than everyone
          else, and the authors&rsquo; reading is that they avoid situations
          that need resisting (
          <Source href="https://pubmed.ncbi.nlm.nih.gov/22149456/">
            Hofmann et al., Journal of Personality and Social Psychology, 2012
          </Source>
          ). So the tips below don&rsquo;t ask you to try harder. They change
          what&rsquo;s within reach.
        </p>
      </GuideSection>

      <GuideSection title="6 things that actually help" id="tips">
        <GuideSub title="1. Charge your phone outside the bedroom">
          <p>
            This is the simplest option and it&rsquo;s free. If the phone
            isn&rsquo;t next to you, you can&rsquo;t scroll in bed. Plug it in
            in the kitchen or the hallway before you go to sleep.
          </p>
          <p>
            One honest caveat: some people walk to the phone, then take it back
            to bed. If that&rsquo;s you, pair this with tip 3 or 6.
          </p>
        </GuideSub>

        <GuideSub title="2. Use a separate alarm clock">
          <p>
            Most people keep the phone by the bed because it&rsquo;s their
            alarm. A cheap alarm clock removes that reason. If you share a bed
            and can&rsquo;t put a loud alarm across the room, a quiet alarm
            clock on your nightstand still works, as long as the phone sleeps
            somewhere else.
          </p>
        </GuideSub>

        <GuideSub title="3. Turn on Downtime in Screen Time, with Block at Downtime">
          <p>
            Every iPhone has this built in. Downtime blocks apps during the
            hours you choose, so you can cover the night and the first part of
            your morning. In iOS 26:
          </p>
          <Bullets
            items={[
              "Open Settings and tap Screen Time.",
              "Tap App & Website Activity and turn it on if it isn’t already.",
              "Tap Downtime, choose Every Day or Customize Days, and set the start and end times.",
              "Set a Screen Time passcode, then turn on Block at Downtime.",
            ]}
          />
          <p>
            <Strong>The passcode is what makes it work.</Strong>{" "}Without it,
            Downtime only shows a reminder and you can keep using your apps, and
            Screen Time limits can be ignored once you reach them. Even better:
            ask someone you trust to choose the passcode, so you don&rsquo;t
            know it at 7am.
          </p>
          <p>
            Source:{" "}
            <Source href="https://support.apple.com/guide/iphone/iphb0c7313c9/ios/26">
              Apple, &ldquo;Set schedules with Screen Time on iPhone&rdquo;
            </Source>
            .
          </p>
        </GuideSub>

        <GuideSub title="4. Add friction to the apps that pull you in">
          <p>
            Small obstacles add up. Move social apps off your home screen and
            into a folder, or log out of them so opening one takes a password.
            None of this makes scrolling impossible, but it breaks the
            automatic thumb-to-icon move you make half asleep.
          </p>
        </GuideSub>

        <GuideSub title="5. Decide the first thing you’ll do instead">
          <p>
            &ldquo;Don&rsquo;t scroll&rdquo; is a hard plan to follow.
            &ldquo;Get up, drink a glass of water, then shower&rdquo; is easier,
            because it tells you what to do with the first five minutes. Plans
            that start outside the bed work best: a workout, a walk, breakfast.
          </p>
        </GuideSub>

        <GuideSub title="6. Use an app blocker that starts on its own">
          <p>
            A block you set up the night before takes the decision away from
            your half-asleep self. In a large experiment with U.S. adults, letting people
            set limits on their social media apps in advance reduced how much
            they used them (
            <Source href="https://www.aeaweb.org/doi/10.1257/aer.20210867">
              Allcott, Gentzkow &amp; Song, American Economic Review, 2022
            </Source>
            ).
          </p>
          <p>
            The key is that the block starts without you having to remember
            it. Downtime does this on a schedule. Morning-specific blockers tie
            it to waking up: some unlock after a step goal or a checklist, and
            some, like Brick, need you to tap a physical device. We compare
            them in{" "}
            <InternalLink href="/best-app-blockers-for-mornings">
              the best app blockers for mornings
            </InternalLink>
            .
          </p>
        </GuideSub>
      </GuideSection>

      <GuideSection title="Which method fits you">
        <CompareTable
          caption="Ways to stop scrolling in bed, compared."
          minWidth="36rem"
          columns={["Method", "Cost", "Phone can stay in the bedroom?", "Easy to get around?"]}
          rows={[
            {
              label: "Phone outside the bedroom",
              cells: ["Free", "No", "Only by walking to get it"],
            },
            {
              label: "Separate alarm clock",
              cells: ["A cheap alarm clock", "Yes, but it works best if it doesn’t", "Yes, if the phone is still by the bed"],
            },
            {
              label: "Screen Time Downtime",
              cells: [
                "Free, built into iPhone",
                "Yes",
                "Yes without a passcode; harder with Block at Downtime and a passcode you don’t know",
              ],
            },
            {
              label: "Solund",
              cells: [
                `${PRICING.trialDays} days free, then ${PRICING.annual}/year`,
                "Yes, it’s your alarm",
                "Walking 15, 30 or 50 steps is the easy way out. There’s an emergency unlock, and apps unlock on their own 4 hours after the alarm",
              ],
            },
          ]}
        />
      </GuideSection>

      <GuideSection title="Where Solund fits">
        <p>
          If you can keep your phone out of the bedroom, you may not need any
          app. Solund is for the mornings when the phone has to stay close,
          because it&rsquo;s your alarm or because you share the room.
        </p>
        <p>
          You set an alarm and choose the apps that eat your first hour, like
          Instagram or TikTok. When the alarm rings, those apps lock. The alarm
          itself turns off normally, with Stop and Snooze. To unlock the apps,
          you walk: 15, 30 or 50 steps, counted by your iPhone. Walking is the
          one thing you can&rsquo;t do from bed.
        </p>
        <p>
          It isn&rsquo;t a prison. In a real emergency, Settings has an
          emergency unlock: keep the screen open for 20 seconds and you get 15
          minutes, then the block comes back. And if you never walk, the apps
          unlock on their own four hours after the alarm. Phone and Messages are
          never blocked.
        </p>
      </GuideSection>
    </GuidePage>
  );
}
