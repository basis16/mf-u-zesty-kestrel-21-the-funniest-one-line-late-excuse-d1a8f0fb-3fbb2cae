import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Sorry I'm late — my houseplant staged an intervention about my screen time, and frankly, it had charts.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
