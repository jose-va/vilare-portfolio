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
import { SITE_URL } from "@/lib/site";

// SEO básico. La fase de SEO completa se hará antes del despliegue.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Desarrollo web en Granada y Jaén | Vilare",
    template: `%s | Vilare`,
  },
  description:
    "Hago páginas web a medida para negocios de Granada y Jaén: comercios y restaurantes. Carta digital, reservas online, integración de Google Maps y SEO básico.",
  alternates: { canonical: "/" },
  applicationName: "Vilare",
  authors: [{ name: "Jose Manuel Vilchez Arenas", url: SITE_URL }],
  creator: "Jose Manuel Vilchez Arenas",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Vilare",
    url: "/",
    title: "Desarrollo web en Granada y Jaén | Vilare",
    description:
      "Páginas web a medida para restaurantes, bares y comercios de Granada y Jaén: carta digital, reservas online, Google Maps y SEO básico.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1218" },
  ],
  colorScheme: "light dark",
};

// Se ejecuta antes de pintar: aplica el tema guardado (o el del sistema) para evitar parpadeos.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark");}}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-svh font-sans">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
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
