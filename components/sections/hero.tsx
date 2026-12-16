import { ArrowDown, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { TiltCard } from "@/components/tilt-card";
import { BrowserFrame } from "@/components/device-frames";
import { Reveal } from "@/components/reveal";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { CONTACT, PROFILE, PROJECTS } from "@/lib/site";

export function Hero() {
  const live = PROJECTS.find((p) => p.status === "online");
  const michi = PROJECTS[0];
  const nido = PROJECTS[1];

  return (
    <section className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-5 pt-28 pb-16 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-10 lg:pt-24">
      <div>
        <Reveal>
          <p className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-2 text-xs font-medium text-foreground/80">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/60" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
            </span>
            Disponible para nuevos proyectos
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="mt-7 text-[clamp(2.4rem,6vw,4.25rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">
            Páginas web en Granada y Jaén que hacen crecer{" "}
            <span className="animate-shine bg-[linear-gradient(100deg,var(--foreground)_35%,oklch(0.62_0.11_240)_50%,var(--foreground)_65%)] bg-[length:200%_100%] bg-clip-text pr-1 font-serif font-normal tracking-normal text-transparent italic">tu negocio.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            Soy <strong className="font-semibold text-foreground">Jose Manuel Vilchez Arenas (Vilare)</strong>, desarrollador
            web full stack en Granada y Jaén. Hago páginas web a medida para comercios y restaurantes: carta
            digital con alérgenos, reservas online, Google Maps y webs rápidas preparadas para posicionar en Google, a un precio asequible.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#proyectos"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background shadow-[0_10px_30px_-10px_rgb(16_24_40/0.6)] transition-transform hover:-translate-y-0.5"
            >
              Ver proyectos
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#presupuesto"
              className="glass group inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-medium transition-transform hover:-translate-y-0.5"
            >
              Pide tu web
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.32}>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <a
              href="https://www.linkedin.com/in/vilare"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <LinkedInIcon className="size-4" /> LinkedIn
            </a>
            <a
              href="https://github.com/jose-va"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <GitHubIcon className="size-4" /> GitHub
            </a>
            <a href={`tel:${CONTACT.phoneIntl}`} className="transition-colors hover:text-foreground flex gap-1.5 items-center">
              <Phone className="size-3.5" />
              {CONTACT.phoneDisplay}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4" /> {PROFILE.location}
            </span>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.2} className="relative mx-auto w-full max-w-[560px]">
        <div
          aria-hidden="true"
          className="absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(circle,oklch(0.82_0.09_235/0.55),transparent_65%)] blur-2xl"
        />
        <a href="#proyectos" aria-label="Ver proyectos" className="relative block pt-6 pr-4 sm:pr-8">
          <div className="absolute top-0 right-0 w-[78%] rotate-[4deg] opacity-90 transition-transform duration-700 hover:rotate-[2deg]">
            <BrowserFrame url={nido.domain} shots={[nido.shots.desktop[0]]} />
          </div>
          <TiltCard className="relative mt-16 w-[88%] rounded-2xl">
            <BrowserFrame url={michi.domain} shots={[michi.shots.desktop[0]]} priority className="bg-surface/95 backdrop-blur-2xl" />
          </TiltCard>
        </a>

        {live?.url && (
          <a
            href={live.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-strong absolute -bottom-6 left-2 flex items-center gap-3 rounded-2xl px-4 py-3 text-xs transition-transform hover:-translate-y-0.5 sm:-left-10"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span>
              <span className="block font-medium">{live.url.replace("https://", "")}</span>
              <span className="text-muted-foreground">En producción</span>
            </span>
          </a>
        )}
        <div className="glass-strong absolute -top-4 right-2 rounded-2xl px-4 py-3 font-mono text-[11px] leading-relaxed sm:-right-8">
          <span className="text-muted-foreground">stack</span>
          <br />
          Next.js · Spring Boot
        </div>
      </Reveal>
    </section>
  );
}
