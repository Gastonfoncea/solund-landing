/**
 * SEO 15/12 (plan del playbook, punto 11): IndexNow. Le avisa a Bing (y a
 * Yandex, Seznam, Naver) que las páginas del sitio cambiaron, sin esperar a
 * que pase su bot. Bing es el índice que usa ChatGPT para buscar.
 *
 * Lo corre `.github/workflows/indexnow.yml` cuando Vercel termina un deploy
 * de producción. Manda todas las URLs del sitemap: son pocas y avisar de más
 * no penaliza. A mano: `node scripts/indexnow.mjs`.
 *
 * La clave es pública por diseño: IndexNow la verifica pidiendo
 * `https://www.solund.app/<clave>.txt` (está en `public/`). Si se cambia,
 * cambia el nombre y el contenido de ese archivo y esta constante.
 */
const KEY = "cb506c35806a2a149a3c531df4fd02c3";
const SITE = "https://www.solund.app";
const HOST = new URL(SITE).host;

const sitemap = await fetch(`${SITE}/sitemap.xml`);
if (!sitemap.ok) {
  console.error(`No pude leer el sitemap: HTTP ${sitemap.status}`);
  process.exit(1);
}
const urlList = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].trim())
  .filter((u) => new URL(u).host === HOST);

if (urlList.length === 0) {
  console.error("El sitemap no tiene URLs del sitio.");
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList,
  }),
});

// 200 = recibido; 202 = recibido, la clave todavía se está validando.
console.log(`IndexNow: HTTP ${res.status} para ${urlList.length} URLs`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
