import Link from "next/link";
import { ArrowRight, CalendarCheck, Clapperboard, LayoutTemplate, Palette, Rocket, Sparkles, Wand2 } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { QuoteBuilder } from "@/components/quote-builder";
import { CREATIVE_TOOLS, SERVICES } from "@/lib/site";

const ICONS = {
  layout: LayoutTemplate,
  calendar: CalendarCheck,
  sparkles: Sparkles,
  rocket: Rocket,
} as const;

const TOOL_ICONS = { Canva: Palette, Photoroom: Wand2, CapCut: Clapperboard } as const;

export function Services() {
  return (
    <section id="servicios" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Para negocios"
            title="Páginas web para negocios de Granada y Jaén,"
            accent="a un precio asequible."
            text="Hago la página web de tu negocio y el contenido para darlo a conocer. Trabajo con comercios y restaurantes de Granada y Jaén, y programo cada web a medida con Next.js, sin plantillas genéricas."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="glass edge-light group h-full rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1">
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-surface/80 shadow-[inset_0_1px_0_white,0_4px_14px_-4px_rgb(16_24_40/0.12)]">
                    <Icon className="size-5 text-foreground/80" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-4">
          <Link
            href="/paginas-web-restaurantes"
            className="glass group flex flex-col gap-4 rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1 sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <span>
              <span className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">¿Tienes un restaurante o un bar?</span>
              <span className="mt-2 block text-2xl font-semibold tracking-tight text-balance">
                Páginas web para restaurantes:{" "}
                <span className="font-serif font-normal italic">carta digital y reservas online.</span>
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background">
              Ver qué incluye
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        </Reveal>

        <Reveal className="mt-4">
          <div className="glass grid gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-[0.9fr_2fr] lg:items-center">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">Publicidad para tu comercio</p>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-balance">
                Herramientas modernas para que tu negocio{" "}
                <span className="font-serif font-normal italic">luzca</span>.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-3">
              {CREATIVE_TOOLS.map((t) => {
                const Icon = TOOL_ICONS[t.name];
                return (
                  <li key={t.name} className="rounded-2xl bg-surface/55 p-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.8)]">
                    <p className="flex items-center gap-2 font-semibold">
                      <Icon className="size-4 text-foreground/70" aria-hidden="true" />
                      {t.name}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>

        <div id="presupuesto" className=" pt-20">
          <Reveal>
            <QuoteBuilder />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
