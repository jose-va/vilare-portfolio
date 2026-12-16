import { ogImage, OG_SIZE } from "@/lib/og";

export const alt = "Páginas web para restaurantes en Granada y Jaén";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: "Para restaurantes y bares",
    title: "Páginas web para restaurantes en Granada y Jaén",
    subtitle: "Carta digital con QR y alérgenos, reservas online y panel para cambiar platos y precios.",
    shot: "nido",
  });
}
