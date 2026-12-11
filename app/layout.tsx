import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { BackgroundLights } from "@/components/background-lights";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PROFILE, SITE_URL } from "@/lib/site";

// SEO básico. La fase de SEO completa se hará antes del despliegue.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.fullName} · Desarrollador web | Vilare`,
    template: `%s | Vilare`,
  },
  description:
    "Portfolio de Jose Manuel Vilchez Arenas (Vilare), desarrollador web full stack en Jaén y Granada. Páginas web para negocios a precio asequible con Next.js y Spring Boot.",
};

export const viewport: Viewport = {
  themeColor: "#f6f8fb",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-svh font-sans">
        <a
          href="#contenido"
          className="sr-only z-[60] rounded-full bg-foreground px-4 py-2 text-background focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Saltar al contenido
        </a>
        <TooltipProvider delayDuration={200}>
          <BackgroundLights />
          <SiteHeader />
          <main id="contenido">{children}</main>
          <SiteFooter />
        </TooltipProvider>
      </body>
    </html>
  );
}
