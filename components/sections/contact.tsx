import type { ComponentType } from "react";
import { ArrowUpRight, BriefcaseBusiness, Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { CopyButton } from "@/components/copy-button";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/brand-icons";
import { CONTACT, LINKS, whatsappUrl } from "@/lib/site";

const LINK_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
};

export function Contact({ headingAs = "h2" }: { headingAs?: "h1" | "h2" } = {}) {
  const links = LINKS.filter((l) => l.href);
  const Heading = headingAs;

  return (
    <section id="contacto" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <div className="cta-panel relative overflow-hidden rounded-[2.5rem] px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.86_0.08_235/0.55),transparent_65%)] blur-3xl"
          />
          <div className="relative">
            <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">Contacto</p>
            <Heading className="mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              ¿Hablamos de tu <span className="font-serif font-normal italic">próxima web</span>?
            </Heading>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
              Para clientes, empresas o reclutadores. Escríbeme por donde te resulte más cómodo.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1f9d55] px-6 text-sm font-medium text-white shadow-[0_10px_24px_-10px_rgb(31_157_85/0.8)] transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="size-4" /> WhatsApp
                <span className="sr-only">(se abre en una pestaña nueva)</span>
              </a>
              <a
                href={`tel:${CONTACT.phoneIntl}`}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                <Phone className="size-4" aria-hidden="true" /> {CONTACT.phoneDisplay}
              </a>
            </div>

            <div className="glass mx-auto mt-4 flex max-w-md items-center justify-between gap-3 rounded-full py-1.5 pr-1.5 pl-5">
              <a href={`mailto:${CONTACT.email}`} className="flex min-w-0 items-center gap-2 text-sm hover:underline">
                <Mail className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="truncate">{CONTACT.email}</span>
              </a>
              <CopyButton value={CONTACT.email} label="Copiar correo" />
            </div>

            <ul className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-3 text-left">
              {links.map((l) => {
                const Icon = LINK_ICONS[l.label] ?? BriefcaseBusiness;
                return (
                  <li key={l.label} className="w-full sm:w-[calc(50%-0.375rem)] lg:w-[calc(25%-0.6rem)] lg:min-w-[200px] lg:flex-1">
                    <a
                      href={l.href!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass group flex items-center gap-3 rounded-2xl p-4 transition-transform hover:-translate-y-0.5"
                    >
                      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-surface/80">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium">{l.label}</span>
                        <span className="block truncate text-xs text-muted-foreground">{l.handle}</span>
                      </span>
                      <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span className="sr-only">(se abre en una pestaña nueva)</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
