# Vilare · Portfolio de Jose Manuel Vilchez Arenas

Portfolio personal hecho con **Next.js**, **shadcn/ui** y **Tailwind CSS**. Modo claro, estilo glassmorphism y luces suaves.

## Arrancar

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Dónde se cambia cada cosa

- **Todo el contenido** (datos personales, proyectos, servicios, formación, enlaces): `lib/site.ts`.
- **Capturas y vídeo de los proyectos**: `public/projects/`.
- **Foto**: `public/images/jose-manuel-vilchez.webp` (hay una versión editada al lado).
- **CV descargables**: `public/cv/`.
- **Logo**: `components/vilare-mark.tsx`, `public/brand/` y `app/icon.svg`.
- **Colores y efecto cristal**: `app/globals.css` (clases `.glass`, `.glass-strong`, variable `--sky-glow`).

## Estructura

- `/` página principal: portada, proyectos, servicios y presupuesto, sobre mí, trayectoria y contacto.
- `/proyectos/[slug]` página de cada proyecto (estática).

## Pendiente

- Enlaces de InfoJobs y Tecnoempleo (`LINKS` en `lib/site.ts`; si `href` es `null` no se muestran).
- URL de El Nido cuando esté publicada (`url` del proyecto).
- Dominio definitivo (`SITE_URL`) y fase de SEO antes de desplegar en Vercel.
