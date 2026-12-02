/**
 * Sync the canonical résumé into the site.
 *
 * The résumé lives in a separate, private repo — the source of truth. Its
 * `json_to_latex.py` renders `base.json` to `pdf/base.pdf`. This copies both
 * artifacts into the site, committed so builds on any host (e.g. GitHub
 * Actions) work without private access *and* without LaTeX:
 *
 *   base.json    → src/resume.json                (drives /resume, About, home)
 *   pdf/base.pdf → public/esme-hallberg-resume.pdf (the real PDF the site links)
 *
 *   bun run sync:resume            # copy the source into the site
 *   bun run check:resume           # exit 1 if out of date (use in CI)
 *
 * Source resolution, in order:
 *   --source <path>  →  $RESUME_PATH  →  ~/repos/resume/base.json
 * The PDF is read next to the source (…/pdf/base.pdf); override with --pdf-source.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

const args = process.argv.slice(2);
const check = args.includes("--check");
const arg = (name: string) => {
	const i = args.indexOf(name);
	return i !== -1 ? args[i + 1] : undefined;
};

const source =
	arg("--source") ??
	process.env.RESUME_PATH ??
	join(homedir(), "repos", "resume", "base.json");
const pdfSource = arg("--pdf-source") ?? join(dirname(source), "pdf", "base.pdf");

interface Target {
	label: string;
	src: string;
	dest: string;
	binary: boolean;
	hint: string;
}

const targets: Target[] = [
	{
		label: "src/resume.json",
		src: source,
		dest: join(root, "src", "resume.json"),
		binary: false,
		hint: "Set RESUME_PATH or pass --source <path>.",
	},
	{
		label: "public/esme-hallberg-resume.pdf",
		src: pdfSource,
		dest: join(root, "public", "esme-hallberg-resume.pdf"),
		binary: true,
		hint: "Build it in the résumé repo: python json_to_latex.py base.json --compile",
	},
];

for (const t of targets) {
	if (!existsSync(t.src)) {
		console.error(`✗ Résumé ${t.label} source not found: ${t.src}`);
		console.error(`  ${t.hint}`);
		process.exit(1);
	}
}

const isInSync = (t: Target) => {
	if (!existsSync(t.dest)) return false;
	const incoming = readFileSync(t.src, t.binary ? undefined : "utf8");
	const current = readFileSync(t.dest, t.binary ? undefined : "utf8");
	return t.binary
		? (incoming as Buffer).equals(current as Buffer)
		: (incoming as string).trim() === (current as string).trim();
};

const stale = targets.filter((t) => !isInSync(t));

if (check) {
	if (stale.length) {
		console.error(
			`✗ Out of date: ${stale.map((t) => t.label).join(", ")}. Run \`bun run sync:resume\` and commit.`,
		);
		process.exit(1);
	}
	console.log("✓ Résumé snapshot is up to date.");
	process.exit(0);
}

if (!stale.length) {
	console.log("✓ Résumé snapshot already up to date.");
	process.exit(0);
}

for (const t of stale) {
	writeFileSync(t.dest, readFileSync(t.src, t.binary ? undefined : "utf8"));
	console.log(`✓ Synced ${t.label}: ${t.src} → ${t.dest}`);
}
