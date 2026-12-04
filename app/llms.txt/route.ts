import { FACTS } from "@/app/lib/facts";
import { FAQ, FAQ_PAGE } from "@/app/lib/faq";
import { GUIDES, guideUrl } from "@/app/lib/guides";
import { SITE } from "@/app/lib/site";

/* STE-154: `/llms.txt` (formato de llmstxt.org). Es barato y no es palanca
   (ver el research SEO-AEO de noviembre), así que no tiene texto propio: los
   hechos salen de `app/lib/facts.ts` (los mismos que "Solund at a glance" en
   la home) y las URLs del registro de guías. Estático: se genera en el build. */
export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${SITE.name}`,
    "",
    `> ${FACTS[0].value}`,
    "",
    ...FACTS.slice(1).map(({ label, value }) => `- ${label}: ${value}`),
    `- App Store: ${SITE.appStoreListingUrl}`,
    `- Support: ${SITE.supportEmail}`,
    "",
    "## Pages",
    "",
    `- [Home](${SITE.url}/): what Solund does, how it works, price and FAQ`,
    `- [${FAQ_PAGE.name}](${SITE.url}${FAQ_PAGE.path}): all ${FAQ.length} questions about Solund, with full answers`,
    ...GUIDES.map((g) => `- [${g.h1}](${guideUrl(g)}): ${g.description}`),
    "",
    "## Optional",
    "",
    `- [Privacy Policy](${SITE.url}/privacy)`,
    `- [Terms of Use](${SITE.url}/terms)`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
