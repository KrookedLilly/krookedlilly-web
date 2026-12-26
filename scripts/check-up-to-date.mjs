// Runs before `npm run deploy`. A deploy replaces the whole live site with this checkout's build, so one
// made from a checkout that is missing commits from origin/main rolls the site back. The Mac mini also
// commits new ExfilCraft modpacks to main by itself (public/downloads/exfilcraft/), so a checkout can be
// behind even when nobody else is working on the site.
import { execFileSync } from "node:child_process";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();

git("fetch", "--quiet", "origin", "main");
const missing = Number(git("rev-list", "--count", "HEAD..origin/main"));
if (missing > 0) {
  console.error(`Not deploying: this checkout is missing ${missing} commit(s) from origin/main. Run: git pull`);
  process.exit(1);
}
