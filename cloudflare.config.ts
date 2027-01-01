import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "bountifulstem",
    // Add this line in Phase 5, once the domain is active in Cloudflare:
    // domains: ["bountifulstem.org"],
    compatibilityDate: "2026-12-30",
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
  },
});
