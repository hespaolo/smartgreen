import { Photo } from "@/design-system/atoms/Photo/Photo";
import type { MediaId } from "@/media/manifest.generated";
import styles from "./FullBleedPhoto.module.css";

/* Photography edge to edge. The caption sits on the image as a small white
   label in the bottom corner, so it reads as part of the photograph. */
export function FullBleedPhoto({
  id, imageId, alt, caption, ratio = "21/9", priority = false,
}: {
  id: `sec-${string}`;
  imageId: MediaId;
  alt: string;
  caption?: string;
  ratio?: "21/9" | "3/2" | "16/9";
  priority?: boolean;
}) {
  return (
    <section id={id} className={styles.root}>
      <div className={styles.media} style={{ ["--ratio" as string]: ratio }}>
        <Photo id={imageId} alt={alt} sizes="100vw" priority={priority} />
        {caption ? <p className={styles.caption}>{caption}</p> : null}
      </div>
    </section>
  );
}
