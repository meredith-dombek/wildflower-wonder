import fs from "node:fs";
import { loadEnvConfig } from "@next/env";
import type { NextConfig } from "next";

// Read .env.local first, so the checks below see the Stripe key the owner saved there.
loadEnvConfig(process.cwd());

// The paid PDFs: private/downloads/<product slug>.pdf. Never in public/, so only the download route can hand them out.
const DOWNLOADS = "private/downloads";
const downloadFiles = fs.existsSync(DOWNLOADS)
  ? fs.readdirSync(DOWNLOADS).filter((f) => f.endsWith(".pdf")).map((f) => f.slice(0, -4))
  : [];

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85], minimumCacheTTL: 60 },
  // CLAUDE.md carries the "read the bundled Next docs" rule; AGENTS.md is a symlink to it.
  agentRules: false,
  // Only yes/no and file names reach the browser, never a key: lib/cart.ts uses them to decide what is for sale.
  env: {
    CHECKOUT_CONNECTED: process.env.STRIPE_SECRET_KEY ? "yes" : "",
    DOWNLOAD_FILES: downloadFiles.join(","),
  },
  // Ship the PDFs with the download route when the site is hosted.
  outputFileTracingIncludes: { "/api/download/*": [`./${DOWNLOADS}/**`] },
};

export default nextConfig;
