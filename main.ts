// Boost make.fun on X — entry build.
// Writes out/entry.json describing this make.fun bounty entry.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = {
  title: "Boost make.fun on X",
  bounty: "boost-x-daily-20261231-2000",
  bountyUrl: "https://make.fun/bounty/boost-x-daily-20261231-2000",
  makefunAccount: "yan1830",
  xAccount: "Tomysiru",
  pooledPostsFrom: "https://x.com/makefunai/status/2134386836470653401",
  playCode: "makefun-antler-stallion-drawer",
};

const root = new URL(".", import.meta.url).pathname;
await mkdir(join(root, "out"), { recursive: true });
await writeFile(join(root, "out", "entry.json"), JSON.stringify(entry, null, 2) + "\n");
console.log("Wrote out/entry.json for", entry.bounty);
