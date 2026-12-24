import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(dirname(fileURLToPath(import.meta.url)), "../dist");
const index = join(dist, "index.html");
const routes = ["sundays", "new", "story", "kids", "youth", "whats-on", "give"];

copyFileSync(index, join(dist, "404.html"));

for (const route of routes) {
  const dir = join(dist, route);
  mkdirSync(dir, { recursive: true });
  copyFileSync(index, join(dir, "index.html"));
}
