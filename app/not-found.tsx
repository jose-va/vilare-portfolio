import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-xl flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-sm text-muted-foreground">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">
        Esta página <span className="font-serif font-normal italic">no existe.</span>
      </h1>
      <Link href="/" className="mt-8 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background">
        Volver al inicio
      </Link>
    </section>
  );
}
