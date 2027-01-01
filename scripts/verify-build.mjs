import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { siteOrigin } from "../src/site.mjs";

const html = readFileSync("dist/index.html", "utf8");
const origin = siteOrigin(process.env.SITE_ORIGIN);
const headings = [...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)];
assert.equal(headings.length, 1);
assert.equal(headings[0][1].replace(/<[^>]*>/g, ""), "Sell in 30 languages by Friday");
assert.equal(html.match(/<article\b/g)?.length, 3);
assert.match(html, />Starter</);
assert.match(html.replace(/<[^>]*>/g, ""), /\$19\/month/);
const leadCall = 'window.dataLayer.push({event: "generate_lead", plan: "starter"})';
assert.equal(html.split(leadCall).length - 1, 1, "Expected one literal Starter lead call");
assert.ok(html.includes(`rel="canonical" href="${origin}/"`));
assert.ok(html.includes(`property="og:image" content="${origin}/social.png"`));
assert.match(html, /<title>[^<]+<\/title>/);
for (const key of ["description", "og:description", "og:title"]) {
  assert.ok(html.includes(`="${key}" content="`));
}
const image = readFileSync("dist/social.png");
assert.equal(image.readUInt32BE(16), 1200);
assert.equal(image.readUInt32BE(20), 630);
console.log("Verified landing page, canonical URL and sharing metadata.");
