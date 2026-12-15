/**
 * Datos del portfolio. Todo el contenido editable vive aquí:
 * cambia un dato en este archivo y se actualiza en toda la web.
 */

export const SITE_URL = "https://vilaredev.es";

export const PROFILE = {
  brand: "Vilare",
  fullName: "Jose Manuel",
  role: "Desarrollador web full stack",
  location: "Jaén · Granada",
  photo: "/images/jose-manuel-vilchez.webp",
  summary:
    "Desarrollador full stack especializado en Java, Spring Boot, TypeScript y Next.js. Diseño y construyo páginas web para negocios locales: rápidas, funcionales y fáciles de gestionar.",
  aiSummary:
    "Trabajo con orquestación de agentes siguiendo un flujo guiado por especificaciones (SDD), con OpenCode junto con distintos LLM, Claude CLI, skills personalizadas y conexiones MCP.",
} as const;

export const CONTACT = {
  phone: "634897458",
  phoneDisplay: "634 89 74 58",
  phoneIntl: "+34634897458",
  email: "josemanuelvilchezarenas@gmail.com",
  whatsappText:
    "Hola Jose, he visto tu portfolio y me interesa una página web para mi negocio. ¿Me podrías dar más información sobre tus servicios?",
} as const;

export type ProfileLink = {
  label: string;
  handle: string;
  href: string | null; // null = aún sin enlace, no se muestra
};

export const LINKS: ProfileLink[] = [
  { label: "LinkedIn", handle: "in/vilare", href: "https://www.linkedin.com/in/vilare" },
  { label: "GitHub", handle: "jose-va", href: "https://github.com/jose-va" },
  // TODO: pega aquí las URL de tus perfiles públicos
  { label: "InfoJobs", handle: "Perfil profesional", href: null },
  { label: "Tecnoempleo", handle: "Perfil profesional", href: null },
];

export const CV = [
  { label: "CV en español", lang: "ES", href: "/cv/CV-Jose-Manuel-Vilchez-Arenas-ES.pdf" },
  { label: "CV in English", lang: "EN", href: "/cv/CV-Jose-Manuel-Vilchez-Arenas-EN.pdf" },
] as const;

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  status: "online" | "development";
  statusLabel: string;
  period: string;
  /** Dominio que se muestra en la barra del navegador de la vista previa. */
  domain: string;
  url: string | null;
  repo: string | null;
  summary: string;
  description: string[];
  features: string[];
  stack: string[];
  /** Color de la marca del proyecto, solo para el brillo del marco. */
  glow: string;
  shots: {
    desktop: { src: string; alt: string }[];
    mobile: { src: string; alt: string };
    video?: { src: string; poster: string; label: string };
  };
};

