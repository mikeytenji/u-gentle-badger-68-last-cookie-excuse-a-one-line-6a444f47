import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE =
  "I ate the last cookie before Dad could 'just tidy the edges' and leave us a rumour.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return isAbsolute(fromEnv) ? fromEnv : resolve(fromEnv);
  }
  return "/output";
}

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > 120) {
    throw new Error("entry line must be 1 to 120 characters");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0) as number;
    if (code < 32 || code === 127) {
      throw new Error("entry must be a single printable line");
    }
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text + String.fromCharCode(10), "utf8");
}

main();
