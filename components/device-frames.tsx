"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

type Shot = { src: string; alt: string };

/** Ventana de navegador de cristal con capturas que se pueden alternar. */
export function BrowserFrame({
  url,
  shots,
  className,
  priority,
  sizes = "(min-width: 1024px) 760px, 95vw",
}: {
  url: string;
  shots: Shot[];
  className?: string;
  priority?: boolean;
  /** Ancho real que ocupa la captura en cada viewport, para que Next elija una versión suficiente. */
  sizes?: string;
}) {
  const [index, setIndex] = useState(0);

  return (
    <figure className={cn("glass overflow-hidden rounded-2xl p-1.5", className)}>
      <div className="flex items-center gap-3 px-3 pt-1.5 pb-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff6159]/80" />
          <span className="size-2.5 rounded-full bg-[#ffbd2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c941]/80" />
        </div>
        <div className="mx-auto flex max-w-[60%] min-w-0 items-center gap-1.5 truncate rounded-full bg-surface/70 px-3 py-1 font-mono text-[11px] text-muted-foreground shadow-[inset_0_0_0_1px_rgb(16_24_40/0.05)]">
          <Lock className="size-3 shrink-0" aria-hidden="true" />
          <span className="truncate">{url}</span>
        </div>
        {shots.length > 1 ? (
          <div className="flex gap-1" role="tablist" aria-label="Capturas">
            {shots.map((s, i) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Ver captura: ${s.alt}`}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === index ? "w-5 bg-foreground/70" : "w-1.5 bg-foreground/20 hover:bg-foreground/40",
                )}
              />
            ))}
          </div>
        ) : (
          <span className="w-10" aria-hidden="true" />
        )}
      </div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-neutral-900">
        {shots.map((s, i) => (
          <Image
            key={s.src}
            src={s.src}
            alt={s.alt}
            fill
            priority={priority && i === 0}
            quality={90}
            sizes={sizes}
            className={cn(
              "object-cover object-top transition-opacity duration-700",
              i === index ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>
      <figcaption className="sr-only">{shots[index]?.alt}</figcaption>
    </figure>
  );
}

/** Móvil de cristal. Si recibe vídeo, se reproduce en bucle solo cuando está a la vista. */
export function PhoneFrame({
  shot,
  video,
  className,
}: {
  shot: Shot;
  video?: { src: string; poster: string; label: string };
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className={cn("glass-strong rounded-[2.2rem] p-1.5", className)}>
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.8rem] bg-neutral-900">
        {video ? (
          <video
            ref={ref}
            src={video.src}
            poster={video.poster}
            muted
            loop
            playsInline
            preload="none"
            aria-label={video.label}
            className="absolute inset-0 size-full object-cover object-top"
          />
        ) : (
          <Image src={shot.src} alt={shot.alt} fill quality={90} sizes="280px" className="object-cover object-top" />
        )}
      </div>
    </div>
  );
}
