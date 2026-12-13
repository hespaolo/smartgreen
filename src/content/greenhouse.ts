/* Greenhouse telemetry.
 *
 * THERE IS NO FEED YET. Everything below is generated sample data, and the
 * page says so in a banner that cannot be missed rather than in a comment only
 * a developer reads. A dashboard that looks live but is not is the worst thing
 * this site could ship: it is an invented claim with a chart around it.
 *
 * To go live: replace `SOURCE` with the real reading, set `isSample` to false,
 * and the banner disappears on its own. Nothing else changes. */

export type Reading = {
  key: "temp" | "humidity" | "ph" | "ec" | "light";
  value: number;
  unit: string;
  label: { it: string; en: string };
  /* The healthy band for this crop, so a number means something to a reader
     who has never run a greenhouse. */
  range: [number, number];
};

export type DayCell = {
  /* ISO date */
  d: string;
  /* 0 = the rig was off, 1 to 4 = activity level */
  level: 0 | 1 | 2 | 3 | 4;
};

export const IS_SAMPLE = true;

/* The greenhouses the page lets a visitor pick. photo is any manifest id;
   youtubeId is empty until the team has a stream, and the page shows the
   photo with "live coming" instead of a fake player. lights is the
   photoperiod, local time, and is what the light widget draws. */
export type Greenhouse = {
  id: string;
  name: { it: string; en: string };
  unit: "terra" | "space";
  photo: "img-ter-01-hero" | "img-spa-01-hero";
  youtubeId: string;
  lights: { on: string; off: string };
  readings: Reading[];
};

export const GREENHOUSES: Greenhouse[] = [
  {
    id: "terra-1",
    name: { it: "Serra 1, idroponica", en: "Greenhouse 1, hydroponics" },
    unit: "terra", photo: "img-ter-01-hero", youtubeId: "",
    lights: { on: "06:00", off: "22:00" },
    readings: [
      { key: "temp",     value: 21.4, unit: "°C",    label: { it: "Temperatura", en: "Temperature" },   range: [18, 24] },
      { key: "humidity", value: 68,   unit: "%",     label: { it: "Umidita", en: "Humidity" },          range: [60, 75] },
      { key: "ph",       value: 6.1,  unit: "pH",    label: { it: "pH soluzione", en: "Solution pH" },  range: [5.5, 6.5] },
      { key: "ec",       value: 1.8,  unit: "mS/cm", label: { it: "Conducibilita", en: "Conductivity" }, range: [1.2, 2.4] },
      { key: "light",    value: 214,  unit: "µmol",  label: { it: "Luce PAR", en: "PAR light" },        range: [150, 300] },
    ],
  },
  {
    id: "space-1",
    name: { it: "Serra 2, regolite", en: "Greenhouse 2, regolith" },
    unit: "space", photo: "img-spa-01-hero", youtubeId: "",
    lights: { on: "07:00", off: "19:00" },
    readings: [
      { key: "temp",     value: 19.8, unit: "°C",    label: { it: "Temperatura", en: "Temperature" },   range: [16, 24] },
      { key: "humidity", value: 54,   unit: "%",     label: { it: "Umidita", en: "Humidity" },          range: [45, 70] },
      { key: "ph",       value: 7.4,  unit: "pH",    label: { it: "pH suolo", en: "Soil pH" },          range: [6.5, 8] },
      { key: "ec",       value: 0.9,  unit: "mS/cm", label: { it: "Conducibilita", en: "Conductivity" }, range: [0.6, 1.6] },
      { key: "light",    value: 180,  unit: "µmol",  label: { it: "Luce PAR", en: "PAR light" },        range: [150, 300] },
    ],
  },
];

/* The headline counts. Supplied by the team on 2026-09-22 and not yet
   checked against a log, so they ship under the sample banner until the team
   confirms them. Each is a count or a measurement, never a comparison:
   "litres saved" would need a baseline (see scripts/check/claims.mjs), so it
   is recorded as litres recirculated instead. */
export type Metric = { key: string; value: number; label: { it: string; en: string } };
export const METRICS: Metric[] = [
  { key: "patate",  value: 34,  label: { it: "patate cresciute in suolo marziano simulato", en: "potatoes grown in simulated Martian soil" } },
  { key: "fragole", value: 50,  label: { it: "fragole raccolte in aeroponica", en: "strawberries harvested in aeroponics" } },
  { key: "serre",   value: 2,   label: { it: "serre attive nel laboratorio", en: "greenhouses running in the lab" } },
  { key: "litri",   value: 560, label: { it: "litri di soluzione ricircolati", en: "litres of solution recirculated" } },
];

export const READINGS: Reading[] = [
  { key: "temp",     value: 21.4, unit: "°C",   label: { it: "Temperatura", en: "Temperature" }, range: [18, 24] },
  { key: "humidity", value: 68,   unit: "%",          label: { it: "Umidita", en: "Humidity" },        range: [60, 75] },
  { key: "ph",       value: 6.1,  unit: "pH",         label: { it: "pH soluzione", en: "Solution pH" },range: [5.5, 6.5] },
  { key: "ec",       value: 1.8,  unit: "mS/cm",      label: { it: "Conducibilita", en: "Conductivity" }, range: [1.2, 2.4] },
  { key: "light",    value: 214,  unit: "µmol",  label: { it: "Luce PAR", en: "PAR light" },      range: [150, 300] },
];

/* One year of days, oldest first. Deterministic, so the page renders the same
   on every build and there is no hydration mismatch. */
export const YEAR: DayCell[] = (() => {
  const out: DayCell[] = [];
  const end = new Date(Date.UTC(2026, 8, 21));
  let seed = 20260921;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  for (let i = 363; i >= 0; i--) {
    const d = new Date(end);
    d.setUTCDate(d.getUTCDate() - i);
    const dow = d.getUTCDay();
    /* Quieter at weekends, and a dormant stretch over the summer break, so the
       shape reads like a student team's year rather than noise. */
    const month = d.getUTCMonth();
    const dormant = month === 6 || month === 7;
    const r = rnd();
    let level: DayCell["level"] = 0;
    if (!dormant) {
      const bias = dow === 0 || dow === 6 ? 0.45 : 0;
      if (r > 0.86 + bias * 0.1) level = 4;
      else if (r > 0.66 + bias * 0.2) level = 3;
      else if (r > 0.40 + bias * 0.25) level = 2;
      else if (r > 0.18 + bias * 0.3) level = 1;
    } else if (r > 0.88) level = 1;
    out.push({ d: d.toISOString().slice(0, 10), level });
  }
  return out;
})();

export const ACTIVE_DAYS = YEAR.filter((c) => c.level > 0).length;
export const CURRENT_STREAK = (() => {
  let n = 0;
  for (let i = YEAR.length - 1; i >= 0; i--) { if (YEAR[i]!.level > 0) n++; else break; }
  return n;
})();
