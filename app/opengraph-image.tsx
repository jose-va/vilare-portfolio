import { ogImage, OG_SIZE } from "@/lib/og";

export const alt = "Vilare · Desarrollo web en Granada y Jaén";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: "Jose Manuel Vilchez Arenas · Desarrollador web",
    title: "Desarrollo web en Granada y Jaén",
    subtitle: "Páginas web a medida para restaurantes, bares y comercios: carta digital, reservas online y SEO.",
    shot: "michi",
  });
}
