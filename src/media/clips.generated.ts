/* Written by scripts/images/build-team-clips.mjs. Do not edit by hand. */
export const TEAM_CLIPS = {
  "montaggio-growbox": "team-montaggio-growbox-4efa1b64",
  "montaggio-teca": "team-montaggio-teca-05c3d2e0",
  "lavagna": "team-lavagna-76784440"
} as const;

export type TeamClip = keyof typeof TEAM_CLIPS;
