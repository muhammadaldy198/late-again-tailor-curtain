import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One excuse, written exactly as the judge should read it.

const excuse =
  "Sorry I'm late — my tailor sewed me to the fitting-room curtain at 8:10, and unpicking us both took twenty minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
chmodSync("/output/entry.txt", 0o644);
