import { ogImage, OG_SIZE, type OgShot } from "@/lib/og";
import { PROJECTS } from "@/lib/site";

export const alt = "Proyecto web de Vilare";
export const size = OG_SIZE;
export const contentType = "image/png";

const SHOTS: Record<string, OgShot> = {
  "michi-sushi-granada": "michi",
  "el-nido-fusion-food": "nido",
};

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return ogImage({
    eyebrow: p ? `Proyecto · ${p.statusLabel}` : "Proyecto",
    title: p?.name ?? "Proyecto web",
    subtitle: p?.tagline ?? "",
    shot: SHOTS[slug],
  });
}
