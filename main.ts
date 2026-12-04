import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), "LGTM — Looks Garbage To Me: it passes tests the way a screen door passes water, confidently and in production.\n");
