// The deployment script requires a public origin. Local builds stay local.
export function siteOrigin(value = "http://localhost:4321") {
  const url = new URL(value);
  if (value === "http://localhost:4321") return value;
  if (
    url.protocol !== "https:" ||
    !url.hostname.includes(".") ||
    url.username ||
    url.password ||
    url.port ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.hostname.includes("preview") ||
    /^[a-f\d]{8}-.*\.workers\.dev$/.test(url.hostname)
  ) {
    throw new Error("Set SITE_ORIGIN to the stable production HTTPS origin.");
  }
  return url.origin;
}
