import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Copies the entry's post file into the grader's output directory.
// That is the whole job: the house reads the post itself from X.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