export const PROJECTS: Project[] = [
  {
    slug: "michi-sushi-granada",
    name: "Michi Sushi Granada",
    tagline: "Plataforma web para un sushi bar de Granada",
    status: "online",
    statusLabel: "En producción",
    period: "05/2026 – 11/2026",
    domain: "michisushigranada.es",
    url: "https://michisushigranada.es",
    repo: "https://github.com/jose-va/michi-app",
    summary:
      "Solución real para digitalizar la gestión de un bar de sushi: reservas, carta y administración, todo en un mismo sitio.",
    description: [
      "Michi Sushi es bar junto al campus universitario de Cartuja, en Granada. El objetivo era sustituir las reservas por teléfono y digitalizar la carta en una plataforma web propia que pudieran gestionar todo sin depender de nadie.",
      "El front-end está hecho con Next.js y se comunica con una API REST Spring Boot sobre una base de datos MongoDB. Usa renderizado estático, híbrido y granular para que la web cargue rápido y posicione bien en los resultados de Google.",
    ],
    features: [
      "Reserva de mesa en dos pasos con calendario interactivo, comensales y comprobación de disponibilidad",
      "Notificaciones automáticas a los clientes mediante Whatsapp y correo electrónico",
      "Carta con filtros por categoría y alérgenos, buscador, paginación y favoritos",
      "Inicio de sesión con Google (OAuth 2.0) y perfiles con distintos roles",
      "Panel de administración de reservas y productos, así como notificaciones PWA a los adminitradores",
      "Página «Dónde estamos» integrada Google Maps y reseñas de Google Places (API)",
      "Sincronización de todos los cambios en la carta con Uber Eats API",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Java", "Spring Boot", "MongoDB", "Google OAuth 2.0"],
    glow: "rgba(240, 150, 70, 0.35)",
    shots: {
      desktop: [
        { src: "/projects/michi-home.webp", alt: "Página de inicio de Michi Sushi Granada" },
        { src: "/projects/michi-carta.webp", alt: "Carta de Michi Sushi" },
      ],
      mobile: { src: "/projects/michi-mobile.webp", alt: "Michi Sushi Granada en aplicación móvil" },
    },
  },
  {
    slug: "el-nido-fusion-food",
    name: "El Nido Fusión Food",
    tagline: "Web para un restaurante de cocina filipina",
    status: "development",
    statusLabel: "En desarrollo",
    period: "2026 – actualidad",
    domain: "elnidofusionfood.es",
    url: null, // TODO: añadir https://elnidofusionfood.es cuando esté publicada
    repo: null,
    summary:
      "Plataforma para un restaurante filipino de fusión en el Zaidín (Granada), adaptando la lógica de negocio.",
    description: [
      "El Nido Fusión Food es un restaurante de cocina filipina de fusión en el Zaidín, Granada. Su página web tiene identidad propia y una lógica de negocio distinta.",
      "La estoy desarrollando siguiendo un flujo guiado por especificaciones: cada funcionalidad tiene su propia especificación, plan, tareas e implementación, así como validación con tests.",
    ],
    features: [
      "Carta digital con filtros por categorías y alérgenos, buscador, paginación y favoritos",
      "Página «Dónde estamos» integrada Google Maps y reseñas de Google Places (API)",
      "Panel de administración para gestionar integramente todos los productos de la carta",
      "Perfiles de usuario con inicio de sesión mediante Google (OAuth 2.0) y roles.",
      "Página «Sobre nosotros» con la historia del restaurante.",
      "Tests mediante Vitest y Testing Library",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Java", "Spring Boot", "Vitest"],
    glow: "rgba(212, 168, 70, 0.35)",
    shots: {
      desktop: [{ src: "/projects/nido-home.webp", alt: "Página de inicio de El Nido Fusión Food" }],
      mobile: { src: "/projects/nido-mobile.webp", alt: "El Nido Fusión Food en el móvil" },
    },
  },
];

export const SERVICES = [
  {
    title: "Tu página web, a medida",
    text: "Diseño y desarrollo una página web propia para tu negocio, adaptada al móvil y lista para posicionar en los resultados de Google.",
    icon: "layout",
  },
  {
    title: "Digitalización del negocio",
    text: "Carta digital con filtros por categorías y alérgenos, buscador, paginación y favoritos. Sistema de reserva de mesas y panel de administración para que tú mismo gestiones todo.",
    icon: "calendar",
  },
  {
    title: "Contenido web que vende",
    text: "Fotos de producto, vídeos para redes y diseños para tu página web con identidad propia y las mejores tecnologías: Photoroom, Canva y CapCut.",
    icon: "sparkles",
  },
  {
    title: "Publicación y dominio",
    text: "Me encargo de adquirir el dominio, desplegarlo y aplicar el SEO básico para que la web esté en marcha desde el primer día.",
    icon: "rocket",
  },
] as const;

export const CREATIVE_TOOLS = [
  { name: "Photoroom", text: "Fotos de tus productos con fondo limpio, elegante y profesional, listas para la web." },
  { name: "Canva", text: "Carteles, logotipos y posts para redes sociales con tu identidad visual." },
  { name: "CapCut", text: "Vídeos cortos para Instagram y TikTok que enseñan tu página web y tu negocio." },
] as const;

export const WEB_TYPES = ["Web de presentación", "Carta digital", "Reservas online"] as const;

export const EXTRAS = [
  "Inicio de sesión con Google",
  "Sistema de reservas",
  "Notificaciones por móvil y correo electrónico",
] as const;

export const STACK = [
  { group: "Front-end", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"] },
  { group: "Back-end", items: ["Java", "Spring Boot", "API REST", "MongoDB", "OAuth 2.0"] },
  { group: "Despliegue", items: ["Vercel", "GitHub", "SEO", "Google Maps API", "Places API"] },
  { group: "IA y flujo", items: ["OpenCode", "LLM", "MCP", "Specification Driven Development", "CLI"] },
] as const;

export const EXPERIENCE = [
  {
    title: "Desarrollador full stack (prácticas)",
    org: "Petroprix",
    place: "Martos, Jaén",
    period: "03/2026 – 06/2026",
    text: "Desarrollé un back-end con Java y Spring Boot, así como un front-end con Next.js y Typescript",
  },
] as const;

export const EDUCATION = [
  {
    title: "Técnico Superior en Desarrollo de Aplicaciones Web (DAW)",
    org: "IES Fernando III",
    place: "Martos, Jaén",
    period: "09/2024 – 06/2026",
    text: "Diseño web, front-end, back-end, bases de datos y despliegue de aplicaciones web.",
  },
  {
    title: "Bachillerato Tecnológico",
    org: "San Antonio de Padua",
    place: "Martos, Jaén",
    period: "09/2016 – 06/2018",
    text: null,
  },
] as const;

export const COURSES = [
  {
    title: "Iniciación al desarrollo con IA",
    org: "BIG school",
    period: "10/2026",
    text: "Orquestación de agentes siguiendo un flujo guiado por especificaciones (SDD), creación de nuevas skills y conexiones MCP.",
  },
  {
    title: "Next.js: el framework de React",
    org: "Fernando Herrera",
    period: "04/2026",
    text: "Renderizado estático, híbrido y granular, pensado para SEO, CMS y e-commerce.",
  },
  {
    title: "shadcn/ui: componentes personalizables",
    org: "Fernando Herrera",
    period: "04/2026",
    text: "Interfaces modernas con una librería de componentes personalizables y lista para producción.",
  },
] as const;

export const LANGUAGES = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "B1 · Cambridge Preliminary English" },
] as const;

export function whatsappUrl(text: string = CONTACT.whatsappText) {
  return `https://wa.me/${CONTACT.phoneIntl.replace("+", "")}?text=${encodeURIComponent(text)}`;
}
