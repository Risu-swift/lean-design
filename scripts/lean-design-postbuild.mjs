#!/usr/bin/env node
// lean-design fork: rename the generated Claude Code plugin skill from `impeccable` to `design`,
// so the command is /lean-design:design. Runs on plugin/ only, after upstream's build
// (`bun run build:skills:release`), so the skill source in skill/ stays as upstream has it and
// upstream merges keep working. Idempotent.
//
// Usage: node scripts/lean-design-postbuild.mjs [pluginDir=plugin]
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || 'plugin');
const from = path.join(root, 'skills', 'impeccable');
const to = path.join(root, 'skills', 'design');

if (fs.existsSync(from)) {
  fs.rmSync(to, { recursive: true, force: true });
  fs.renameSync(from, to);
}
if (!fs.existsSync(to)) {
  console.error(`lean-design-postbuild: ${to} not found; run the upstream build first`);
  process.exit(1);
}

const TEXT = /\.(md|json|txt|cmd|sh|mjs|js)$|^impeccable$/;
const swaps = [
  // paths into the skill folder (posix and windows separators)
  [/skills\/impeccable\//g, 'skills/design/'],
  [/skills\\\\impeccable\\\\/g, 'skills\\\\design\\\\'],
  [/skills\\impeccable\\/g, 'skills\\design\\'],
  // the user-facing command, e.g. "/impeccable polish" -> "/lean-design:design polish"
  [/(^|[\s`"'(])\/impeccable(?=[\s`"')]|$)/gm, '$1/lean-design:design'],
];

let changed = 0;
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'bin' || e.name === 'node_modules') continue;
      walk(p);
    } else if (TEXT.test(e.name)) {
      const before = fs.readFileSync(p, 'utf8');
      let after = before;
      for (const [re, rep] of swaps) after = after.replace(re, rep);
      if (p === path.join(to, 'SKILL.md')) after = after.replace(/^name: impeccable$/m, 'name: design');
      if (after !== before) {
        fs.writeFileSync(p, after);
        changed++;
      }
    }
  }
};
walk(root);
console.log(`lean-design-postbuild: skill is now ${path.relative(process.cwd(), to)} (/lean-design:design); ${changed} files updated`);
