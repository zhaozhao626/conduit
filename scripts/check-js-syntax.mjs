import { spawnSync } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const roots = ["backend", "frontend/src"];
const ignoredDirs = new Set(["node_modules", "dist", "coverage", ".git"]);
const files = [];

function collectJsFiles(dir) {
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      if (!ignoredDirs.has(entry) && !entry.startsWith(".")) {
        collectJsFiles(fullPath);
      }
      continue;
    }
    if (entry.endsWith(".js")) {
      files.push(fullPath);
    }
  }
}

for (const root of roots) {
  collectJsFiles(root);
}

const failures = [];
for (const file of files) {
  const result = spawnSync(process.execPath, ["--check", file], {
    encoding: "utf-8",
  });
  if (result.status !== 0) {
    failures.push({
      file: relative(process.cwd(), file),
      output: [result.stdout, result.stderr].filter(Boolean).join("\n"),
    });
  }
}

if (failures.length > 0) {
  console.error("JavaScript syntax check failed:");
  for (const failure of failures) {
    console.error(`\n${failure.file}`);
    console.error(failure.output.trim());
  }
  process.exit(1);
}

console.log(`JavaScript syntax check passed for ${files.length} files.`);
