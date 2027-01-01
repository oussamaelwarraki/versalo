import { defineConfig } from "astro/config";
import { siteBase, siteOrigin } from "./src/site.mjs";

export default defineConfig({
  site: siteOrigin(process.env.SITE_ORIGIN),
  base: siteBase(process.env.SITE_BASE),
  trailingSlash: "always",
  output: "static",
  build: { inlineStylesheets: "always" },
  devToolbar: { enabled: false },
});
