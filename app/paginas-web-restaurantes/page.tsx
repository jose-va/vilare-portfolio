import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bike,
  CalendarCheck,
  Camera,
  MapPinned,
  QrCode,
  SlidersHorizontal,
} from "lucide-react";
import { BrowserFrame, PhoneFrame } from "@/components/device-frames";
import { QuoteBuilder } from "@/components/quote-builder";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { PROJECTS } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, PERSON_ID, SERVICE_ID } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Páginas web para restaurantes en Granada y Jaén",
  description:
    "Páginas web a medida para comercios y restaurantes de Granada y Jaén: carta digital con alérgenos, sistema de reservas online y panel para gestionar los platos y precios. QR personalizado.",
  alternates: { canonical: "/paginas-web-restaurantes" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Vilare",
    url: "/paginas-web-restaurantes",
    title: "Páginas web para restaurantes en Granada y Jaén | Vilare",
    description:
      "Carta digital con QR y alérgenos, reservas online y panel para cambiar platos y precios. Ejemplos reales en Granada.",
  },
};

const FEATURES = [
  {
    icon: QrCode,
    title: "Carta digital con QR",
    text: "Tus clientes ven la carta en el móvil escaneando un QR en la mesa: fotos, precios y filtros por alérgenos.",
  },
  {
    icon: CalendarCheck,
    title: "Reservas online",
    text: "Reserva en dos pasos con calendario y número de comensales, comprobando la disponibilidad. Sin pagar comisiones por reserva a plataformas externas.",
  },
  {
    icon: SlidersHorizontal,
    title: "Panel para tu equipo",
    text: "Cambias platos, precios y reservas desde tu propia cuenta, sin depender de nadie para cada cambio.",
  },
  {
    icon: MapPinned,
    title: "Ubicación y reseñas de Google",
    text: "Un mapa para llegar y las reseñas de Google de tu local dentro de la propia web.",
  },
  {
    icon: Bike,
    title: "Pedidos a domicilio",
    text: "Botones directos a Uber Eats, Glovo o la plataforma de reparto con la que ya trabajes.",
  },
  {
    icon: Camera,
    title: "Fotos y vídeos de tus platos",
    text: "Fotos de producto con Photoroom, vídeos para redes con CapCut y cartelería o cartas con Canva.",
  },
];

const STEPS = [
  { title: "Hablamos", text: "Me cuentas cómo funciona tu restaurante y qué quieres que haga la web por ti." },
  { title: "Presupuesto", text: "Te preparo un presupuesto sin compromiso con lo que necesitas, sin extras que no vayas a usar." },
  { title: "Diseño y desarrollo", text: "Construyo la web a medida, con la identidad de tu local, y la revisamos juntos." },
  { title: "Publicación", text: "Me encargo del dominio, la publicación y el SEO básico, y te enseño a gestionarla." },
];

const FAQ = [
  {
    q: "¿Qué debe tener la página web de un restaurante?",
    a: "Lo esencial es la carta actualizada con precios y alérgenos, el horario, la ubicación y una forma fácil de reservar o pedir. Además, debe cargar rápido en el móvil, que es desde donde la consultan casi todos tus clientes, y tener fotos reales de tus platos.",
  },
  {
    q: "¿Puedo cambiar yo los platos y los precios?",
    a: "Sí. Con el panel de administración entras con tu cuenta y creas, editas, activas o desactivas platos y precios al momento. Así lo hace ya Michi Sushi Granada.",
  },
  {
    q: "¿La carta digital muestra los alérgenos?",
    a: "Sí. Cada plato puede indicar sus alérgenos, y tus clientes pueden filtrar la carta para ver solo lo que pueden comer.",
  },
  {
    q: "¿Cuánto cuesta una página web para un restaurante?",
    a: "Depende de lo que incluya: una web con la carta y la información del local cuesta menos que una con reservas online y panel de administración. Cuéntame qué necesitas y te preparo un presupuesto sin compromiso, a un precio asequible.",
  },
  {
    q: "¿Trabajas con restaurantes fuera de Granada?",
    a: "Trabajo con restaurantes y bares de Granada y de Jaén. Si tu local está en otra zona, escríbeme igualmente y lo vemos.",
  },
];

