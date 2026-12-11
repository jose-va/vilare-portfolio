"use client";

import { useEffect, useRef } from "react";

/**
 * Fondo de luces: tres manchas de color muy suaves que se mueven despacio
 * y un foco que sigue al ratón. Todo es decorativo (aria-hidden).
 */
export function BackgroundLights() {
  const spot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spot.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--x", `${e.clientX}px`);
        el.style.setProperty("--y", `${e.clientY}px`);
        el.style.opacity = "1";
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,oklch(0.97_0.015_235)_0%,transparent_60%)]" />
      <div className="animate-drift-a absolute -left-[10%] -top-[15%] h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(circle,oklch(0.86_0.07_235/0.55),transparent_65%)] blur-3xl" />
      <div className="animate-drift-b absolute -right-[15%] top-[20%] h-[50vmax] w-[50vmax] rounded-full bg-[radial-gradient(circle,oklch(0.9_0.05_290/0.45),transparent_65%)] blur-3xl" />
      <div className="animate-drift-c absolute -bottom-[25%] left-[20%] h-[45vmax] w-[45vmax] rounded-full bg-[radial-gradient(circle,oklch(0.93_0.05_60/0.45),transparent_65%)] blur-3xl" />
      <div
        ref={spot}
        className="absolute inset-0 opacity-0 transition-opacity duration-700 [background:radial-gradient(520px_circle_at_var(--x,50%)_var(--y,30%),oklch(0.88_0.06_235/0.28),transparent_70%)]"
      />
      <div className="grain absolute inset-0 opacity-[0.035] mix-blend-multiply" />
    </div>
  );
}
