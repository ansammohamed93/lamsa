import { copyFileSync, mkdirSync } from "node:fs";

const routes = ["services", "looks", "team", "reviews", "contact"];

for (const route of routes) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}

copyFileSync("docs/index.html", "docs/404.html");
console.log(`docs/404.html plus ${routes.length} route entries written`);
