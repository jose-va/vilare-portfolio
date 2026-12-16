/**
 * Datos del portfolio. Todo el contenido editable vive aquí:
 * cambia un dato en este archivo y se actualiza en toda la web.
 */

export const SITE_URL = "https://vilare.online";

export const PROFILE = {
  brand: "Vilare",
  fullName: "Jose Manuel",
  role: "Desarrollador web full stack",
  location: "Jaén · Granada",
  photo: "/images/jose-manuel-vilchez.webp",
  summary:
    "Desarrollador full stack especializado en Java, Spring Boot, TypeScript y Next.js. Diseño y construyo páginas web para negocios locales: rápidas, funcionales y fáciles de gestionar.",
  aiSummary:
    "Desarrollo con agentes de IA siguiendo un flujo guiado por especificaciones (SDD): cada funcionalidad pasa por especificación, plan, tareas y tests. Trabajo con OpenCode, Claude Code, distintos LLM, skills propias y conexiones MCP.",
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
  /** Título y descripción para Google. Si faltan, se usan el nombre y el resumen. */
  seoTitle?: string;
  seoDescription?: string;
  shots: {
    desktop: { src: string; alt: string }[];
    mobile: { src: string; alt: string };
    video?: { src: string; poster: string; label: string };
  };
};

export const PROJECTS: Project[] = [
  {
    slug: "michi-sushi-granada",
    seoTitle: "Michi Sushi Granada: web con reservas y carta",
    seoDescription:
      "Caso real: la web de Michi Sushi Granada, con reservas online, carta con alérgenos, acceso mediante Google y panel de administración, integración de Google Maps.",
    name: "Michi Sushi Granada",
    tagline: "Plataforma web para un sushi bar de Granada",
    status: "online",
    statusLabel: "En producción",
    period: "05/2026 – 11/2026",
    domain: "michisushigranada.es",
    url: "https://michisushigranada.es",
    repo: "https://github.com/jose-va/michi-app",
    summary:
      "Web de reservas y carta digital de Michi Sushi Granada, un sushi bar junto al campus de Cartuja, publicada en michisushigranada.es.",
    description: [
      "Michi Sushi Granada es un sushi bar junto al campus universitario de Cartuja, en Granada. Su web sustituye las reservas por teléfono y la carta impresa: los clientes reservan mesa online y consultan la carta con alérgenos, y el equipo gestiona reservas y productos desde su propio panel de administración.",
      "El front-end está hecho con Next.js, TypeScript, Tailwind CSS y shadcn/ui, y se comunica con una API REST en Java y Spring Boot sobre MongoDB. Los cambios en la carta se sincronizan con Uber Eats a través de su API, y cada reserva genera avisos automáticos por WhatsApp y correo electrónico.",
    ],
    features: [
      "Reserva de mesa en dos pasos con calendario interactivo, comensales y comprobación de disponibilidad",
      "Notificaciones automáticas a los clientes mediante Whatsapp y correo electrónico",
      "Carta con filtros por categoría y alérgenos, buscador, paginación y favoritos",
      "Inicio de sesión con Google (OAuth 2.0) y perfiles con distintos roles",
      "Panel de administración de reservas y productos, así como notificaciones PWA a los administradores",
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
    seoTitle: "El Nido Fusión Food: web para restaurante filipino",
    seoDescription:
      "La web de El Nido Fusión Food, restaurante filipino de fusión en el Zaidín (Granada), con carta digital, alérgenos, mapa y reseñas de Google, así como panel de gestión.",
    name: "El Nido Fusión Food",
    tagline: "Web para un restaurante de cocina filipina",
    status: "development",
    statusLabel: "En desarrollo",
    period: "2026 – actualidad",
    domain: "elnidofusionfood.es",
    url: null, // TODO: añadir https://elnidofusionfood.es cuando esté publicada
    repo: null,
    summary:
      "Web de El Nido Fusión Food, restaurante de cocina filipina de fusión en el Zaidín (Granada), en desarrollo con Next.js y Spring Boot sobre la base técnica de Michi Sushi Granada.",
    description: [
      "El Nido Fusión Food es un restaurante de cocina filipina de fusión en el barrio del Zaidín, en Granada. Su web reutiliza la arquitectura de Michi Sushi Granada (Next.js en el front-end y una API REST en Spring Boot), con identidad visual propia en negro y dorado y la lógica de negocio de otro restaurante.",
      "La desarrollo con un flujo guiado por especificaciones (SDD): cada funcionalidad tiene su especificación, su plan, sus tareas y sus tests con Vitest y Testing Library antes de darse por terminada.",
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
    title: "Página web a medida",
    text: "Programo cada web desde cero con Next.js, adaptada al móvil y preparada para posicionar en Google desde el primer día.",
    icon: "layout",
  },
  {
    title: "Carta digital y reservas online",
    text: "Carta con filtros por categoría y alérgenos, reserva de mesa con comprobación de disponibilidad y un panel de administración para que cambies tú mismo platos, precios y reservas.",
    icon: "calendar",
  },
  {
    title: "Fotos, vídeos y diseño",
    text: "Fotos de producto con Photoroom, vídeos para Instagram y TikTok con CapCut, y carteles y posts con Canva, siempre con la identidad visual de tu negocio.",
    icon: "sparkles",
  },
  {
    title: "Dominio, publicación y SEO básico",
    text: "Registro el dominio, publico la web en Vercel y configuro el SEO básico (títulos, descripciones y alta en Google) para que esté en marcha desde el primer día.",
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
