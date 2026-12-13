import { Photo } from "@/design-system/atoms/Photo/Photo";
import type { MediaId } from "@/media/manifest.generated";
import styles from "./MediaCard.module.css";

/* A photograph with its caption below it, never on it. The only motion is a
   slow scale inside a fixed frame on hover, which reads as the image leaning
   forward rather than the card lifting off the page. */
export function MediaCard({
  imageId, alt, kicker, title, body, ratio = "4/5", id,
}: {
  imageId: MediaId; alt: string; kicker?: string; title: string; body?: string;
  ratio?: "4/5" | "3/2"; id?: string;
}) {
  return (
    <figure id={id} className={styles.root} style={{ ["--ratio" as string]: ratio }}>
      <div className={styles.frame}>
        <Photo id={imageId} alt={alt} sizes="(max-width: 767px) 80vw, 22rem" className={styles.img} />
      </div>
      <figcaption className={styles.caption}>
        {kicker ? <span className={styles.kicker}>{kicker}</span> : null}
        <h3 className={styles.title}>{title}</h3>
        {body ? <p className={styles.body}>{body}</p> : null}
      </figcaption>
    </figure>
  );
}
