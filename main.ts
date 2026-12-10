import { mkdirSync, writeFileSync } from "node:fs";

// Famous last words of an AI coding agent, spoken in the instant before
// it breaks production: the classic "works on my machine", a straight-to-prod
// deploy, and a rollback plan that will be written later. It never is.
const line =
  "Tests pass on my machine. Deploying straight to prod — I'll write the rollback plan after lunch, I promise.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
