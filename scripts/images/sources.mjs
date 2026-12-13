/* The image manifest, readable by plain node.
 *
 * zones is the list of text regions on the image, each with the WCAG ratio it
 * has to clear. Two different thresholds apply and conflating them is how the
 * eyebrow problem hides: display type over 24px needs 3:1, while a 12px
 * tracked uppercase eyebrow needs 4.5:1 (docs/principi.md §8). The solver takes
 * the largest alpha any zone demands.
 *
 * Coordinates are fractions of the master, x/y from the top left.
 *
 * photo names a master in design-resources/photos/ (the team's own frames,
 * catalogued in scripts/images/photos.mjs). Without it the master is a
 * generated PNG in design-resources/generated/<id>.png. aspect crops a photo
 * master to the slot's shape around the focal point before the ladder is
 * built. */
export const MEDIA_SOURCES = [
  /* Frame 0 of the hero loop, written by build-hero-video.mjs. The loop is
     animated from the team's own photo fragole-vasca-frutti-03, chosen because
     its dark tray is the quietest lower third in the whole shoot. */
  {
    id: "img-01-hero", focal: { x: 0.42, y: 0.60 }, scope: "green",
    /* Statement and the two CTAs sit at the top, over the tent wall, so the
       scrim runs from the top edge. The zone covers the whole text block. */
    scrimFrom: "top",
    zones: [{ x: 0.05, y: 0.10, w: 0.55, h: 0.34, target: 3 }],
  },
  /* Homepage process, band 4: one frame per step, swapped as the page scrolls. */
  { id: "img-04-step-1-germinazione", photo: "germogli-vassoio-alveolare-01", aspect: 4 / 5, focal: { x: 0.55, y: 0.60 }, scope: "green", zones: [], maxWidth: 1024 },
  { id: "img-04-step-2-trapianto",    photo: "guanti-piantina-01",      aspect: 4 / 5, focal: { x: 0.50, y: 0.45 }, scope: "green", zones: [], maxWidth: 1024 },
  { id: "img-04-step-3-ciclo",        photo: "fragole-vasca-tubi-02",   aspect: 4 / 5, focal: { x: 0.45, y: 0.55 }, scope: "green", zones: [], maxWidth: 1024 },
  { id: "img-04-step-4-raccolta",     photo: "fragola-rossa-01",        aspect: 4 / 5, focal: { x: 0.52, y: 0.50 }, scope: "green", zones: [], maxWidth: 1024 },
  {
    /* Generated: there is no regolith in the lab to photograph yet. */
    id: "img-08-greenspace", focal: { x: 0.62, y: 0.45 }, scope: "greenspace",
    zones: [{ x: 0.05, y: 0.58, w: 0.50, h: 0.32, target: 3 }],
  },
  { id: "img-09-where",        photo: "prototipo-teca-atrio-01",     aspect: 3 / 2, focal: { x: 0.50, y: 0.45 }, scope: "green", zones: [], maxWidth: 1440 },
  {
    /* No eyebrow zone: no lab frame is dark enough to carry a 12px eyebrow
       at 4.5:1, so the Terra band names itself with the lockup instead. */
    id: "img-13-terra", photo: "controluce-fragola-led-02", aspect: 3 / 2, focal: { x: 0.50, y: 0.45 }, scope: "terra",
    zones: [{ x: 0.05, y: 0.64, w: 0.50, h: 0.26, target: 3 }],
  },
  /* Le persone, band 25: un ritratto quadrato a testa, ritagliato sul viso e
     mostrato dentro un cerchio. maxWidth 480 perche non e mai dipinto piu
     grande di un pallino. */
  { id: "img-chi-20-luca",  photo: "ritratto-luca-ghiotto-01", aspect: 1, focal: { x: 0.520, y: 0.540 }, zoom: 0.66, scope: "green", zones: [], maxWidth: 480 },
  { id: "img-chi-21-p2",    photo: "ritratto-team-01",         aspect: 1, focal: { x: 0.470, y: 0.490 }, zoom: 0.6, scope: "green", zones: [], maxWidth: 480 },
  { id: "img-chi-22-p3",    photo: "ritratto-team-02",         aspect: 1, focal: { x: 0.520, y: 0.530 }, zoom: 0.6, scope: "green", zones: [], maxWidth: 480 },
  { id: "img-chi-23-p4",    photo: "ritratto-team-03",         aspect: 1, focal: { x: 0.500, y: 0.540 }, zoom: 0.6, scope: "green", zones: [], maxWidth: 480 },
  { id: "img-chi-24-p5",    photo: "ritratto-team-04",         aspect: 1, focal: { x: 0.480, y: 0.530 }, zoom: 0.6, scope: "green", zones: [], maxWidth: 480 },
  { id: "img-chi-25-p6",    photo: "ritratto-team-05",         aspect: 1, focal: { x: 0.430, y: 0.555 }, zoom: 0.6, scope: "green", zones: [], maxWidth: 480 },
  { id: "img-pro-01-hero",     photo: "growbox-vasca-ventola-01",    aspect: 3 / 2, focal: { x: 0.50, y: 0.45 }, scope: "green", zones: [{ x: 0.05, y: 0.64, w: 0.50, h: 0.26, target: 3 }] },
  /* Storia opener: frame 0 of the lab timelapse loop, written by
     build-hero-video.mjs storia. Statement bottom left over the scrim. */
  /* Unisciti opener: frame 0 of its own lab loop, statement bottom left. */
  { id: "img-uni-00-hero",     focal: { x: 0.50, y: 0.50 }, scope: "green", zones: [{ x: 0.05, y: 0.60, w: 0.55, h: 0.32, target: 3 }] },
  /* Posters of the team clips on /unisciti, one frame each written by
     build-team-clips.mjs. Vertical phone footage, painted inside a card. */
  { id: "img-uni-10-growbox", focal: { x: 0.50, y: 0.50 }, scope: "green", zones: [], maxWidth: 576 },
  { id: "img-uni-11-teca",    focal: { x: 0.50, y: 0.50 }, scope: "green", zones: [], maxWidth: 576 },
  { id: "img-uni-12-lavagna", focal: { x: 0.50, y: 0.50 }, scope: "green", zones: [], maxWidth: 576 },
  { id: "img-sto-00-hero",     focal: { x: 0.50, y: 0.50 }, scope: "green", zones: [{ x: 0.05, y: 0.60, w: 0.55, h: 0.32, target: 3 }] },
  /* Generated from the team's grow tent: the same box, filled with regolith. */
  { id: "img-spa-01-hero",     focal: { x: 0.52, y: 0.42 }, scope: "greenspace", zones: [{ x: 0.05, y: 0.62, w: 0.52, h: 0.28, target: 3 }] },
  { id: "img-ter-01-hero",     photo: "fragole-growbox-led-01",      aspect: 3 / 2, focal: { x: 0.60, y: 0.40 }, scope: "terra", zones: [{ x: 0.05, y: 0.62, w: 0.52, h: 0.28, target: 3 }] },
  { id: "img-met-01",          photo: "fragole-vasca-tubi-01",       aspect: 3 / 2, focal: { x: 0.50, y: 0.50 }, scope: "green", zones: [] },
  { id: "img-con-01-banco",    photo: "banco-lab-attrezzi-02",       aspect: 3 / 2, focal: { x: 0.50, y: 0.45 }, scope: "green", zones: [], maxWidth: 1440 },
  { id: "img-ter-06-fiori",    photo: "fiori-fragola-04",            aspect: 3 / 2, focal: { x: 0.35, y: 0.50 }, scope: "terra", zones: [] },
  /* Carousel and stack imagery. These sit inside cards at roughly 22rem, so
     they carry no display type and need no scrim, and maxWidth stops the
     ladder building widths nobody will ever be served. */
  { id: "img-pro-02-vasche",     photo: "vasca-fragole-dall-alto-01",       aspect: 3 / 2, focal: { x: 0.50, y: 0.50 }, scope: "green",      zones: [], maxWidth: 1024 },
  { id: "img-pro-03-nft",        photo: "nft-fragole-growbox-01",           aspect: 3 / 2, focal: { x: 0.50, y: 0.55 }, scope: "green",      zones: [], maxWidth: 1024 },
  { id: "img-pro-04-quadro",     photo: "cablaggio-quadro-pompa-01",        aspect: 3 / 2, focal: { x: 0.45, y: 0.35 }, scope: "green",      zones: [], maxWidth: 1024 },
  { id: "img-sto-02-germogli",   photo: "lana-roccia-germogli-01",          aspect: 4 / 5, focal: { x: 0.50, y: 0.55 }, scope: "green",      zones: [], maxWidth: 1024 },
  { id: "img-sto-03-teca",       photo: "prototipo-teca-mobile-01",         aspect: 4 / 5, focal: { x: 0.50, y: 0.45 }, scope: "green",      zones: [], maxWidth: 1024 },
  /* Storia chapters, one real frame each; chapter four pairs Terra and Space. */
  { id: "img-sto-10-nascita",   photo: "founder-tetto-airpot-01",          aspect: 4 / 5, focal: { x: 0.40, y: 0.50 }, scope: "green",      zones: [], maxWidth: 1024 },
  { id: "img-sto-11-prototipo", photo: "prototipo-aeroponica-teca-01",     aspect: 4 / 5, focal: { x: 0.50, y: 0.50 }, scope: "green",      zones: [], maxWidth: 1024 },
  { id: "img-sto-12-gare",      photo: "aula-presentazione-smartgreen-01", aspect: 4 / 5, focal: { x: 0.55, y: 0.40 }, scope: "green",      zones: [], maxWidth: 1024 },
  { id: "img-sto-13-terra",     photo: "growbox-doppio-impianto-01",       aspect: 4 / 5, focal: { x: 0.50, y: 0.50 }, scope: "terra",      zones: [], maxWidth: 1024 },
  { id: "img-sto-14-space",     photo: "growbox-vasca-terriccio-02",       aspect: 4 / 5, focal: { x: 0.50, y: 0.55 }, scope: "greenspace", zones: [], maxWidth: 1024 },
  /* Storia archive rail. */
  { id: "img-sto-20-teca-buio", photo: "prototipo-teca-mobile-02",         aspect: 4 / 5, focal: { x: 0.50, y: 0.50 }, scope: "green",      zones: [], maxWidth: 1024 },
  { id: "img-sto-21-frigo",     photo: "frigo-adesivi-lab-01",             aspect: 4 / 5, focal: { x: 0.40, y: 0.50 }, scope: "green",      zones: [], maxWidth: 1024 },
  { id: "img-sto-22-cantiere",  photo: "cantiere-tubi-cassetta-01",        aspect: 4 / 5, focal: { x: 0.50, y: 0.50 }, scope: "green",      zones: [], maxWidth: 1024 },
  { id: "img-spa-02-terriccio",  photo: "growbox-vasca-terriccio-01",       aspect: 4 / 5, focal: { x: 0.55, y: 0.55 }, scope: "greenspace", zones: [], maxWidth: 1024 },
  { id: "img-spa-03-astrotuber", photo: "aula-presentazione-astrotuber-01", aspect: 4 / 5, focal: { x: 0.50, y: 0.35 }, scope: "greenspace", zones: [], maxWidth: 1536 },
  { id: "img-spa-04-regolite",   focal: { x: 0.50, y: 0.50 }, scope: "greenspace", zones: [], maxWidth: 1024 },
  { id: "img-ter-02-radici",     photo: "prototipo-aeroponica-teca-01",     aspect: 4 / 5, focal: { x: 0.50, y: 0.60 }, scope: "terra",      zones: [], maxWidth: 1024 },
  { id: "img-ter-03-impollina",  photo: "ricercatore-impollina-02",         aspect: 4 / 5, focal: { x: 0.50, y: 0.50 }, scope: "terra",      zones: [], maxWidth: 1024 },
  { id: "img-ter-04-sensori",    photo: "impianto-scaffale-sensori-02",     aspect: 4 / 5, focal: { x: 0.55, y: 0.45 }, scope: "terra",      zones: [], maxWidth: 1024 },
  /* Homepage values carousel, band 3: one frame per value. */
  { id: "img-val-01-vivibilita",   photo: "pianta-vaso-atrio-01",         aspect: 4 / 5, focal: { x: 0.50, y: 0.50 }, scope: "green", zones: [], maxWidth: 1024 },
  { id: "img-val-02-resilienza",   photo: "serra-tunnel-orto-01",         aspect: 4 / 5, focal: { x: 0.50, y: 0.50 }, scope: "green", zones: [], maxWidth: 1024 },
  { id: "img-val-03-food-security", photo: "raccolto-basilico-mano-01",   aspect: 4 / 5, focal: { x: 0.50, y: 0.45 }, scope: "green", zones: [], maxWidth: 1024 },
  { id: "img-val-04-natura",       photo: "fiore-fragola-03",             aspect: 4 / 5, focal: { x: 0.35, y: 0.50 }, scope: "green", zones: [], maxWidth: 1024 },
  { id: "img-val-05-tecnologia",   photo: "impianto-scaffale-sensori-01", aspect: 4 / 5, focal: { x: 0.55, y: 0.45 }, scope: "green", zones: [], maxWidth: 1024 },
  { id: "img-ter-05-frutto",     photo: "fragola-rossa-03",                 aspect: 4 / 5, focal: { x: 0.45, y: 0.50 }, scope: "terra",      zones: [], maxWidth: 1024 },
  /* Settembre 2026: la teca montata con la lampada LED, in coda al carosello di /terra. */
  { id: "img-ter-07-teca-vetrina",   photo: "teca-led-vetrina-01",          aspect: 4 / 5, focal: { x: 0.50, y: 0.55 }, scope: "terra",      zones: [], maxWidth: 1024 },
  { id: "img-ter-08-teca-legno",     photo: "teca-led-laboratorio-01",      aspect: 4 / 5, focal: { x: 0.40, y: 0.55 }, scope: "terra",      zones: [], maxWidth: 1024 },
  { id: "img-ter-09-teca-cartello",  photo: "teca-led-work-in-progress-01", aspect: 4 / 5, focal: { x: 0.45, y: 0.45 }, scope: "terra",      zones: [], maxWidth: 1024 },
];
