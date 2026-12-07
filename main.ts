// Deterministic funniest doomsday prediction entry.
// No network, randomness, clock, or input is used; the line never changes.
// The program only creates /output and writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "On 3 March 2033, the world ends when every 'remind me tomorrow' notification arrives at once and civilization is buried under postponed decisions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
