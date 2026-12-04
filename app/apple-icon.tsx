import { ImageResponse } from "next/og";
import { RAYS } from "@/app/components/sun";

/* STE-152: el ícono en PNG. Hace de apple-touch-icon y de `logo` del
   `Organization` en el JSON-LD (Google no toma SVG ahí). Es el mismo dibujo
   que `app/icon.svg`: el sol del ícono de la app sobre grafito. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#15100F",
        }}
      >
        <svg width="180" height="180" viewBox="0 0 1040 1040">
          <path d={RAYS} fill="#FF6E2C" />
          <circle cx="520" cy="520" r="231.6" fill="#FF6E2C" />
          <circle cx="520" cy="520" r="184.8" fill="#FFB870" />
          <circle cx="520" cy="520" r="130" fill="#FFF3E2" />
        </svg>
      </div>
    ),
    size,
  );
}
