import type { MediaId } from "@/media/manifest.generated";

/* Who to write to, as listed on /contatti. The footer only links there.
 *
 * TODO_CLIENT: every address here is a placeholder, and so is every name
 * except Luca's. The team has to confirm the official mailbox, Luca's address
 * and which professors at the Politecnico follow the project. Entries flagged
 * `placeholder` say so on the page, so nobody writes to an address that
 * does not exist. */
export type Contact = {
  id: string;
  name: string;
  role?: { it: string; en: string };
  email: string;
  /* A portrait from the team's shoot. Without one the card shows the brand
     mark for the team mailbox and initials for a person. */
  photo?: MediaId;
  mark?: boolean;
  placeholder?: boolean;
};

export const CONTACTS: Contact[] = [
  {
    id: "smartgreen",
    name: "SmartGreen",
    role: { it: "Contatto generale", en: "General enquiries" },
    email: "info@smartgreen.com",
    mark: true,
    placeholder: true,
  },
  {
    id: "luca-ghiotto",
    name: "Luca Ghiotto",
    role: { it: "Founder e responsabile", en: "Founder and lead" },
    email: "luca.ghiotto@smartgreen.com",
    photo: "img-chi-20-luca",
    placeholder: true,
  },
  {
    id: "docente-1",
    name: "Nome Cognome",
    role: { it: "Docente referente, Politecnico di Torino", en: "Faculty advisor, Politecnico di Torino" },
    email: "nome.cognome@polito.it",
    placeholder: true,
  },
  {
    id: "docente-2",
    name: "Nome Cognome",
    role: { it: "Docente referente, Politecnico di Torino", en: "Faculty advisor, Politecnico di Torino" },
    email: "nome.cognome@polito.it",
    placeholder: true,
  },
];
