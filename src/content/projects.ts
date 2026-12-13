/* Prototypes, experiments and builds, as they appear on /progetti.
 *
 * Drafted on 2026-09-22 from what the team's own photographs show (see
 * design-resources/photos/CATALOG.md), and from the previous site for the
 * names. No years, no figures, no outcomes: every line says what the thing is
 * or does, not how well. The team should read these and correct them.
 *
 * tile sets the bento footprint on desktop: "feature" 2x2, "tall" 1x2,
 * "wide" 2x1, "small" 1x1. The order and the footprints are chosen so the
 * four column grid closes on a full 4x4 with no hole: keep the total at 16
 * cells when adding a project, or add a row's worth. images: the first is the tile, the rest are the
 * detail gallery. An image flagged illustrative is generated and the detail
 * says so. */
import type { MediaId } from "@/media/manifest.generated";
import type { RouteId } from "@/i18n/routes";

type L = { it: string; en: string };

export type Project = {
  slug: string;
  unit: "green" | "terra" | "space";
  tile: "feature" | "tall" | "wide" | "small";
  title: L;
  summary: L;
  body: L;
  images: { id: MediaId; illustrative?: boolean }[];
  link: RouteId;
  year?: string;
  imageId?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "astro-tuber",
    unit: "space",
    tile: "feature",
    title: { it: "Astro-Tuber", en: "Astro-Tuber" },
    summary: { it: "Patate in suolo marziano simulato.", en: "Potatoes in simulated Martian soil." },
    body: {
      it: "Il progetto da cui è nata SmartGreen Space: tuberi coltivati in regolite marziana simulata, corretta in dosi diverse, per capire cosa serve perché un suolo senza vita diventi fertile. Presentato in aula al Politecnico.",
      en: "The project SmartGreen Space grew out of: tubers grown in simulated Martian regolith, amended at different doses, to learn what a lifeless soil needs before it becomes fertile. Presented in a lecture hall at Politecnico.",
    },
    images: [{ id: "img-spa-03-astrotuber" }, { id: "img-spa-02-terriccio" }, { id: "img-spa-04-regolite", illustrative: true }],
    link: "spazio",
  },
  {
    slug: "fragole-idroponica",
    unit: "terra",
    tile: "tall",
    title: { it: "Fragole in idroponica", en: "Hydroponic strawberries" },
    summary: { it: "Vasche e canaline sotto LED, in growbox.", en: "Trays and channels under LED, in a grow tent." },
    body: {
      it: "Piante di fragola in vasche idroponiche e canaline NFT dentro le growbox del laboratorio, sotto barre LED. Si impollina a mano, fiore per fiore, e ogni vasca ha la sua centralina di sonde.",
      en: "Strawberry plants in hydroponic trays and NFT channels inside the lab's grow tents, under LED bars. Pollination is by hand, flower by flower, and every tray has its own box of probes.",
    },
    images: [{ id: "img-ter-01-hero" }, { id: "img-ter-03-impollina" }, { id: "img-ter-05-frutto" }],
    link: "terra",
  },
  {
    slug: "aeroponica-teca",
    unit: "terra",
    tile: "small",
    title: { it: "Prototipo aeroponico", en: "Aeroponic prototype" },
    summary: { it: "Radici sospese, nella teca.", en: "Suspended roots, in the cabinet." },
    body: {
      it: "Una teca con una vasca trasparente: le radici restano sospese e ricevono una nebbia di soluzione nutritiva, e si possono guardare mentre crescono. Serve a capire di quanta acqua ha davvero bisogno una pianta.",
      en: "A cabinet with a clear tank: the roots hang in the air, receive a mist of nutrient solution, and can be watched as they grow. It is there to find out how much water a plant really needs.",
    },
    images: [{ id: "img-ter-02-radici" }, { id: "img-sto-03-teca" }],
    link: "terra",
  },
  {
    slug: "campus-grapes",
    unit: "green",
    tile: "small",
    title: { it: "Campus Grapes", en: "Campus Grapes" },
    summary: { it: "Viti in vaso sul tetto verde.", en: "Vines in pots on the green roof." },
    body: {
      it: "Giovani viti in vasi a radice aerata, con i tutori, sul tetto verde del campus del Politecnico di Torino.",
      en: "Young vines in air pruning pots, staked, on the green roof of the Politecnico di Torino campus.",
    },
    images: [{ id: "img-ter-06-fiori" }],
    link: "storia",
  },
  {
    slug: "serre-live",
    unit: "green",
    tile: "wide",
    title: { it: "Le serre in diretta", en: "The greenhouses, live" },
    summary: { it: "Luci, sonde e un anno di attività.", en: "Lights, probes and a year of activity." },
    body: {
      it: "La pagina che mostra le serre come sono: il fotoperiodo delle luci, le letture delle sonde e un anno di attività giorno per giorno. Il collegamento ai dati veri è in arrivo, e fino ad allora la pagina lo dice.",
      en: "The page that shows the greenhouses as they are: the lights' photoperiod, the probe readings and a year of activity day by day. The connection to the real data is on its way, and until then the page says so.",
    },
    images: [{ id: "img-pro-01-hero" }, { id: "img-ter-04-sensori" }],
    link: "serre",
  },
  {
    slug: "regolite-fertile",
    unit: "space",
    tile: "feature",
    title: { it: "Regolite fertile", en: "Fertile regolith" },
    summary: { it: "Quanto aggiungere, e cosa.", en: "How much to add, and what." },
    body: {
      it: "Il gemello marziano del modello di crescita: vasche di regolite simulata corrette in dosi diverse, per insegnare a un algoritmo in quali quantità il suolo diventa fertile.",
      en: "The Martian twin of the growth model: beds of simulated regolith amended at different doses, to teach an algorithm at what quantities the soil becomes fertile.",
    },
    images: [{ id: "img-spa-01-hero", illustrative: true }],
    link: "spazio",
  },
  {
    slug: "algoritmo-crescita",
    unit: "terra",
    tile: "wide",
    title: { it: "Prevedere la crescita", en: "Predicting growth" },
    summary: { it: "Un modello che legge le vasche.", en: "A model that reads the trays." },
    body: {
      it: "Un modello di machine learning che, dalle condizioni della vasca (conducibilità, pH, temperatura dell'acqua, ore di luce), stimi come crescerà una pianta nei giorni successivi. Oggi siamo alla raccolta dei dati.",
      en: "A machine learning model that, from the conditions in the tray (conductivity, pH, water temperature, hours of light), estimates how a plant will grow over the following days. Today we are collecting the data.",
    },
    images: [{ id: "img-ter-06-fiori" }],
    link: "terra",
  },
];
