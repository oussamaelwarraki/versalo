import { siteOrigin } from "../src/site.mjs";
if (!siteOrigin(process.env.SITE_ORIGIN).startsWith("https://")) {
  throw new Error("Configure SITE_ORIGIN before publishing.");
}
