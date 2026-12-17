import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { QuoteBuilder } from "@/components/quote-builder";
import { Reveal } from "@/components/reveal";
import { Contact } from "@/components/sections/contact";
import { contactPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta con Vilare por WhatsApp, teléfono o correo para páginas web a medida en Granada y Jaén, o configura tu presupuesto sin compromiso.",
  alternates: { canonical: "/contacto" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Vilare",
    url: "/contacto",
    title: "Contacto | Vilare",
    description:
      "Escríbeme por WhatsApp, teléfono o correo, o configura un presupuesto orientativo para tu web.",
  },
};

export default function ContactoPage() {
  return (
    <>
      <JsonLd data={contactPageSchema()} />
      <div className="pt-12 sm:pt-16">
        <Contact headingAs="h1" />
        <section id="presupuesto" className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-32">
          <Reveal>
            <QuoteBuilder />
          </Reveal>
        </section>
      </div>
    </>
  );
}
