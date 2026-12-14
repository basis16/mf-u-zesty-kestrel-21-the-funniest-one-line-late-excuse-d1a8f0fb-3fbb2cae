import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Sorry I'm late, my neighbor's toddler hid my shoe and held out for a juice-box ransom.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
