import { MEDIA, type MediaId } from "@/media/manifest.generated";
import styles from "./Photo.module.css";

/* Every photographic band is a real <img>, never a CSS background. A CSS
   background is invisible to the preload scanner and is not discovered until
   stylesheet processing completes: docs/principi.md §7 calls this the single most
   important architectural decision in the build.

   priority is set on the homepage hero and nowhere else. Setting it on more
   than one image per page makes priority setting useless. */
export function Photo({
  id, alt, sizes = "100vw", priority = false, className,
}: {
  id: MediaId; alt: string; sizes?: string; priority?: boolean; className?: string;
}) {
  const entry = MEDIA[id];

  if (!entry) {
    /* The slot exists, the photograph does not yet. A labelled placeholder is
       the honest state: no fake screenshot, no hand-rolled illustration. */
    return (
      <div className={[styles.pending, className].filter(Boolean).join(" ")} role="img" aria-label={alt}>
        <span>{id}</span>
      </div>
    );
  }

  const srcSet = entry.widths.map((w) => `/media/${id}/${id}-${w}.avif?v=${entry.v} ${w}w`).join(", ");

  return (
    <picture className={[styles.picture, className].filter(Boolean).join(" ")}>
      <source type="image/avif" srcSet={srcSet} sizes={sizes} />
      <img
        src={`/media/${id}/${id}-${entry.fallbackWidth}.webp?v=${entry.v}`}
        alt={alt}
        width={entry.width}
        height={entry.height}
        decoding="async"
        {...(priority
          ? { fetchPriority: "high" as const }
          : { loading: "lazy" as const })}
        className={styles.img}
        style={{ objectPosition: `${entry.focal.x * 100}% ${entry.focal.y * 100}%` }}
      />
    </picture>
  );
}

/* The hero's preload tag. Mirrors the <source> exactly, and carries
   fetchpriority because a preload without it is largely ineffective for
   images: browsers assign them low priority by default. */
export function PhotoPreload({ id, sizes = "100vw" }: { id: MediaId; sizes?: string }) {
  const entry = MEDIA[id];
  if (!entry) return null;
  const srcSet = entry.widths.map((w) => `/media/${id}/${id}-${w}.avif?v=${entry.v} ${w}w`).join(", ");
  return (
    <link
      rel="preload"
      as="image"
      type="image/avif"
      imageSrcSet={srcSet}
      imageSizes={sizes}
      fetchPriority="high"
    />
  );
}
