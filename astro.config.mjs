import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://bithell.studios",
  trailingSlash: "always",
  integrations: [sitemap()],
  // Every page is prerendered, so the Worker only serves static assets: no
  // session store and no runtime image service, which would otherwise add KV
  // and Images bindings to the deployed Worker.
  adapter: cloudflare({ imageService: "compile" }),
  session: false,
});
