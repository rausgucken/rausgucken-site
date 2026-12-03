// astro.config.mjs
import { defineConfig } from "astro/config";
export default defineConfig({
  // keep pre-Astro-7 whitespace handling
  compressHTML: true,
  site: "https://www.rausgucken.de",
  trailingSlash: "always",
  output: "static",
  build: {
    assets: "_assets",
  },
});
