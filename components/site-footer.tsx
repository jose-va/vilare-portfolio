import Link from "next/link";
import { VilareMark } from "@/components/vilare-mark";
import { PROFILE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-5 pb-10 sm:px-8">
      <div className="flex flex-col items-center justify-between gap-4 border-t border-foreground/10 pt-8 text-sm text-muted-foreground sm:flex-row">
        <Link href="/" className="flex items-center gap-2.5 text-foreground">
          <VilareMark className="h-5 w-auto" />
          <span className="font-semibold tracking-tight">vilare</span>
        </Link>
        <div className="flex items-center gap-5">
          <Link href="/contacto" className="transition-colors hover:text-foreground">
            Contacto
          </Link>
          <p>© 2026 Vilare.</p>
        </div>
      </div>
    </footer>
  );
}
