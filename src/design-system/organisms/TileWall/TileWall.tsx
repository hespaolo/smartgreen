"use client";
import { useMemo } from "react";
import { useRememberedState } from "@/lib/useRememberedState";
import type { DayCell } from "@/content/greenhouse";
import styles from "./TileWall.module.css";

/* A year of greenhouse activity, one cell per day.
 *
 * The data's job is magnitude over time, so the colour is a SEQUENTIAL ramp:
 * one hue, light to dark, never a rainbow. The brand has no green, so the ramp
 * is built from the clay family, which is the only one in the book with real
 * chroma; the near achromatic sky family measured at a normal vision deltaE of
 * 10 between adjacent steps, which is unreadable at tile size. The four steps
 * shipped here measure 15.8 adjacent normal vision and 14.0 under protanopia.
 *
 * The steps still sit under 3:1 against the page surface, which is inherent to
 * a light-to-dark ramp and is why this component ships BOTH a per cell tooltip
 * and a table view: identity is never carried by colour alone. */
export function TileWall({
  id = "div-tilewall", cells, labels,
}: {
  /* Stable id: Back remembers the view and the scroll position under it. */
  id?: string;
  cells: DayCell[];
  labels: {
    less: string; more: string; table: string; grid: string;
    day: string; level: string; activity: string[]; noData: string;
    months: string[]; weekdays: string[];
  };
}) {
  const [asTable, setAsTable] = useRememberedState(`${id}-table`, false);

  /* Pad to whole weeks so the grid starts on a Monday column. */
  const weeks = useMemo(() => {
    const first = new Date(cells[0]!.d + "T00:00:00Z");
    const lead = (first.getUTCDay() + 6) % 7;
    const padded: (DayCell | null)[] = [...Array<null>(lead).fill(null), ...cells];
    while (padded.length % 7 !== 0) padded.push(null);
    const out: (DayCell | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) out.push(padded.slice(i, i + 7));
    return out;
  }, [cells]);

  const monthMarks = useMemo(() => {
    const marks: { col: number; label: string }[] = [];
    let last = -1;
    weeks.forEach((w, i) => {
      const firstReal = w.find(Boolean);
      if (!firstReal) return;
      const m = new Date(firstReal.d + "T00:00:00Z").getUTCMonth();
      if (m !== last) { marks.push({ col: i + 1, label: labels.months[m]! }); last = m; }
    });
    return marks;
  }, [weeks, labels.months]);

  const fmt = (iso: string) =>
    new Date(iso + "T00:00:00Z").toLocaleDateString(undefined, {
      day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
    });

  if (asTable) {
    const rows = cells.filter((c) => c.level > 0).slice(-60).reverse();
    return (
      <div className={styles.root}>
        <div className={styles.toolbar}>
          <button type="button" className={styles.toggle} onClick={() => setAsTable(false)}>
            {labels.grid}
          </button>
        </div>
        <table className={styles.table}>
          <thead>
            <tr><th scope="col">{labels.day}</th><th scope="col">{labels.level}</th></tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.d}>
                <td>{fmt(c.d)}</td>
                <td>{labels.activity[c.level]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className={styles.root}>
      <div className={styles.toolbar}>
        <button type="button" className={styles.toggle} onClick={() => setAsTable(true)}>
          {labels.table}
        </button>
      </div>

      <div id={`${id}-scroll`} data-remember-scroll="" className={styles.scroll}>
        <div className={styles.grid} style={{ ["--weeks" as string]: weeks.length }}>
          <div className={styles.months}>
            {monthMarks.map((m) => (
              <span key={`${m.col}-${m.label}`} style={{ gridColumn: m.col }}>{m.label}</span>
            ))}
          </div>
          <div className={styles.days}>
            {[0, 2, 4].map((i) => (
              <span key={i} style={{ gridRow: i + 1 }}>{labels.weekdays[i]}</span>
            ))}
          </div>
          <div className={styles.cells}>
            {weeks.map((w, wi) =>
              w.map((c, di) => (
                <span
                  key={`${wi}-${di}`}
                  className={styles.cell}
                  data-level={c ? c.level : undefined}
                  data-empty={c ? undefined : true}
                  /* The tooltip is the secondary encoding the contrast warning
                     obliges: every cell can be read without relying on its tint. */
                  title={c ? `${fmt(c.d)} · ${labels.activity[c.level]}` : undefined}
                />
              )),
            )}
          </div>
        </div>
      </div>

      <div className={styles.legend}>
        <span>{labels.less}</span>
        {[0, 1, 2, 3, 4].map((l) => (
          <span key={l} className={styles.cell} data-level={l} title={labels.activity[l]} />
        ))}
        <span>{labels.more}</span>
      </div>
    </div>
  );
}
