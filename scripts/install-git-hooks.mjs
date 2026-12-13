import { execSync } from "node:child_process";
import { mkdirSync, symlinkSync, unlinkSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

let hooksDir;
try {
  const gitDir = execSync("git rev-parse --absolute-git-dir", { encoding: "utf8" }).trim();
  hooksDir = join(gitDir, "hooks");
} catch {
  process.exit(0);
}

mkdirSync(hooksDir, { recursive: true });

const hook = fileURLToPath(new URL("./pre-commit", import.meta.url));
const dest = join(hooksDir, "pre-commit");

try {
  unlinkSync(dest);
} catch {
  // No existing hook to replace.
}

symlinkSync(relative(dirname(dest), hook), dest);
