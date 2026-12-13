import type { MediaId } from "@/media/manifest.generated";

/* The story, told in four chapters, each with its dated milestones.
 *
 * TODO_CLIENT: every date and fact below is a PLAUSIBLE PLACEHOLDER written
 * to give the page its shape. None of it has been confirmed by the team.
 * Entries flagged `unconfirmed` render a small "da confermare" marker on the
 * page; drop the flag once the client has checked the line. */
type L = { it: string; en: string };

export type Milestone = {
  id: string;
  date: L;
  text: L;
  unconfirmed?: boolean;
};

export type Chapter = {
  id: string;
  year: string;
  title: L;
  body: L;
  images: { id: MediaId; alt: L }[];
  milestones: Milestone[];
  unconfirmed?: boolean;
};

export const CHAPTERS: Chapter[] = [
  {
    id: "nascita",
    year: "2021",
    unconfirmed: true,
    title: { it: "Com'è nato", en: "How it started" },
    body: {
      it: "Un gruppo di studenti del Politecnico di Torino e una domanda semplice: si può coltivare bene senza suolo, in città, con quello che si trova in un laboratorio?",
      en: "A group of students at the Politecnico di Torino and one simple question: can you grow well without soil, in the city, with what you find in a lab?",
    },
    images: [
      { id: "img-sto-10-nascita", alt: { it: "Due fondatori sul tetto verde del campus, tra i vasi", en: "Two founders on the campus green roof, among the pots" } },
    ],
    milestones: [
      { id: "m-2021-10", unconfirmed: true, date: { it: "Ottobre 2021", en: "October 2021" }, text: { it: "La prima riunione, in otto, in un'aula del Politecnico.", en: "The first meeting, eight of us, in a Politecnico classroom." } },
      { id: "m-2022-03", unconfirmed: true, date: { it: "Marzo 2022", en: "March 2022" }, text: { it: "SmartGreen diventa un team studentesco riconosciuto dall'ateneo.", en: "SmartGreen becomes a student team recognised by the university." } },
    ],
  },
  {
    id: "prototipo",
    year: "2022",
    unconfirmed: true,
    title: { it: "Il primo prototipo", en: "The first prototype" },
    body: {
      it: "Una vasca trasparente, una pompa e un ventilatore da scrivania. Radici sospese nell'aria e nebulizzate a intervalli. Smontata e rimontata più volte di quante ne ricordiamo.",
      en: "A clear tank, a pump and a desk fan. Roots hanging in the air, misted at intervals. Taken apart and rebuilt more times than we can remember.",
    },
    images: [
      { id: "img-sto-11-prototipo", alt: { it: "Il primo prototipo aeroponico: piantine su una vasca trasparente", en: "The first aeroponic prototype: seedlings on a clear tank" } },
    ],
    milestones: [
      { id: "m-2022-06", unconfirmed: true, date: { it: "Giugno 2022", en: "June 2022" }, text: { it: "I primi germogli in lana di roccia.", en: "The first sprouts in rockwool." } },
      { id: "m-2022-11", unconfirmed: true, date: { it: "Novembre 2022", en: "November 2022" }, text: { it: "La teca va in mostra nell'atrio del campus.", en: "The cabinet goes on show in the campus atrium." } },
    ],
  },
  {
    id: "gare",
    year: "2023",
    unconfirmed: true,
    title: { it: "Gare e riconoscimenti", en: "Competitions and recognition" },
    body: {
      it: "Portare il lavoro fuori dal laboratorio: presentazioni, concorsi, giurie. Ogni volta una domanda nuova da cui ripartire.",
      en: "Taking the work out of the lab: talks, competitions, juries. Each time a new question to start again from.",
    },
    images: [
      { id: "img-sto-12-gare", alt: { it: "La presentazione di SmartGreen proiettata in aula", en: "The SmartGreen presentation projected in a lecture hall" } },
    ],
    milestones: [
      { id: "m-2023-05", unconfirmed: true, date: { it: "Maggio 2023", en: "May 2023" }, text: { it: "La prima presentazione pubblica del progetto.", en: "The first public presentation of the project." } },
      { id: "m-2023-12", unconfirmed: true, date: { it: "Dicembre 2023", en: "December 2023" }, text: { it: "Finalisti a una competizione universitaria sull'agritech.", en: "Finalists in a university agritech competition." } },
    ],
  },
  {
    id: "unita",
    year: "2024",
    unconfirmed: true,
    title: { it: "Nascono Terra e Space", en: "Terra and Space are born" },
    body: {
      it: "Il lavoro cresce e si divide. SmartGreen Terra segue idroponica e aeroponica e allena un modello che prevede la crescita delle piante. SmartGreen Space lavora su regolite marziana simulata, per capire a quali dosi un suolo diventa fertile.",
      en: "The work grows and splits. SmartGreen Terra takes on hydroponics and aeroponics and trains a model that predicts plant growth. SmartGreen Space works on simulated Martian regolith, to learn at what doses a soil becomes fertile.",
    },
    images: [
      { id: "img-sto-13-terra", alt: { it: "La growbox di Terra con due vasche di fragole", en: "The Terra growbox with two strawberry tanks" } },
      { id: "img-sto-14-space", alt: { it: "La growbox di Space con la vasca di terriccio", en: "The Space growbox with its soil tray" } },
    ],
    milestones: [
      { id: "m-2024-02", unconfirmed: true, date: { it: "Febbraio 2024", en: "February 2024" }, text: { it: "Nasce SmartGreen Terra.", en: "SmartGreen Terra is born." } },
      { id: "m-2024-09", unconfirmed: true, date: { it: "Settembre 2024", en: "September 2024" }, text: { it: "Nasce SmartGreen Space, con il progetto Astro-Tuber.", en: "SmartGreen Space is born, with the Astro-Tuber project." } },
    ],
  },
];
