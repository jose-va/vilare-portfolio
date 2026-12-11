import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  text,
  className,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
        <span className="size-1.5 rounded-full bg-sky-glow shadow-[0_0_12px_var(--sky-glow)]" />
        {eyebrow}
      </p>
      <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {title}{" "}
        {accent && <span className="font-serif font-normal italic tracking-normal text-foreground/80">{accent}</span>}
      </h2>
      {text && <p className="mt-5 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">{text}</p>}
    </div>
  );
}
