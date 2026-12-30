import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE = "I spotted a bus that looked exactly like me in my mirror and chased it for two stops, because I could not let it beat me to the depot.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function writeExcuse(dir: string): void {
  try {
    mkdirSync(dir, { recursive: true });
    const filePath = join(dir, "entry.txt");
    writeFileSync(filePath, EXCUSE, "utf8");
  } catch (err) {
    console.error("Failed to write excuse:", err);
    process.exit(1);
  }
}

function main(): void {
  writeExcuse(outputDir());
}

main();
