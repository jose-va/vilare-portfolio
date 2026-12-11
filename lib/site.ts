/**
 * Datos del portfolio. Todo el contenido editable vive aquí:
 * cambia un dato en este archivo y se actualiza en toda la web.
 */

export const SITE_URL = "https://vilare.es"; // TODO: cambiar por el dominio definitivo antes de desplegar

export const PROFILE = {
  brand: "Vilare",
  fullName: "Jose Manuel Vilchez Arenas",
  role: "Desarrollador web full stack",
  location: "Jaén · Granada",
  photo: "/images/jose-manuel-vilchez.webp",
  summary:
    "Desarrollador full stack especializado en Java, Spring Boot, TypeScript y Next.js. Diseño y construyo webs reales para negocios locales: rápidas, cuidadas y fáciles de gestionar.",
  aiSummary:
    "Trabajo con orquestación de agentes de IA siguiendo un flujo guiado por especificaciones (SDD), con OpenCode, distintos LLM y conexiones MCP.",
} as const;

export const CONTACT = {
  phone: "634897458",
  phoneDisplay: "634 89 74 58",
  phoneIntl: "+34634897458",
  email: "josemanuelvilchezarenas@gmail.com",
  whatsappText:
    "Hola Jose Manuel, he visto tu portfolio y me interesa una página web para mi negocio.",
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
      "Michi Sushi es un café y sushi bar junto al campus de Cartuja, en Granada. El objetivo era sustituir las reservas por teléfono y la carta en papel por una plataforma propia que el equipo pudiera gestionar sin depender de nadie.",
      "El front-end está hecho con Next.js y se comunica con una API REST en Java y Spring Boot sobre MongoDB. Usa renderizado estático, híbrido y granular para que la web cargue rápido y posicione bien en Google.",
    ],
    features: [
      "Reserva de mesa en dos pasos con calendario, comensales y comprobación de disponibilidad",
      "Carta con buscador, filtros por categoría y alérgenos, paginación y favoritos",
      "Inicio de sesión con Google (OAuth 2.0) y perfiles con distintos roles",
      "Panel de administración de reservas y productos",
      "Ubicación con Google Maps y reseñas de Google (Places API)",
      "Pedidos a domicilio enlazados con Uber Eats y Glovo",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Java", "Spring Boot", "MongoDB", "Google OAuth 2.0"],
    glow: "rgba(240, 150, 70, 0.35)",
    shots: {
      desktop: [
        { src: "/projects/michi-home.webp", alt: "Página de inicio de Michi Sushi Granada" },
        { src: "/projects/michi-carta.webp", alt: "Carta de Michi Sushi con precios y alérgenos" },
      ],
      mobile: { src: "/projects/michi-mobile.webp", alt: "Michi Sushi Granada en el móvil" },
      video: {
        src: "/projects/michi-reserva.mp4",
        poster: "/projects/michi-reserva-poster.webp",
        label: "Flujo de reserva en el móvil",
      },
    },
  },
  {
    slug: "el-nido-fusion-food",
    name: "El Nido Fusión Food",
    tagline: "Web para un restaurante de cocina filipina de fusión",
    status: "development",
    statusLabel: "En desarrollo",
    period: "2026 – actualidad",
    domain: "elnidofusionfood.es",
    url: null, // TODO: añadir https://elnidofusionfood.es cuando esté publicada
    repo: null,
    summary:
      "Web para un restaurante filipino de fusión en el Zaidín (Granada), escalando la arquitectura de Michi a la lógica de un nuevo negocio.",
    description: [
      "El Nido Fusión Food es un restaurante de cocina filipina de fusión en el Zaidín, Granada. Su web parte de la base de Michi, pero con una identidad propia en negro y dorado y una lógica de negocio distinta.",
      "Lo estoy desarrollando con un flujo guiado por especificaciones: cada funcionalidad tiene su spec, su plan y sus tareas, y se valida con tests antes de darla por terminada.",
    ],
    features: [
      "Carta digital con filtros por alérgenos y categorías, y carta en PDF descargable",
      "Página «Dónde estamos» con Google Maps y reseñas de Google",
      "Panel de administración para activar, desactivar y editar productos",
      "Perfiles de usuario con inicio de sesión",
      "Página «Sobre nosotros» con la historia del restaurante",
      "Tests con Vitest y Testing Library",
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
    title: "Tu web, a medida",
    text: "Diseño y desarrollo una web propia para tu negocio, adaptada al móvil y lista para aparecer en Google.",
    icon: "layout",
  },
  {
    title: "Carta y reservas online",
    text: "Carta digital con alérgenos, reservas de mesa y panel para que tú mismo cambies precios y platos.",
    icon: "calendar",
  },
  {
    title: "Contenido que vende",
    text: "Fotos de producto, vídeos para redes y diseños para tu local con Canva, Photoroom y CapCut.",
    icon: "sparkles",
  },
  {
    title: "Publicación y dominio",
    text: "Me encargo del dominio, el despliegue y el SEO básico para que tu web esté en marcha desde el primer día.",
    icon: "rocket",
  },
] as const;

export const CREATIVE_TOOLS = [
  { name: "Canva", text: "Cartas, cartelería, logos y posts para redes con tu identidad visual." },
  { name: "Photoroom", text: "Fotos de producto con fondo limpio y profesional, listas para la web." },
  { name: "CapCut", text: "Vídeos cortos para Instagram y TikTok que enseñan tu negocio." },
] as const;

export const WEB_TYPES = [
  "Web de presentación",
  "Carta digital",
  "Reservas online",
  "Tienda online",
] as const;

export const EXTRAS = ["Fotos de producto", "Vídeos para redes", "Diseño gráfico", "Dominio y hosting"] as const;

export const STACK = [
  { group: "Front-end", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"] },
  { group: "Back-end", items: ["Java", "Spring Boot", "API REST", "MongoDB", "OAuth 2.0"] },
  { group: "Despliegue", items: ["Vercel", "Git y GitHub", "SEO técnico", "Google Maps y Places API"] },
  { group: "IA y flujo", items: ["OpenCode", "LLM", "MCP", "Desarrollo guiado por specs"] },
] as const;

export const EXPERIENCE = [
  {
    title: "Desarrollador full stack (prácticas)",
    org: "Petroprix",
    place: "Martos, Jaén",
    period: "03/2026 – 06/2026",
    text: "Back-end con Java y Spring Boot, y front-end con TypeScript y Next.js.",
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
    text: "Orquestación de agentes con un flujo guiado por especificaciones (SDD), creación de skills y conexiones MCP.",
  },
  {
    title: "Next.js: el framework de React",
    org: "Fernando Herrera",
    period: "04/2026",
    text: "Renderizado estático, híbrido y granular, pensado para SEO, CMS y comercio electrónico.",
  },
  {
    title: "shadcn/ui: componentes personalizables",
    org: "Fernando Herrera",
    period: "04/2026",
    text: "Interfaces modernas con una librería de componentes lista para producción.",
  },
] as const;

export const LANGUAGES = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "B1 · Cambridge Preliminary" },
] as const;

export function whatsappUrl(text: string = CONTACT.whatsappText) {
  return `https://wa.me/${CONTACT.phoneIntl.replace("+", "")}?text=${encodeURIComponent(text)}`;
}
