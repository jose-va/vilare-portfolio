import { Bot, Download, Languages } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { CV, LANGUAGES, PROFILE, STACK } from "@/lib/site";

export function About() {
  return (
    <section id="trayectoria" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <Reveal>
            <SectionHeading eyebrow="Sobre mí" title="Mi trayectoria"/>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-pretty text-muted-foreground">
              <p>
                Soy <strong className="font-medium text-foreground">Técnico Superior en Desarrollo de Aplicaciones Web (DAW)</strong> por
                el IES Fernando III de Martos (Jaén) y he trabajado como desarrollador full stack en Petroprix, de marzo a junio de 2026. Programo el
                back-end con Java y Spring Boot y el front-end con TypeScript, Next.js y Tailwind CSS: construyo la web completa,
                de la API y la base de datos a la interfaz. Mi primer proyecto en producción es{" "}
                <a href="https://michisushigranada.es" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
                  michisushigranada.es
                </a>
                , la web de reservas y carta digital de un sushi bar de Granada.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="glass mt-8 flex gap-4 rounded-3xl p-5">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl bg-surface/80">
                <Bot className="size-5 text-foreground/80" aria-hidden="true" />
              </span>
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-medium text-foreground">Desarrollo con IA. </span>
                {PROFILE.aiSummary}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {CV.map((c) => (
                <a
                  key={c.href}
                  href={c.href}
                  download
                  className="glass inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-transform hover:-translate-y-0.5"
                >
                  <Download className="size-4" aria-hidden="true" />
                  {c.label}
                  <span className="font-mono text-[10px] text-muted-foreground">PDF</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="grid gap-4 sm:grid-cols-2">
            {STACK.map((g) => (
              <div key={g.group} className="glass edge-light rounded-3xl p-6">
                <h3 className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">{g.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-surface/70 px-3 py-1.5 text-sm shadow-[inset_0_0_0_1px_rgb(255_255_255/0.9),0_1px_3px_rgb(16_24_40/0.05)]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="glass rounded-3xl p-6 sm:col-span-2">
              <h3 className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
                <Languages className="size-3.5" aria-hidden="true" /> Idiomas
              </h3>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                {LANGUAGES.map((l) => (
                  <div key={l.name} className="flex items-baseline justify-between gap-3 rounded-2xl bg-surface/55 px-4 py-3">
                    <dt className="font-medium">{l.name}</dt>
                    <dd className="text-sm text-muted-foreground">{l.level}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
