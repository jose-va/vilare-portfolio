"use client";

import { useMemo, useState } from "react";
import { Check, Mail, Phone, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand-icons";
import { CONTACT, EXTRAS, WEB_TYPES, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Formulario de presupuesto sin servidor: compone un mensaje con lo que elige
 * el cliente y lo abre en WhatsApp o en su correo, ya escrito.
 */
export function QuoteBuilder() {
  const [business, setBusiness] = useState("");
  const [types, setTypes] = useState<string[]>([WEB_TYPES[0]]);
  const [extras, setExtras] = useState<string[]>([]);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const message = useMemo(() => {
    const lines = [
      "Hola Jose Manuel, he visto tu portfolio y me interesa una web.",
      business.trim() && `Mi negocio: ${business.trim()}.`,
      types.length > 0 && `Necesito: ${types.join(", ").toLowerCase()}.`,
      extras.length > 0 && `También me interesa: ${extras.join(", ").toLowerCase()}.`,
      "¿Me puedes dar un presupuesto?",
    ];
    return lines.filter(Boolean).join("\n");
  }, [business, types, extras]);

  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `Presupuesto web${business.trim() ? ` · ${business.trim()}` : ""}`,
  )}&body=${encodeURIComponent(message)}`;

  return (
    <div className="cta-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-10">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(circle,oklch(0.85_0.08_235/0.6),transparent_70%)] blur-2xl"
      />
      <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">Presupuesto sin compromiso</p>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Cuéntame qué necesitas y te respondo{" "}
            <span className="font-serif font-normal italic">hoy mismo.</span>
          </h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Marca lo que te interesa y envíame el mensaje ya escrito por WhatsApp o por correo. También puedes llamarme
            directamente.
          </p>
          <a
            href={`tel:${CONTACT.phoneIntl}`}
            className="mt-6 inline-flex items-center gap-2 text-lg font-semibold tracking-tight transition-opacity hover:opacity-70"
          >
            <Phone className="size-4" aria-hidden="true" />
            {CONTACT.phoneDisplay}
          </a>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()} aria-label="Pedir presupuesto">
          <div>
            <label htmlFor="business" className="text-sm font-medium">
              ¿Cómo se llama tu negocio?
            </label>
            <input
              id="business"
              value={business}
              onChange={(e) => setBusiness(e.target.value)}
              placeholder="Ej.: Cafetería La Plaza, Granada"
              autoComplete="organization"
              className="mt-2 h-12 w-full rounded-2xl border border-surface/80 bg-surface/70 px-4 text-sm shadow-[inset_0_1px_2px_rgb(16_24_40/0.04)] outline-none placeholder:text-muted-foreground/70 focus-visible:ring-3 focus-visible:ring-ring/40"
            />
          </div>

          <ChipGroup legend="¿Qué tipo de web?" options={WEB_TYPES} selected={types} onToggle={(v) => toggle(types, setTypes, v)} />
          <ChipGroup legend="Extras" options={EXTRAS} selected={extras} onToggle={(v) => toggle(extras, setExtras, v)} />

          <div className="rounded-2xl bg-surface/55 p-4 font-mono text-xs leading-relaxed whitespace-pre-line text-muted-foreground shadow-[inset_0_0_0_1px_rgb(255_255_255/0.8)]">
            <span className="sr-only">Vista previa del mensaje: </span>
            {message}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center sm:flex-1 justify-center gap-2 rounded-full bg-[#1f9d55] px-5 text-sm font-medium text-white shadow-[0_10px_24px_-10px_rgb(31_157_85/0.8)] transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="size-4" />
              Enviar por WhatsApp
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
            <a
              href={mailto}
              className="inline-flex h-12 items-center sm:flex-1 justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              <Mail className="size-4" aria-hidden="true" />
              Enviar por correo
              <Send className="size-3.5 opacity-60" aria-hidden="true" />
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}

function ChipGroup({
  legend,
  options,
  selected,
  onToggle,
}: {
  legend: string;
  options: readonly string[];
  selected: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => {
          const on = selected.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(o)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
                on
                  ? "border-foreground bg-foreground text-background shadow-sm"
                  : "border-surface/80 bg-surface/60 text-foreground/80 hover:bg-surface",
              )}
            >
              {on && <Check className="size-3.5" aria-hidden="true" />}
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
