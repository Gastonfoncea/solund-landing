/**
 * El CTA al App Store. Naranja con texto `onsignal` (6.3:1): el naranja se
 * gasta acá, en las bandas y en el sol, y en nada más.
 *
 * Pendiente: el badge oficial de Apple ("Download on the App Store", SVG de
 * Apple Marketing Resources). No está en el repo; cuando esté, reemplaza a
 * este botón sin tocar los `href` (cada página pasa el suyo, con su `ct`).
 */
export function StoreButton({
  href,
  className = "",
}: {
  href: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center rounded-xl bg-signal px-7 py-4 text-[0.95rem] font-bold text-onsignal transition-colors duration-200 ease-[var(--ease-out-swift)] hover:bg-flare ${className}`}
    >
      Download on the App Store
    </a>
  );
}
