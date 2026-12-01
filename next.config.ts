import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const makeConfig = (phase: string): NextConfig => ({
  reactStrictMode: true,
  // Keep `next dev`'s live Webpack/Turbopack chunks separate from `next build`.
  // Building while the dev server is open must not invalidate its runtime.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
});

export default makeConfig;
