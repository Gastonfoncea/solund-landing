import type { Metadata } from "next";
import {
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
   16/12/2026: Instagram y TikTok en todo momento (trabajo, estudio, baño) y
   que los límites de Screen Time le duraron una semana. No agregar anécdotas
   ni números suyos que no haya dicho.

   Los datos salen solo de `distribution/usa/research/datos-educacion.md`
   (números 2, 3, 13, 16, 18, 19, 21, 22, 26 y 27), con la prudencia que pide
   ese banco: lo correlacional se dice "linked to", el estudio de la pausa se
   cita avisando que lo hizo one sec (competidor), a Raskin se lo presenta
   como "widely credited" y la máquina tragamonedas es una analogía. */
const guide = getGuide("how-to-stop-doomscrolling");

export const metadata: Metadata = guideMetadata(guide);

const FAQ = [
  {
    q: "Is doomscrolling an addiction?",
    a: "It isn’t an official diagnosis. Researchers mostly describe it as a habit: in one study, 89% of phone use started without any notification, which the authors read as learned behavior. If scrolling is hurting your sleep, work or mood, talking to a professional is a good idea.",
  },
  {
    q: "How long does it take to break the habit?",
    a: "There’s no magic number. In a study of how new habits form, it took 66 days on average for a new behavior to feel automatic, with a range from 18 to over 200 days, and missing a single day didn’t really set people back (Lally et al., 2010). That study wasn’t about phones, so treat it as a rough guide.",
  },
  {
    q: "Does turning my phone gray help?",
    a: "A little. In a one-week experiment, grayscale cut screen time by about 20 minutes a day, but people unlocked their phones just as often (Dekker & Baumgartner, 2023). It makes the feed less fun, not the checking less automatic.",
  },
  {
    q: "Can Solund block apps while I work or study?",
    a: "Yes. Start a focus session, choose the apps and how long, and decide how hard it is to leave early: Flexible lets you pause after a minute, Committed gives you 3 breaks a week, and Locked In gives you one emergency pass a month.",
  },
];

export default function Page() {
  return (
    <GuidePage
      guide={guide}
      faq={FAQ}
      answer="Stop counting on willpower and change what’s within reach. Set limits ahead of time that you can’t undo in the moment, put a pause in front of the apps that pull you in, and decide what you’ll do instead. People who handle temptation best tend to avoid it rather than fight it, and every step below works that way."
    >
      <GuideSection title="What doomscrolling looks like">
        <p>
          The word started with bad news you couldn&rsquo;t stop reading.
          Today many people use it for any feed they can&rsquo;t put down.
        </p>
        <p>
          For me it was Instagram and TikTok, and it wasn&rsquo;t one bad
          hour at night. It was any moment: at work, while studying, in the
          bathroom. I tried Screen Time limits, and within a week I was
          tapping Ignore Limit without thinking. That&rsquo;s what made me
          look at why it&rsquo;s so hard to stop, and what actually helps.
        </p>
      </GuideSection>

      <GuideSection title="Why it’s so hard to stop">
        <GuideSub title="The feed never ends">
          <p>
            Aza Raskin, widely credited with creating infinite scroll, says it
            works by removing the cue that tells you to stop. He compares it
            to a wine glass that refills itself while you&rsquo;re not looking
            (
            <Source href="https://www.npr.org/transcripts/nx-s1-5775917">
              NPR, The Indicator, 2026
            </Source>
            ). There&rsquo;s no bottom of the page to wake you up.
          </p>
        </GuideSub>
        <GuideSub title="You never know when the good post comes">
          <p>
            Rewards that arrive at unpredictable times are the hardest habits
            to break. Psychology textbooks call it a variable ratio schedule,
            and it&rsquo;s the one slot machines run on (
            <Source href="https://openstax.org/books/psychology-2e/pages/6-3-operant-conditioning">
              OpenStax, Psychology 2e
            </Source>
            ). Nobody has measured a feed exactly this way, so take it as an
            analogy, but it fits: most posts are filler, and every so often
            one is great.
          </p>
        </GuideSub>
        <GuideSub title="Most of the time, you start it">
          <p>
            Turning off notifications helps less than people expect. In a
            small study that filmed people&rsquo;s days with wearable cameras,
            89% of phone use started with no alert at all (
            <Source href="https://researchonline.lse.ac.uk/id/eprint/107820">
              Heitmayer &amp; Lahlou, Computers in Human Behavior, 2021
            </Source>
            ). The thumb moves before you decide anything.
          </p>
        </GuideSub>
        <GuideSub title="Willpower isn’t how people win">
          <p>
            People who score high on self-control don&rsquo;t seem to resist
            harder. In one study they reported resisting temptation less often
            than everyone else, and the authors&rsquo; reading is that they
            set up their lives so they don&rsquo;t have to (
            <Source href="https://pubmed.ncbi.nlm.nih.gov/22149456/">
              Hofmann et al., Journal of Personality and Social Psychology,
              2012
            </Source>
            ). That&rsquo;s the idea behind everything below.
          </p>
        </GuideSub>
      </GuideSection>

      <GuideSection title="7 things that help" id="tips">
        <GuideSub title="1. Set limits ahead of time, and make them hard to undo">
          <p>
            Decide when you&rsquo;re calm, not when the feed is open. In a
            large experiment with U.S. adults, letting people set limits on
            their social apps in advance reduced how much they used them (
            <Source href="https://www.aeaweb.org/doi/10.1257/aer.20210867">
              Allcott, Gentzkow &amp; Song, American Economic Review, 2022
            </Source>
            ). On iPhone, that&rsquo;s Screen Time with a passcode you
            don&rsquo;t know. The steps are in{" "}
            <InternalLink href="/how-to-block-apps-on-iphone">
              how to block apps on iPhone
            </InternalLink>
            .
          </p>
        </GuideSub>

        <GuideSub title="2. Put a pause in front of the app">
          <p>
            Even a short wait works. In a six-week field experiment, a
            10-second pause before opening chosen apps cut how often people
            opened them by 57%, and about one in three attempts was dropped (
            <Source href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9974409/">
              Grüning et al., PNAS, 2023
            </Source>
            ). Worth knowing: the study was run with one sec, an app that
            sells that pause, and its lead author works with them.
          </p>
        </GuideSub>

        <GuideSub title="3. Move the apps off your home screen">
          <p>
            Put social apps in a folder on the last page, or log out so
            opening one takes a password. It won&rsquo;t stop you, but it
            breaks the automatic move from unlock to feed, and that&rsquo;s
            where most scrolling starts.
          </p>
        </GuideSub>

        <GuideSub title="4. Turn the screen gray">
          <p>
            In a one-week experiment, grayscale cut screen time by about 20
            minutes a day. People still unlocked their phones just as often (
            <Source href="https://doi.org/10.1177/20501579231212062">
              Dekker &amp; Baumgartner, Mobile Media &amp; Communication, 2023
            </Source>
            ). So it makes the feed duller, but the checking habit stays. Use
            it together with something else on this list.
          </p>
        </GuideSub>

        <GuideSub title="5. Get notifications in batches, not all day">
          <p>
            In a field experiment, people who got their notifications three
            times a day felt more in control, focused better and were less
            stressed. People who got none at all felt more anxious about
            missing out (
            <Source href="https://scholars.duke.edu/publication/1402953">
              Fitz et al., Computers in Human Behavior, 2019
            </Source>
            ). Most phones let you group notifications or deliver them at set
            times; look in your notification settings.
          </p>
        </GuideSub>

        <GuideSub title="6. Keep the phone out of reach when you need to focus">
          <p>
            If you&rsquo;re working or studying, put the phone in another room
            or a bag, not face down on the desk. Researchers who study
            self-control argue that changing the situation works better than
            trying to resist inside it (
            <Source href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4736542/">
              Duckworth, Gendler &amp; Gross, Perspectives on Psychological
              Science, 2016
            </Source>
            ).
          </p>
        </GuideSub>

        <GuideSub title="7. Decide what you’ll do instead">
          <p>
            &ldquo;Don&rsquo;t scroll&rdquo; is a hard plan to follow.
            &ldquo;When I sit on the couch, I read two pages&rdquo; is easier,
            because it gives your hands a job. Pick something you can do in the
            exact spot where you usually scroll.
          </p>
        </GuideSub>
      </GuideSection>

      <GuideSection title="Start with the morning">
        <p>
          If you only fix one moment, make it the first one. In a 2026 survey
          of 6,615 people, how early someone first grabbed their phone in the
          morning was linked to problematic phone use, while bedtime use
          wasn&rsquo;t (
          <Source href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13156678/">
            Wickord et al., Addictive Behaviors Reports, 2026
          </Source>
          ). It&rsquo;s a correlation, not proof that the morning causes the
          rest, but it&rsquo;s the easiest place to start. We have more on
          that in{" "}
          <InternalLink href="/how-to-stop-scrolling-in-bed">
            how to stop scrolling in bed
          </InternalLink>
          .
        </p>
      </GuideSection>

      <GuideSection title="Where Solund fits">
        <p>
          I built Solund because limits I could dismiss didn&rsquo;t work for
          me. It does tips 1 and 6 for you, on two schedules.
        </p>
        <p>
          <Strong>In the morning,</Strong> the apps you pick stay locked after
          your alarm until you get out of bed and walk 15, 30 or 50 steps.
          The alarm turns off normally, and there&rsquo;s an emergency unlock
          for real emergencies.
        </p>
        <p>
          <Strong>During the day,</Strong> you start a focus session for work
          or study, choose the apps and how long, and decide how hard it is to
          leave early, from a pause after one minute to no breaks and one
          emergency pass a month.
        </p>
        <p>
          iPhone only. {PRICING.trialDays} days free, then {PRICING.annual} a
          year. If the free steps above are enough for you, that&rsquo;s a
          good outcome too.
        </p>
      </GuideSection>
    </GuidePage>
  );
}
