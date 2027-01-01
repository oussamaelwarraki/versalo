import { test } from "node:test";
import assert from "node:assert/strict";
import { siteBase, siteOrigin } from "../src/site.mjs";

test("local builds use the preview origin", () => {
  assert.equal(siteOrigin(), "http://localhost:4321");
});
test("canonical origin excludes trailing slash", () => {
  assert.equal(
    siteOrigin("https://store.example.org/"),
    "https://store.example.org",
  );
});
test("reject insecure, preview, non-root and tagged origins", () => {
  for (const input of [
    "http://example.org",
    "https://preview.example.org",
    "https://1234abcd-versalo.name.workers.dev",
    "https://example.org/test",
    "https://example.org/?utm_medium=x",
    "https://example.org/#signup",
    "",
  ])
    assert.throws(() => siteOrigin(input));
});

test("serve local root and GitHub project sites with consistent asset paths", () => {
  assert.equal(siteBase(), "/");
  assert.equal(siteBase("/versalo/"), "/versalo/");
  for (const path of ["//", "/../", "/foo/bar/", "versalo", "/versalo"]) {
    assert.throws(() => siteBase(path));
  }
});