export default function RestaurantsPage() {
  const [michi, nido] = PROJECTS;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Páginas web para restaurantes en Granada y Jaén",
        serviceType: "Diseño y desarrollo web para restaurantes",
        isRelatedTo: { "@id": SERVICE_ID },
        description: FEATURES.map((f) => f.title).join(", "),
        provider: { "@id": PERSON_ID },
        audience: { "@type": "BusinessAudience", name: "Restaurantes y bares" },
      },
      breadcrumbSchema([
        { name: "Inicio", path: "/" },
        { name: "Páginas web para restaurantes", path: "/paginas-web-restaurantes" },
      ]),
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      {/* Portada */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-32 pb-20 sm:px-8 sm:pt-40 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <Badge variant="sky">Para restaurantes y bares</Badge>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 text-[clamp(2.4rem,6vw,4.25rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">
              Páginas web para restaurantes{" "}
              <span className="font-serif font-normal tracking-normal italic">en Granada y Jaén.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              Carta digital con filtros de búsqueda y alérgenos, reservas online y una web rápida que aparece bien posicionada en Google. Hecha a medida para tu
              local, con un panel de gestión para que cambies tú mismo los platos y los precios.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#presupuesto"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background shadow-[0_10px_30px_-10px_rgb(16_24_40/0.6)] transition-transform hover:-translate-y-0.5"
              >
                Pide presupuesto
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#ejemplos"
                className="glass group inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-medium transition-transform hover:-translate-y-0.5"
              >
                Ver ejemplos reales
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="relative mx-auto flex w-full max-w-[420px] items-end justify-center gap-4">
          <div
            aria-hidden="true"
            className="absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(circle,oklch(0.82_0.09_235/0.5),transparent_65%)] blur-2xl"
          />
          <PhoneFrame shot={michi.shots.mobile} className="w-1/2 -rotate-[4deg]" />
          <PhoneFrame shot={nido.shots.mobile} className="mb-10 w-1/2 rotate-[4deg]" />
        </Reveal>
      </section>

      {/* Qué incluye */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Qué incluye"
            title="Todo lo que tu restaurante necesita,"
            accent="en una sola web."
            text="Eliges lo que te hace falta: desde una web con la carta y la información del local hasta un sistema completo de reservas."
          />
        </Reveal>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <li key={f.title}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <div className="glass edge-light h-full rounded-3xl p-6">
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-surface/80 shadow-[inset_0_1px_0_white,0_4px_14px_-4px_rgb(16_24_40/0.12)]">
                    <f.icon className="size-5 text-foreground/80" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Ejemplos reales */}
      <section id="ejemplos" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Ejemplos reales"
            title="Dos restaurantes de Granada"
            accent="que ya lo tienen."
          />
        </Reveal>
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <article className="glass flex h-full flex-col rounded-3xl p-3">
                <BrowserFrame url={p.domain} shots={p.shots.desktop} className="shadow-none" />
                <div className="flex flex-1 flex-col p-4 pt-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={p.status === "online" ? "glass" : "sky"}>
                      {p.status === "online" && <span className="size-1.5 rounded-full bg-emerald-500" />}
                      {p.statusLabel}
                    </Badge>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{p.name}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{p.summary}</p>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <Link
                      href={`/proyectos/${p.slug}`}
                      className="group inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
                    >
                      Ver el proyecto
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-transform hover:-translate-y-0.5"
                      >
                        Visitar {p.domain} <ArrowUpRight className="size-4" aria-hidden="true" />
                        <span className="sr-only">(se abre en una pestaña nueva)</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Cómo trabajo */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading eyebrow="Cómo trabajo" title="De la idea a tu web," accent="paso a paso." />
        </Reveal>
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="glass h-full rounded-3xl p-6">
                  <span className="font-serif text-4xl text-foreground/40 italic">{i + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Preguntas frecuentes */}
      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading eyebrow="Preguntas frecuentes" title="Lo que suelen" accent="preguntarme." align="center" />
        </Reveal>
        <div className="mt-12 space-y-3">
          {FAQ.map((f) => (
            <Reveal key={f.q}>
              <details className="glass group rounded-2xl p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold tracking-tight">
                  <h3>{f.q}</h3>
                  <span
                    aria-hidden="true"
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-surface/80 text-lg leading-none transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Presupuesto */}
      <section id="presupuesto" className="mx-auto max-w-6xl scroll-mt-28 px-5 pt-8 pb-24 sm:px-8 sm:pb-32">
        <Reveal>
          <QuoteBuilder />
        </Reveal>
      </section>
    </>
  );
}
