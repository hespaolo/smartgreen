import type { MediaId } from "@/media/manifest.generated";

/* The people, one section, one portrait each.
 *
 * `founder` puts someone first in the row, which is a claim about a real
 * person and is only ever set from what the team told us.
 *
 * TODO_CLIENT: every entry flagged `placeholder` carries a real photograph
 * from the team's own shoot but an invented name and role, waiting for the
 * client to say who is who. Those cards show a "da confermare" marker. Fill in
 * the name and the role, then drop the flag. */
export type Member = {
  id: string;
  name: string;
  role: { it: string; en: string };
  photo?: MediaId;
  org?: string;
  founder?: boolean;
  placeholder?: boolean;
};

export const TEAM: Member[] = [
  {
    id: "luca-ghiotto",
    name: "Luca Ghiotto",
    role: { it: "Founder e responsabile", en: "Founder and lead" },
    photo: "img-chi-20-luca",
    org: "Civimatica",
    founder: true,
  },
  { id: "persona-2", name: "Nome Cognome", role: { it: "Ruolo", en: "Role" }, photo: "img-chi-21-p2", placeholder: true },
  { id: "persona-3", name: "Nome Cognome", role: { it: "Ruolo", en: "Role" }, photo: "img-chi-22-p3", placeholder: true },
  { id: "persona-4", name: "Nome Cognome", role: { it: "Ruolo", en: "Role" }, photo: "img-chi-23-p4", placeholder: true },
  { id: "persona-5", name: "Nome Cognome", role: { it: "Ruolo", en: "Role" }, photo: "img-chi-24-p5", placeholder: true },
  { id: "persona-6", name: "Nome Cognome", role: { it: "Ruolo", en: "Role" }, photo: "img-chi-25-p6", placeholder: true },
];

export const FOUNDERS = TEAM.filter((m) => m.founder);
export const ROSTER = TEAM.filter((m) => !m.founder);
