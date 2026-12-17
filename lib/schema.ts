/**
 * Datos estructurados (JSON-LD) de la web.
 * Ayudan a Google y a los asistentes de IA a entender quién eres, qué ofreces y qué proyectos has hecho.
 * Valídalos en https://validator.schema.org y en https://search.google.com/test/rich-results
 */
import { CONTACT, LINKS, PROJECTS, SITE_URL, type Project } from "@/lib/site";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SERVICE_ID = `${SITE_URL}/#service`;

const sameAs = LINKS.map((l) => l.href).filter((h): h is string => Boolean(h));

const areaServed = [
  { "@type": "City", name: "Granada", containedInPlace: { "@type": "AdministrativeArea", name: "Andalucía" } },
  { "@type": "City", name: "Jaén", containedInPlace: { "@type": "AdministrativeArea", name: "Andalucía" } },
];

export function personSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Jose Manuel Vilchez Arenas",
    alternateName: "Vilare",
    jobTitle: "Desarrollador web full stack",
    url: SITE_URL,
    email: `mailto:${CONTACT.email}`,
    telephone: CONTACT.phoneIntl,
    sameAs,
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "IES Fernando III",
      address: { "@type": "PostalAddress", addressLocality: "Martos", addressRegion: "Jaén", addressCountry: "ES" },
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: "Técnico Superior en Desarrollo de Aplicaciones Web (DAW)",
      credentialCategory: "Formación Profesional de Grado Superior",
    },
    knowsAbout: ["Desarrollo web", "Next.js", "React", "TypeScript", "Tailwind CSS", "Java", "Spring Boot", "MongoDB", "SEO"],
    knowsLanguage: ["es", "en"],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "Vilare",
    alternateName: "Vilare · Desarrollo web en Granada y Jaén",
    inLanguage: "es-ES",
    publisher: { "@id": PERSON_ID },
  };
}

export function serviceSchema() {
  return {
    "@type": "Service",
    "@id": SERVICE_ID,
    name: "Diseño y desarrollo de páginas web en Granada y Jaén",
    serviceType: "Diseño y desarrollo web",
    description:
      "Páginas web a medida para comercios y restaurantes de Granada y Jaén: carta digital con alérgenos, reservas online, panel de administración, fotos y vídeos para redes, dominio, publicación y SEO básico.",
    provider: { "@id": PERSON_ID },
    areaServed,
    url: SITE_URL,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de desarrollo web",
      itemListElement: [
        "Página web a medida",
        "Carta digital y reservas online para restaurantes",
        "Fotos, vídeos y diseño para redes",
        "Dominio, publicación y SEO básico",
      ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
  };
}

export function projectSchema(p: Project) {
  return {
    "@type": "CreativeWork",
    "@id": `${SITE_URL}/proyectos/${p.slug}#proyecto`,
    name: `Página web de ${p.name}`,
    description: p.summary,
    url: p.url ?? `${SITE_URL}/proyectos/${p.slug}`,
    creator: { "@id": PERSON_ID },
    creativeWorkStatus: p.status === "online" ? "Publicado" : "En desarrollo",
    keywords: p.stack.join(", "),
    image: p.shots.desktop.map((s) => `${SITE_URL}${s.src}`),
    about: {
      "@type": "Restaurant",
      name: p.name,
      address: { "@type": "PostalAddress", addressLocality: "Granada", addressCountry: "ES" },
      ...(p.url ? { url: p.url } : {}),
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

/** Portada: quién eres, la web, tu servicio y tus proyectos. */
export function homeSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [websiteSchema(), personSchema(), serviceSchema(), ...PROJECTS.map(projectSchema)],
  };
}

/** Página dedicada de contacto. */
export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contacto#webpage`,
        url: `${SITE_URL}/contacto`,
        name: "Contacto | Vilare",
        description:
          "Contacta con Vilare por WhatsApp, teléfono o correo para proyectos web en Granada y Jaén, o pide presupuesto a medida.",
        inLanguage: "es-ES",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
      breadcrumbSchema([
        { name: "Inicio", path: "/" },
        { name: "Contacto", path: "/contacto" },
      ]),
    ],
  };
}
