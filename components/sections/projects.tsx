import Link from "next/link";
import { ArrowRight, ArrowUpRight, Hammer } from "lucide-react";
import { BrowserFrame, PhoneFrame } from "@/components/device-frames";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GitHubIcon } from "@/components/brand-icons";
import { Badge } from "@/components/ui/badge";
import { PROJECTS, type Project } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section id="proyectos" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <SectionHeading
          eyebrow="Proyectos destacados"
          title="Negocios reales,"
          accent="webs reales."
          text="Dos restaurantes de Granada que ya confían en mi trabajo. Webs completas, de la base de datos al último detalle visual."
        />
      </Reveal>

      <div className="mt-16 flex flex-col gap-24 sm:gap-32">
        {PROJECTS.map((p, i) => (
          <ProjectFeature key={p.slug} project={p} reverse={i % 2 === 1} index={i} />
        ))}
      </div>
    </section>
  );
}

function ProjectFeature({ project: p, reverse, index }: { project: Project; reverse: boolean; index: number }) {
  return (
    <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <Reveal className={cn("relative lg:col-span-7", reverse && "lg:order-2")}>
        <div
          aria-hidden="true"
          className="absolute inset-[8%] -z-10 rounded-full blur-3xl"
          style={{ background: `radial-gradient(circle, ${p.glow}, transparent 70%)` }}
        />
        <div className="relative pr-10 pb-12 sm:pr-16 sm:pb-16">
          <BrowserFrame
            url={p.domain}
            shots={p.shots.desktop}
            priority={index === 0}
          />
          <PhoneFrame
            shot={p.shots.mobile}
            video={p.shots.video}
            className="absolute right-0 bottom-0 w-[30%] max-w-[200px] min-w-[110px] rotate-[3deg] transition-transform duration-500 hover:rotate-0"
          />
        </div>
      </Reveal>

      <Reveal delay={0.1} className={cn("lg:col-span-5", reverse && "lg:order-1")}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
          <Badge variant={p.status === "online" ? "glass" : "sky"}>
            {p.status === "online" ? (
              <span className="size-1.5 rounded-full bg-emerald-500" />
            ) : (
              <Hammer />
            )}
            {p.statusLabel}
          </Badge>
          <span className="text-xs text-muted-foreground">{p.period}</span>
        </div>

        <h3 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{p.name}</h3>
        <p className="mt-2 font-serif text-xl text-foreground/70 italic">{p.tagline}</p>
        <p className="mt-5 leading-relaxed text-pretty text-muted-foreground">{p.summary}</p>

        <ul className="mt-6 space-y-2.5">
          {p.features.slice(0, 4).map((f) => (
            <li key={f} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-sky-glow" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tecnologías">
          {p.stack.slice(0, 6).map((t) => (
            <li key={t}>
              <Badge variant="outline">{t}</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href={`/proyectos/${p.slug}`}
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
          >
            Ver proyecto
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          {p.url && (
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-transform hover:-translate-y-0.5"
            >
              Visitar web <ArrowUpRight className="size-4" />
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
          )}
          {p.repo && (
            <a
              href={p.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Código de ${p.name} en GitHub (se abre en una pestaña nueva)`}
              className="glass inline-flex size-11 items-center justify-center rounded-full transition-transform hover:-translate-y-0.5"
            >
              <GitHubIcon className="size-4" />
            </a>
          )}
        </div>
      </Reveal>
    </article>
  );
}
