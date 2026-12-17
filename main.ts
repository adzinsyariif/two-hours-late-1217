import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Morning boss, sorry I'm late. My alarm went off, I negotiated snooze like a union rep, and management (me) lost two hours. Online now.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", excuse, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", excuse, "utf8");
}
