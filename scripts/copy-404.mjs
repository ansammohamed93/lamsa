// GitHub Pages serves 404.html for unknown paths. Every real route also gets
// its own folder with an index.html so deep links answer 200 and open the app.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const routes = ["services", "looks", "studio", "reviews", "visit"];

const copy = readFileSync("src/content/ar/index.js", "utf8");
const slugs = [...copy.matchAll(/id: "([a-z0-9-]+)",\s*\n\s*group:/g)].map((m) => m[1]);

for (const route of [...routes, ...slugs.map((s) => `services/${s}`)]) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}
copyFileSync("docs/index.html", "docs/404.html");
console.log(`routes: ${routes.length} pages + ${slugs.length} services`);
