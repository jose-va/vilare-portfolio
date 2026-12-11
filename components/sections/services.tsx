import { CalendarCheck, Clapperboard, LayoutTemplate, Palette, Rocket, Sparkles, Wand2 } from "lucide-react";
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
    <section id="servicios" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Para negocios"
            title="Tu negocio en internet,"
            accent="a un precio asequible."
            text="Si tienes un restaurante, una tienda o un pequeño negocio, te hago la web y el contenido para darlo a conocer. Sin plantillas genéricas y con un trato cercano."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="glass edge-light group h-full rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1">
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-white/80 shadow-[inset_0_1px_0_white,0_4px_14px_-4px_rgb(16_24_40/0.12)]">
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
                  <li key={t.name} className="rounded-2xl bg-white/55 p-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.8)]">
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

        <div id="presupuesto" className="scroll-mt-28 pt-20">
          <Reveal>
            <QuoteBuilder />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
