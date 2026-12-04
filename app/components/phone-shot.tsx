import Image, { type StaticImageData } from "next/image";

/**
 * Una captura de la app dentro de un iPhone simple: bisel grafito, esquinas
 * de pantalla redondeadas y un filete claro que la separa del fondo de
 * noche. Sin notch dibujado: la Dynamic Island ya está en la captura.
 *
 * Todo se mide en `cqw` (ancho del contenedor), así el bisel y las esquinas
 * guardan la proporción del teléfono en cualquier tamaño. El ancho lo pone
 * `className`. Para recortarlo (el teléfono "saliendo" del borde de una
 * banda), `className` le da además un `aspect-*` más bajo que el teléfono: el
 * contenedor corta lo que sobra abajo.
 */
export function PhoneShot({
  src,
  alt,
  sizes,
  className = "",
}: {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`@container overflow-hidden ${className}`}>
      <div className="rounded-[15cqw] bg-surface p-[2.75cqw] ring-1 ring-ink/15 ring-inset">
        <Image
          src={src}
          alt={alt}
          sizes={sizes}
          className="block h-auto w-full rounded-[12.5cqw]"
        />
      </div>
    </div>
  );
}
