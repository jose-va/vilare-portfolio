import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Hammer } from "lucide-react";
import { BrowserFrame, PhoneFrame } from "@/components/device-frames";
import { Reveal } from "@/components/reveal";
import { GitHubIcon } from "@/components/brand-icons";
import { Badge } from "@/components/ui/badge";
import { PROJECTS } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, projectSchema } from "@/lib/schema";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.seoTitle ?? `${p.name} · Proyecto`,
    description: p.seoDescription ?? p.summary,
    alternates: { canonical: `/proyectos/${p.slug}` },
    openGraph: {
      type: "website",
      locale: "es_ES",
      siteName: "Vilare",
      url: `/proyectos/${p.slug}`,
      title: `${p.seoTitle ?? p.name} | Vilare`,
      description: p.seoDescription ?? p.summary,
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/proyectos/[slug]">) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      projectSchema(p),
      breadcrumbSchema([
        { name: "Inicio", path: "/" },
        { name: p.name, path: `/proyectos/${p.slug}` },
      ]),
    ],
  };

  return (
    <article className="mx-auto max-w-6xl px-5 pt-32 pb-24 sm:px-8 sm:pt-40">
      <JsonLd data={schema} />
      <Reveal>
        <Link
          href="/#proyectos"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Todos los proyectos
        </Link>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <Badge variant={p.status === "online" ? "glass" : "sky"}>
            {p.status === "online" ? <span className="size-1.5 rounded-full bg-emerald-500" /> : <Hammer />}
            {p.statusLabel}
          </Badge>
          <span className="text-sm text-muted-foreground">{p.period}</span>
        </div>
        <h1 className="mt-5 text-5xl font-semibold tracking-[-0.035em] text-balance sm:text-7xl">{p.name}</h1>
        <p className="mt-4 font-serif text-2xl text-foreground/70 italic sm:text-3xl">{p.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {p.url && (
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              Visitar {p.url.replace("https://", "")} <ArrowUpRight className="size-4" />
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
          )}
          {p.repo && (
            <a
              href={p.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-transform hover:-translate-y-0.5"
            >
              <GitHubIcon className="size-4" /> Código
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
          )}
        </div>
      </Reveal>

      <Reveal delay={0.1} className="relative mt-14">
        <div
          aria-hidden="true"
          className="absolute inset-[10%] -z-10 rounded-full blur-3xl"
          style={{ background: `radial-gradient(circle, ${p.glow}, transparent 70%)` }}
        />
        <BrowserFrame url={p.domain} shots={p.shots.desktop} priority sizes="(min-width: 1024px) 1100px, 95vw" />
      </Reveal>

      <div className="mt-20 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight">El proyecto</h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-pretty text-muted-foreground">
            {p.description.map((d) => (
              <p key={d}>{d}</p>
            ))}
          </div>

          <h2 className="mt-14 text-2xl font-semibold tracking-tight">Qué incluye</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {p.features.map((f) => (
              <li key={f} className="glass flex gap-3 rounded-2xl p-4 text-sm leading-relaxed">
                <Check className="mt-0.5 size-4 shrink-0 text-sky-700" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>

          <h2 className="mt-14 text-2xl font-semibold tracking-tight">Tecnologías</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {p.stack.map((t) => (
              <li key={t}>
                <Badge variant="glass" className="px-3 py-1 text-sm">
                  {t}
                </Badge>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto w-full max-w-[280px] lg:sticky lg:top-28 lg:self-start">
          <PhoneFrame shot={p.shots.mobile} video={p.shots.video} />
          <p className="mt-4 text-center text-sm text-muted-foreground">
            {p.shots.video ? p.shots.video.label : "Versión móvil"}
          </p>
        </Reveal>
      </div>


      {next.slug !== p.slug && (
        <Reveal className="mt-24">
          <Link
            href={`/proyectos/${next.slug}`}
            className="glass group flex items-center justify-between gap-6 rounded-3xl p-6 transition-transform hover:-translate-y-1 sm:p-8"
          >
            <span>
              <span className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Siguiente proyecto</span>
              <span className="mt-2 block text-2xl font-semibold tracking-tight sm:text-3xl">{next.name}</span>
            </span>
            <ArrowRight className="size-6 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      )}
    </article>
  );
}
