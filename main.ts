// Phone Dies at 1%: One-Line Joke Contest
// Writes one joke line to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// The joke is the last text anyone sends at 1%: "I'm outside" goes out,
// the phone dies before the door opens, and the guest is promoted from
// visitor to urban legend in the driveway.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 1%, I texted 'I'm outside,' my phone died, and I became an urban legend in my friend's driveway.";

// Gate guard: one line, 1-140 chars (this line: 99), 12-25 words
// (this line: 19), not only whitespace, no links, no doubled spaces.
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

const words = line.split(" ").filter(Boolean);
if (words.length < 12 || words.length > 25) {
  throw new Error(`entry word count ${words.length} outside 12-25`);
}
// The joke has to stay specific: the last percent, the last text, and
// the driveway where the legend was born must all survive.
for (const detail of ["At 1%", "I'm outside", "urban legend", "driveway"]) {
  if (!line.includes(detail)) {
    throw new Error(`entry lost its specific detail: ${detail}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
