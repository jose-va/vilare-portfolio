import type { MetadataRoute } from "next";
import { PROJECTS, SITE_URL } from "@/lib/site";

// Solo páginas indexables. Sin lastModified a propósito: una fecha que no cambia con el contenido real confunde a Google.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/paginas-web-restaurantes` },
    { url: `${SITE_URL}/contacto` },
    ...PROJECTS.map((p) => ({ url: `${SITE_URL}/proyectos/${p.slug}` })),
  ];
}
