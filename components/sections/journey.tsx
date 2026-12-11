import { Briefcase, GraduationCap, BookOpen } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { COURSES, EDUCATION, EXPERIENCE } from "@/lib/site";

type Item = { title: string; org: string; place?: string; period: string; text: string | null };

function Timeline({ title, icon: Icon, items }: { title: string; icon: typeof Briefcase; items: readonly Item[] }) {
  return (
    <div>
      <h3 className="flex items-center gap-2.5 text-sm font-medium">
        <span className="inline-flex size-8 items-center justify-center rounded-xl bg-white/80 shadow-[inset_0_1px_0_white,0_2px_8px_rgb(16_24_40/0.06)]">
          <Icon className="size-4" aria-hidden="true" />
        </span>
        {title}
      </h3>
      <ol className="relative mt-6 space-y-4 border-l border-foreground/10 pl-6">
        {items.map((it) => (
          <li key={it.title} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-6 -left-[29px] size-2.5 rounded-full border-2 border-background bg-sky-glow shadow-[0_0_10px_var(--sky-glow)]"
            />
            <div className="glass rounded-2xl p-5 transition-transform duration-500 hover:translate-x-1">
              <p className="font-mono text-[11px] text-muted-foreground">{it.period}</p>
              <p className="mt-1.5 font-semibold tracking-tight">{it.title}</p>
              <p className="text-sm text-foreground/70">
                {it.org}
                {it.place && <span className="text-muted-foreground"> · {it.place}</span>}
              </p>
              {it.text && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.text}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Journey() {
  return (
    <section id="trayectoria" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <SectionHeading eyebrow="Trayectoria" title="Formación y" accent="experiencia." />
      </Reveal>
      <div className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-8">
        <Reveal>
          <Timeline title="Experiencia" icon={Briefcase} items={EXPERIENCE} />
        </Reveal>
        <Reveal delay={0.08}>
          <Timeline title="Educación" icon={GraduationCap} items={EDUCATION} />
        </Reveal>
        <Reveal delay={0.16}>
          <Timeline title="Cursos" icon={BookOpen} items={COURSES} />
        </Reveal>
      </div>
    </section>
  );
}
