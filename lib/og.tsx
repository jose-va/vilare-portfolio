/* eslint-disable @next/next/no-img-element -- Satori (next/og) solo admite <img> */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

export type OgShot = "michi" | "nido";

const b64 = (buf: Buffer, type: string) => `data:${type};base64,${buf.toString("base64")}`;

// Cada archivo se lee con su ruta literal para que Vercel lo incluya en la función que genera la imagen.
const readLogo = async () => b64(await readFile(join(process.cwd(), "public/brand/vilare-mark.svg")), "image/svg+xml");
const readShot = async (shot: OgShot) =>
  shot === "michi"
    ? b64(await readFile(join(process.cwd(), "public/og/michi.jpg")), "image/jpeg")
    : b64(await readFile(join(process.cwd(), "public/og/nido.jpg")), "image/jpeg");

/** Imagen para compartir en redes (LinkedIn, WhatsApp, X…): fondo claro, logo, título y, si hay, una captura. */
export async function ogImage({
  eyebrow,
  title,
  subtitle,
  shot,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  shot?: OgShot;
}) {
  const logo = await readLogo();
  const screenshot = shot ? await readShot(shot) : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(135deg, #f6f8fb 0%, #e3eefa 55%, #f3eefb 100%)",
          color: "#12151c",
          padding: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: screenshot ? 560 : 1072 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img src={logo} height={44} width={52} alt="" />
            <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>vilare</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 24, color: "#3f6a9c", marginBottom: 18 }}>{eyebrow}</span>
            <span style={{ fontSize: screenshot ? 54 : 70, fontWeight: 700, lineHeight: 1.05, letterSpacing: -1.5 }}>{title}</span>
            <span style={{ fontSize: 26, color: "#5a6372", marginTop: 22, lineHeight: 1.35 }}>{subtitle}</span>
          </div>
          <span style={{ fontSize: 24, color: "#5a6372" }}>vilare.online</span>
        </div>
        {screenshot && (
          <div
            style={{
              display: "flex",
              marginLeft: 48,
              alignSelf: "center",
              padding: 10,
              borderRadius: 22,
              background: "rgba(255,255,255,0.75)",
              border: "1px solid rgba(255,255,255,0.9)",
              boxShadow: "0 24px 60px -20px rgba(16,24,40,0.35)",
            }}
          >
            <img src={screenshot} width={470} height={222} style={{ borderRadius: 14, objectFit: "cover" }} alt="" />
          </div>
        )}
      </div>
    ),
    OG_SIZE,
  );
}
