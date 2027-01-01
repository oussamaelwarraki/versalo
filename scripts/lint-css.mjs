import { globSync, readFileSync } from "node:fs";
import stylelint from "stylelint";

const config = {
  rules: {
    "block-no-empty": true,
    "color-no-invalid-hex": true,
    "declaration-block-no-duplicate-properties": true,
    "declaration-no-important": true,
    "no-duplicate-selectors": true,
    "property-no-unknown": true,
    "unit-no-unknown": true,
  },
};

// Lint source CSS before Astro scopes selectors and optimizes declarations.
for (const file of globSync("src/**/*.{astro,css}")) {
  const source = readFileSync(file, "utf8");
  const blocks = file.endsWith(".css")
    ? [source]
    : [...source.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map(
        (match) => match[1],
      );
  for (const code of blocks) {
    const result = await stylelint.lint({ code, config, formatter: "string" });
    if (result.errored) {
      console.error(file, result.report);
      process.exitCode = 1;
    }
  }
}
