/* Written by scripts/images/build-derivatives.mjs. Do not edit by hand.
   Until an image has been generated, measured and encoded, its id is simply
   absent here and Photo renders a labelled placeholder slot. */
export type MediaEntry = {
  v: string;
  width: number;
  height: number;
  widths: number[];
  fallbackWidth: number;
  focal: { x: number; y: number };
  scrimOpacity: number | null;
};

export const MEDIA: Record<string, MediaEntry | undefined> = {
  "img-01-hero": {
    "v": "8d090ce8",
    "width": 1600,
    "height": 892,
    "widths": [
      480,
      768,
      1024,
      1440
    ],
    "fallbackWidth": 1440,
    "focal": {
      "x": 0.42,
      "y": 0.6
    },
    "scrimOpacity": 0.74
  },
  "img-04-step-1-germinazione": {
    "v": "9e168a6d",
    "width": 490,
    "height": 613,
    "widths": [
      480,
      490
    ],
    "fallbackWidth": 490,
    "focal": {
      "x": 0.55,
      "y": 0.58
    },
    "scrimOpacity": null
  },
  "img-04-step-2-trapianto": {
    "v": "0897510e",
    "width": 1080,
    "height": 1350,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-04-step-3-ciclo": {
    "v": "3585b081",
    "width": 864,
    "height": 1080,
    "widths": [
      480,
      768,
      864
    ],
    "fallbackWidth": 864,
    "focal": {
      "x": 0.5,
      "y": 0.55
    },
    "scrimOpacity": null
  },
  "img-04-step-4-raccolta": {
    "v": "e384cc16",
    "width": 864,
    "height": 1080,
    "widths": [
      480,
      768,
      864
    ],
    "fallbackWidth": 864,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-08-greenspace": {
    "v": "7c0dc56c",
    "width": 2400,
    "height": 1560,
    "widths": [
      480,
      768,
      1024,
      1440,
      1920,
      2400
    ],
    "fallbackWidth": 1440,
    "focal": {
      "x": 0.62,
      "y": 0.45
    },
    "scrimOpacity": 0.35
  },
  "img-09-where": {
    "v": "926c8fbb",
    "width": 1920,
    "height": 1280,
    "widths": [
      480,
      768,
      1024,
      1440
    ],
    "fallbackWidth": 1440,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-13-terra": {
    "v": "312281d8",
    "width": 1616,
    "height": 1077,
    "widths": [
      480,
      768,
      1024,
      1440
    ],
    "fallbackWidth": 1440,
    "focal": {
      "x": 0.5,
      "y": 0.45
    },
    "scrimOpacity": 0.35
  },
  "img-chi-20-luca": {
    "v": "de315890",
    "width": 792,
    "height": 792,
    "widths": [
      480
    ],
    "fallbackWidth": 480,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-chi-21-p2": {
    "v": "8184698d",
    "width": 1152,
    "height": 1152,
    "widths": [
      480
    ],
    "fallbackWidth": 480,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-chi-22-p3": {
    "v": "4db2f0b6",
    "width": 1152,
    "height": 1152,
    "widths": [
      480
    ],
    "fallbackWidth": 480,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-chi-23-p4": {
    "v": "1d7588d0",
    "width": 1152,
    "height": 1152,
    "widths": [
      480
    ],
    "fallbackWidth": 480,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-chi-24-p5": {
    "v": "a4087439",
    "width": 1152,
    "height": 1152,
    "widths": [
      480
    ],
    "fallbackWidth": 480,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-chi-25-p6": {
    "v": "39593775",
    "width": 1152,
    "height": 1152,
    "widths": [
      480
    ],
    "fallbackWidth": 480,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-pro-01-hero": {
    "v": "8dfdc9a8",
    "width": 1616,
    "height": 1077,
    "widths": [
      480,
      768,
      1024,
      1440
    ],
    "fallbackWidth": 1440,
    "focal": {
      "x": 0.5,
      "y": 0.45
    },
    "scrimOpacity": 0.7
  },
  "img-uni-00-hero": {
    "v": "8e9239ad",
    "width": 1600,
    "height": 900,
    "widths": [
      480,
      768,
      1024,
      1440
    ],
    "fallbackWidth": 1440,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": 0.35
  },
  "img-uni-10-growbox": {
    "v": "c3b830e6",
    "width": 576,
    "height": 1024,
    "widths": [
      480,
      576
    ],
    "fallbackWidth": 576,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-uni-11-teca": {
    "v": "2c8dd469",
    "width": 576,
    "height": 1024,
    "widths": [
      480,
      576
    ],
    "fallbackWidth": 576,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-uni-12-lavagna": {
    "v": "6a9b33ba",
    "width": 576,
    "height": 1024,
    "widths": [
      480,
      576
    ],
    "fallbackWidth": 576,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-sto-00-hero": {
    "v": "67e8a04d",
    "width": 1600,
    "height": 900,
    "widths": [
      480,
      768,
      1024,
      1440
    ],
    "fallbackWidth": 1440,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": 0.66
  },
  "img-spa-01-hero": {
    "v": "77bf33df",
    "width": 2560,
    "height": 1717,
    "widths": [
      480,
      768,
      1024,
      1440,
      1920,
      2400
    ],
    "fallbackWidth": 1440,
    "focal": {
      "x": 0.52,
      "y": 0.42
    },
    "scrimOpacity": 0.74
  },
  "img-ter-01-hero": {
    "v": "b70d0178",
    "width": 1616,
    "height": 1077,
    "widths": [
      480,
      768,
      1024,
      1440
    ],
    "fallbackWidth": 1440,
    "focal": {
      "x": 0.6,
      "y": 0.4
    },
    "scrimOpacity": 0.68
  },
  "img-met-01": {
    "v": "e7c8a706",
    "width": 1616,
    "height": 1077,
    "widths": [
      480,
      768,
      1024,
      1440
    ],
    "fallbackWidth": 1440,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-con-01-banco": {
    "v": "6c769233",
    "width": 1920,
    "height": 1280,
    "widths": [
      480,
      768,
      1024,
      1440
    ],
    "fallbackWidth": 1440,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-ter-06-fiori": {
    "v": "7e53c03b",
    "width": 1616,
    "height": 1077,
    "widths": [
      480,
      768,
      1024,
      1440
    ],
    "fallbackWidth": 1440,
    "focal": {
      "x": 0.35,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-pro-02-vasche": {
    "v": "bd519387",
    "width": 1616,
    "height": 1077,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-pro-03-nft": {
    "v": "0c89688b",
    "width": 2560,
    "height": 1707,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-pro-04-quadro": {
    "v": "8357c94a",
    "width": 1920,
    "height": 1280,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.45,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-sto-02-germogli": {
    "v": "02dd9171",
    "width": 1920,
    "height": 2400,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.52
    },
    "scrimOpacity": null
  },
  "img-sto-03-teca": {
    "v": "a1432626",
    "width": 1920,
    "height": 2400,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.48
    },
    "scrimOpacity": null
  },
  "img-sto-10-nascita": {
    "v": "6577793a",
    "width": 1536,
    "height": 1920,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.4,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-sto-11-prototipo": {
    "v": "e8c95030",
    "width": 1920,
    "height": 2400,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-sto-12-gare": {
    "v": "98b3bb86",
    "width": 1920,
    "height": 2400,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.55,
      "y": 0.43
    },
    "scrimOpacity": null
  },
  "img-sto-13-terra": {
    "v": "4e7037ee",
    "width": 864,
    "height": 1080,
    "widths": [
      480,
      768,
      864
    ],
    "fallbackWidth": 864,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-sto-14-space": {
    "v": "bf1f096f",
    "width": 1920,
    "height": 2400,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.52
    },
    "scrimOpacity": null
  },
  "img-sto-20-teca-buio": {
    "v": "cbbf6310",
    "width": 1920,
    "height": 2400,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-sto-21-frigo": {
    "v": "a9565d4e",
    "width": 1920,
    "height": 2400,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.4,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-sto-22-cantiere": {
    "v": "ff5d68c4",
    "width": 1920,
    "height": 2400,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-spa-02-terriccio": {
    "v": "96a0dfe8",
    "width": 1920,
    "height": 2400,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.55,
      "y": 0.52
    },
    "scrimOpacity": null
  },
  "img-spa-03-astrotuber": {
    "v": "229cbbe7",
    "width": 1536,
    "height": 1920,
    "widths": [
      480,
      768,
      1024,
      1440
    ],
    "fallbackWidth": 1440,
    "focal": {
      "x": 0.5,
      "y": 0.37
    },
    "scrimOpacity": null
  },
  "img-spa-04-regolite": {
    "v": "1e2bcdd4",
    "width": 1856,
    "height": 2304,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-ter-02-radici": {
    "v": "d1d95976",
    "width": 1920,
    "height": 2400,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.57
    },
    "scrimOpacity": null
  },
  "img-ter-03-impollina": {
    "v": "01d08070",
    "width": 1080,
    "height": 1350,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-ter-04-sensori": {
    "v": "0213a7b2",
    "width": 1080,
    "height": 1350,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.55,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-val-01-vivibilita": {
    "v": "3cb14ffa",
    "width": 1920,
    "height": 2400,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-val-02-resilienza": {
    "v": "db58c118",
    "width": 1920,
    "height": 2400,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-val-03-food-security": {
    "v": "84c3b591",
    "width": 1440,
    "height": 1800,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-val-04-natura": {
    "v": "4153d217",
    "width": 864,
    "height": 1080,
    "widths": [
      480,
      768,
      864
    ],
    "fallbackWidth": 864,
    "focal": {
      "x": 0.5,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-val-05-tecnologia": {
    "v": "953ee110",
    "width": 1080,
    "height": 1350,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.55,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-ter-05-frutto": {
    "v": "0eb8f94b",
    "width": 1080,
    "height": 1350,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.45,
      "y": 0.5
    },
    "scrimOpacity": null
  },
  "img-ter-07-teca-vetrina": {
    "v": "bc68aa38",
    "width": 1536,
    "height": 1920,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.5,
      "y": 0.52
    },
    "scrimOpacity": null
  },
  "img-ter-08-teca-legno": {
    "v": "93091380",
    "width": 1536,
    "height": 1920,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.4,
      "y": 0.52
    },
    "scrimOpacity": null
  },
  "img-ter-09-teca-cartello": {
    "v": "fdbf26a7",
    "width": 1536,
    "height": 1920,
    "widths": [
      480,
      768,
      1024
    ],
    "fallbackWidth": 1024,
    "focal": {
      "x": 0.45,
      "y": 0.48
    },
    "scrimOpacity": null
  }
};

