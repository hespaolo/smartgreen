/* The catalogue of the team's own video clips. The originals live in
 * design-resources/video-team/ and, like the photographs, are not committed;
 * only the web encodes under public/media/video are. Every clip there is
 * either named here or listed in DISCARDED with the reason.
 *
 * All clips are phone footage, vertical 576x1024 at 30fps, no audio track.
 * faces flags clips with recognisable people. */
export const VIDEOS = [
  { src: "montaggio-growbox-tenda-01.mov", brand: "terra", faces: true, seconds: 32.7, subject: "Il team monta la struttura interna della growbox a tenda: ripiani, tavolo, vasi" },
  { src: "montaggio-teca-legno-01.mov", brand: "terra", faces: true, seconds: 23, subject: "Due membri del team montano la teca in legno accanto alle vetrate, la vasca nera sul tavolo" },
  { src: "lavagna-molecola-laboratorio-01.mov", brand: "green", faces: true, seconds: 31.4, subject: "In camice, disegnano una molecola alla lavagna; beute in primo piano" },
  { src: "giro-atrio-uffici-01.mov", brand: "green", seconds: 9, subject: "Camminata dall'atrio verde alla teca accesa e agli uffici, camera a mano e mossa" },
];

export const DISCARDED = {
  "scarto-pavimento-01.mov": "un solo fotogramma, pavimento sfocato",
  "scarto-uffici-mosso-01.mov": "due secondi di panoramica mossa sugli uffici",
};
