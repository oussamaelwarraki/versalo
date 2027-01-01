import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const url = new URL(process.argv[2]);
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });
    const response = await page.goto(url.href, { waitUntil: "networkidle" });
    assert.equal(response.status(), 200);
    const fits = async () => assert.ok(await page.evaluate(() =>
      document.documentElement.scrollWidth <= document.documentElement.clientWidth
    ));
    await fits();
    assert.equal(await page.locator("article").count(), 3);
    assert.ok(await page.locator("img").evaluateAll(images =>
      images.length > 0 && images.every(image => image.naturalWidth > 0)
    ));
    const social = await page.locator('meta[property="og:image"]').getAttribute("content");
    assert.equal(new URL(social).pathname, url.pathname + "social.png");
    const image = await page.request.get(new URL("social.png", url).href);
    assert.equal(image.status(), 200);
    assert.match(image.headers()["content-type"], /^image\/png/);
    await page.locator('[value="fr"]').check();
    assert.ok(await page.getByText("Chemise en lin").isVisible());
    const requests = [];
    page.on("request", request => requests.push(request.url()));
    const submit = page.getByRole("button", { name: "Get started" });
    await submit.click();
    assert.equal(await page.locator('[aria-invalid="true"]').count(), 2);
    await fits();
    await page.fill("#name", "Sam");
    await page.fill("#email", "sam@");
    await submit.click();
    assert.equal(await page.evaluate(() => document.activeElement.id), "email");
    assert.deepEqual(await page.evaluate(() => window.dataLayer ?? []), []);
    await page.fill("#email", "sam@example.com");
    await page.press("#email", "Enter");
    await page.locator("form").evaluate(form => form.requestSubmit());
    assert.match(await page.getByRole("status").innerText(), /Success/);
    assert.deepEqual(await page.evaluate(() => window.dataLayer), [
      { event: "generate_lead", plan: "starter" },
    ]);
    assert.equal(page.url(), url.href);
    assert.deepEqual(requests, []);
    await fits();
    await page.getByRole("link", { name: /Back to signup/ }).click();
    await page.waitForFunction(() => document.activeElement.getAttribute("role") === "status");
    assert.deepEqual(errors, []);
    console.log(`Browser checks passed at ${width}px`);
    await page.close();
  }
} finally {
  await browser.close();
}
