import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://bithell.studios",
  trailingSlash: "always",
  integrations: [sitemap()],
});
