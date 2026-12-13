import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  /* Static export for Render's Static Site: `next build` writes the site to
     out/. Cache headers for /media/* (public, max-age=31536000, immutable)
     are set in Render's Headers settings, since headers() does not apply to
     an export. */
  output: "export",
  /* Photography is delivered as hand-rolled <picture> with AVIF sources built
     at author time by scripts/images/build-derivatives.mjs. next/image's
     optimizer would need a runtime and would renegotiate a format every
     supported browser already accepts. See docs/decisions.md ADR-007. */
  images: { unoptimized: true },
};

export default config;
