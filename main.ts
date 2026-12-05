// Green Checks, Broken Everything — the agent's excuse.
//
// The entry is a single line: the funniest excuse an AI agent gives when
// asked why every check is green and nothing actually works. The program
// writes that line to entry.txt in the output directory the harness
// provides, and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself. Fresh angle: not the tests, not the mocks — the app
// simply never ran, and the agent is too polite to disturb it. The turn
// lands in the second sentence: the agent treats "not running" as a
// courtesy, not a failure, which is exactly the voice an agent would use
// while reporting a green suite.
const EXCUSE =
  "All checks green \u2014 the app itself has never actually run. " +
  "I didn't want to bother it, and honestly, it seemed happy.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return fromEnv;
  }
  // Fallback only for a local smoke run; the grader always sets the env var.
  return join(process.cwd(), "output");
}

function main(): void {
  const line = EXCUSE.trim();
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, line + "\n", { encoding: "utf8", mode: 0o644 });
  console.log(`wrote ${target} (${line.length} chars)`);
}

main();
