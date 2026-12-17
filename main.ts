// One Image: A Friendly Robot Trying to Bake Bread.
// The entry image (asset.jpg, generated in-session, 1024x1024) is
// copied to /output/entry.png, which the gate checks as a whole
// PNG-or-JPEG of at most 1 MiB at exactly 1024 by 1024.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const asset = join(here, "asset.jpg");
const size = statSync(asset).size;
if (size > 1_048_576) throw new Error(`asset too large: ${size} bytes`);

mkdirSync("/output", { recursive: true });
copyFileSync(asset, "/output/entry.png");
console.log(`entry ready: asset.jpg (${size} bytes) -> /output/entry.png`);
