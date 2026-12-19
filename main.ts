import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const generatorPath = new URL("./generator.js", import.meta.url).pathname;
const { generateEntry } = require(generatorPath) as {
  generateEntry: () => string;
};

const generated: unknown = generateEntry();
if (typeof generated !== "string") {
  throw new Error("generateEntry() must return a string.");
}
const entry: string = generated.trim();
const wordCount: number = entry.split(/\s+/).filter(Boolean).length;

if (entry.length < 1 || entry.length > 180) {
  throw new Error(`Entry must be 1-180 characters, got ${entry.length}.`);
}
if (wordCount >= 25) {
  throw new Error(`Entry must be fewer than 25 words, got ${wordCount}.`);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");

console.log(entry);
