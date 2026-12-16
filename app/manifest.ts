import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vilare · Desarrollo web en Granada y Jaén",
    short_name: "Vilare",
    description: "Páginas web a medida para restaurantes, bares y comercios de Granada y Jaén.",
    start_url: "/",
    display: "browser",
    background_color: "#f6f8fb",
    theme_color: "#f6f8fb",
    lang: "es-ES",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
