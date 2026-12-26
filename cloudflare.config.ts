import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "bithell-studios-website",
    compatibilityDate: "2026-03-09",
    // No entrypoint: every page is prerendered, so this is an assets-only
    // Worker. The Astro adapter supplies the built files.
    assets: {
      notFoundHandling: "404-page",
    },
    // `cf deploy` applies these on every production deploy, so they are
    // declared here instead of being left as dashboard-only settings.
    domains: ["bithell.studio", "www.bithell.studio"],
    // Both default to off once `domains` is set. Branch builds are reviewed
    // on their workers.dev version URLs, so keep them on.
    workersDev: true,
    previewUrls: true,
  },
});
