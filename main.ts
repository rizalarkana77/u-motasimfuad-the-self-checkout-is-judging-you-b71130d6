import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

function line(): string {
  return "Two minutes staring at the Pay button. The total isn't going to get embarrassed and leave. I checked. It's staying. So am I.";
}

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry line is empty");
  if (text.length > MAX_CHARS) throw new Error(`entry line exceeds ${MAX_CHARS} characters`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("entry line must be a single line");
  if (text !== text.trim()) throw new Error("entry line must not have leading or trailing whitespace");
}

function main(): void {
  const text = line();
  validate(text);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, text, "utf8");
  const back = readFileSync(file, "utf8");
  if (back !== text) throw new Error("read-back verification failed");
  const sha = createHash("sha256").update(back, "utf8").digest("hex");
  console.log(`entry.txt written (${back.length} chars) sha256=${sha}`);
}

main();
