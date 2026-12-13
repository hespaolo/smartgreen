import { MetricIcon } from "@/design-system/atoms/MetricIcon/MetricIcon";
import styles from "./StatTile.module.css";

/* A number is not a chart. A single current reading is best read as a hero
   figure with its unit set small beside it, and the healthy band underneath so
   the number means something to a reader who has never run a greenhouse.
 *
   The band is drawn as a hairline track with a marker, not a filled progress
   bar: a filled track would read as "progress towards a goal", which is not
   what a sensor reading is. */
export function StatTile({
  icon, label, value, unit, range, inRangeLabel, outOfRangeLabel, id,
}: {
  icon: string; label: string; value: number; unit: string;
  range: [number, number]; inRangeLabel: string; outOfRangeLabel: string; id?: string;
}) {
  const [lo, hi] = range;
  const span = hi - lo;
  const clamped = Math.min(Math.max(value, lo - span * 0.25), hi + span * 0.25);
  const pos = ((clamped - (lo - span * 0.25)) / (span * 1.5)) * 100;
  const ok = value >= lo && value <= hi;

  return (
    <div id={id} className={styles.root}>
      <div className={styles.head}>
        <MetricIcon name={icon} />
        <span className={styles.label}>{label}</span>
      </div>
      <p className={styles.figure}>
        <span className={styles.value}>{value}</span>
        <span className={styles.unit}>{unit}</span>
      </p>
      <div className={styles.band} role="img" aria-label={`${lo} ${hi} ${unit}`}>
        <span className={styles.track} />
        <span className={styles.ok} />
        <span className={styles.marker} style={{ ["--pos" as string]: `${pos}%` }} />
      </div>
      <p className={styles.range}>
        <span className={ok ? styles.inRange : styles.outRange}>
          {ok ? inRangeLabel : outOfRangeLabel}
        </span>
        <span className={styles.rangeNums}>{lo} - {hi} {unit}</span>
      </p>
    </div>
  );
}
