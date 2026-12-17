"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { VilareMark } from "@/components/vilare-mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type NavItem = { id: string; label: string; page?: string };

const NAV: NavItem[] = [
  { id: "proyectos", label: "Proyectos" },
  { id: "servicios", label: "Servicios" },
  { id: "restaurantes", label: "Restaurantes", page: "/paginas-web-restaurantes" },
  { id: "trayectoria", label: "Trayectoria" },
  { id: "contacto", label: "Contacto", page: "/contacto" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const sections = NAV.filter((n) => !n.page).map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [isHome]);

  const href = (id: string) => (isHome ? `#${id}` : `/#${id}`);
  const quoteHref = pathname === "/paginas-web-restaurantes" || pathname === "/contacto" ? "#presupuesto" : href("presupuesto");
  const navHref = (n: NavItem) => n.page ?? href(n.id);
  const isActive = (n: NavItem) => (n.page ? pathname === n.page : active === n.id);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={cn(
          "mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full px-3 pl-4 transition-all duration-500",
          scrolled ? "glass-strong" : "border border-transparent bg-transparent",
        )}
      >
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Vilare, inicio">
          <VilareMark className="h-6 w-auto text-foreground transition-transform duration-500 group-hover:scale-110" />
          <span className="text-[15px] font-semibold tracking-tight">vilare</span>
        </Link>

        <nav aria-label="Secciones" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={navHref(n)}
                  aria-current={isActive(n) ? (n.page ? "page" : "true") : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground",
                    isActive(n) && "text-foreground",
                  )}
                >
                  {isActive(n) && (
                    <span className="absolute inset-0 -z-10 rounded-full bg-surface/80 shadow-[inset_0_1px_0_white,0_1px_6px_rgb(16_24_40/0.06)]" />
                  )}
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={quoteHref}
            className="hidden items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background shadow-[0_6px_20px_-6px_rgb(16_24_40/0.5)] transition-transform hover:-translate-y-px sm:inline-flex"
          >
            Pide presupuesto
            <ArrowUpRight className="size-3.5" />
          </a>

          <Sheet>
            <SheetTrigger
              className="glass inline-flex size-10 items-center justify-center rounded-full md:hidden"
              aria-label="Abrir menú"
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="glass-strong w-[85%] border-l-white/70 p-6">
              <SheetTitle className="flex items-center gap-2.5">
                <VilareMark className="h-6 w-auto" />
                vilare
              </SheetTitle>
              <nav aria-label="Secciones" className="mt-6">
                <ul className="flex flex-col gap-1">
                  {NAV.map((n) => (
                    <li key={n.id}>
                      <SheetClose asChild>
                        <a href={navHref(n)} className="block rounded-xl px-3 py-3 text-lg font-medium hover:bg-surface/70">
                          {n.label}
                        </a>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>
              <SheetClose asChild>
                <a
                  href={quoteHref}
                  className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-foreground px-4 py-3 text-sm font-medium text-background"
                >
                  Pide presupuesto <ArrowUpRight className="size-3.5" />
                </a>
              </SheetClose>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
