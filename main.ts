// Phone Dies at 1%: One-Line Joke Contest
// Writes one joke line to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// The joke is the last text anyone sends at 1%: "I'm outside" goes out,
// the phone dies before the door opens, and the guest is promoted from
// visitor to urban legend in the driveway.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 1%, I texted 'I'm outside,' my phone died, and I became an urban legend in my friend's driveway.";

const line = LINE.trim().replace(/\s+/g, " ");
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry length ${line.length} outside gate 1-140`);
}
if (/\r|\n/.test(line)) {
  throw new Error("entry must be a single line");
}
if (!/\S/.test(line)) {
  throw new Error("entry must not be only whitespace");
}
if (/https?:\/\//.test(line)) {
  throw new Error("entry must not contain a link");
}
if (/  /.test(line)) {
  throw new Error("entry must not contain doubled spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