export type MediaId =
  | "img-01-hero"
  | "img-04-step-1-germinazione"
  | "img-04-step-2-trapianto"
  | "img-04-step-3-ciclo"
  | "img-04-step-4-raccolta"
  | "img-08-greenspace"
  | "img-09-where"
  | "img-13-terra"
  | "img-chi-20-luca"
  | "img-chi-21-p2"
  | "img-chi-22-p3"
  | "img-chi-23-p4"
  | "img-chi-24-p5"
  | "img-chi-25-p6"
  | "img-pro-01-hero"
  | "img-uni-00-hero"
  | "img-uni-10-growbox"
  | "img-uni-11-teca"
  | "img-uni-12-lavagna"
  | "img-sto-00-hero"
  | "img-spa-01-hero"
  | "img-ter-01-hero"
  | "img-met-01"
  | "img-con-01-banco"
  | "img-ter-06-fiori"
  | "img-pro-02-vasche"
  | "img-pro-03-nft"
  | "img-pro-04-quadro"
  | "img-sto-02-germogli"
  | "img-sto-03-teca"
  | "img-sto-10-nascita"
  | "img-sto-11-prototipo"
  | "img-sto-12-gare"
  | "img-sto-13-terra"
  | "img-sto-14-space"
  | "img-sto-20-teca-buio"
  | "img-sto-21-frigo"
  | "img-sto-22-cantiere"
  | "img-spa-02-terriccio"
  | "img-spa-03-astrotuber"
  | "img-spa-04-regolite"
  | "img-ter-02-radici"
  | "img-ter-03-impollina"
  | "img-ter-04-sensori"
  | "img-val-01-vivibilita"
  | "img-val-02-resilienza"
  | "img-val-03-food-security"
  | "img-val-04-natura"
  | "img-val-05-tecnologia"
  | "img-ter-05-frutto"
  | "img-ter-07-teca-vetrina"
  | "img-ter-08-teca-legno"
  | "img-ter-09-teca-cartello";

/* Hash of the hero loop renditions, for the same cache reason. */
export const HERO_VIDEO_VERSION = "c6e6e76e";
