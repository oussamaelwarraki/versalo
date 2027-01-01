import { defineConfig } from "astro/config";
import { siteOrigin } from "./src/site.mjs";

export default defineConfig({
  site: siteOrigin(process.env.SITE_ORIGIN),
  output: "static",
  build: { inlineStylesheets: "always" },
  devToolbar: { enabled: false },
});
