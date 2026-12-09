import { copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const dist = join(process.cwd(), "docs");
const from = join(dist, "index.html");
const to = join(dist, "404.html");

if (!existsSync(from)) {
  console.error("docs/index.html is missing, build first");
  process.exit(1);
}
copyFileSync(from, to);
