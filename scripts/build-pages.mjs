// Static build for GitHub Pages.
// Proxy (locale redirect) is not supported by `output: "export"`, so it is moved
// aside for the build and restored afterwards; the root redirect to /en/ is
// written as a static index.html instead.
import { spawnSync } from "node:child_process";
import { existsSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --root: static build served from a domain root (Firebase Hosting).
const atRoot = process.argv.includes("--root");
const basePath = atRoot ? "" : (process.env.PAGES_BASE_PATH ?? "/dumbo");
const defaultLocale = "en";
const proxy = join("src", "proxy.ts");
const parked = join("src", "proxy.ts.pages-build");

const env = {
  ...process.env,
  GITHUB_PAGES: "true",
  PAGES_BASE_PATH: basePath || "/",
  ...(atRoot && { NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dumbonursery.com" }),
  ...(atRoot && { NEXT_PUBLIC_BOOKING_ENDPOINT: process.env.NEXT_PUBLIC_BOOKING_ENDPOINT ?? "https://dumbo-booking.shereifelswaf7.workers.dev" }),
  SITE_NOINDEX: process.env.SITE_NOINDEX ?? "true",
};

let status = 1;
if (existsSync(proxy)) renameSync(proxy, parked);
try {
  const result = spawnSync("npx", ["next", "build"], { stdio: "inherit", env, shell: true });
  status = result.status ?? 1;
} finally {
  if (existsSync(parked)) renameSync(parked, proxy);
}

if (status !== 0) process.exit(status);

const target = `${basePath}/${defaultLocale}/`;
const redirectPage = (title) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${target}">
<link rel="canonical" href="${target}">
<title>${title}</title>
</head>
<body><p><a href="${target}">DUMBO Nursery</a></p></body>
</html>
`;

writeFileSync(join("out", "index.html"), redirectPage("DUMBO Nursery"));
writeFileSync(join("out", "404.html"), redirectPage("Page not found | DUMBO Nursery"));
// Serve the _next folder as-is (Jekyll would hide folders starting with "_").
writeFileSync(join("out", ".nojekyll"), "");
console.log(`\nStatic site ready in ./out (base path ${basePath || "/"}).`);
