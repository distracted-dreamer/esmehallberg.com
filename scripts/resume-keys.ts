/**
 * Print every résumé key, so authored content can reference the right item.
 *   bun run resume:keys
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { listResumeKeys, type ResumeData } from "../src/lib/resume-keys";

const root = fileURLToPath(new URL("..", import.meta.url));
const resume = JSON.parse(
	readFileSync(join(root, "src", "resume.json"), "utf8"),
) as ResumeData;

const rows = listResumeKeys(resume);
let section = "";

for (const row of rows) {
	if (row.section !== section) {
		section = row.section;
		console.log(`\n${section}`);
	}
	console.log(`  ${row.key.padEnd(66)} ${row.label}`);
}

console.log(`\n${rows.length} keys total.`);
