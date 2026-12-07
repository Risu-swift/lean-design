# Changes from upstream

lean-design is a fork of [pbakaus/impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0, Copyright Paul Bakaus). This file records what we changed, as Apache-2.0 section 4(b) requires. LICENSE and NOTICE.md are kept as upstream has them.

Fork point: upstream `main` at `fd00b34ef`.

Upstream releases taken since then:
- 4.13.2 (tag `skill-v4.13.2`, 2026-12-07): engine 0.1.35 → 0.1.36. We applied only its skill and plugin changes (VERSION, engine checksums and version fields). The tag sits on a release branch, and merging it whole conflicts with `main`'s crate code we don't ship.

## New files (no upstream equivalent)

- `skill/reference/windows.md`: WinUI / WPF / Fluent conventions, DPI, title bar, keyboard focus.
- `skill/reference/tauri.md`: native-feeling web UI in a desktop shell, window chrome, OS fonts, how to attach for shots.
- `skill/reference/lean-review.md`: screenshot-only reviewer mode. Inputs: shots, element trees, `.lean/design/rules.md`, the task card. Output: `screen · state · size · where · what · fix`, at most 10 issues. Two independent passes (hard bans and rules, then defaults and taste), merged.
- `skill/reference/house-examples/`: three DESIGN.md examples copied verbatim from [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (MIT, license text in the folder's README.txt). Renamed `.DESIGN.txt` so the build's em-dash check on `*.md` does not reject them.
- `CHANGES.md`: this file.

## Edited upstream files (kept small so upstream merges stay clean)

- `skill/SKILL.src.md`: one block between `lean-design:begin` and `lean-design:end` markers, after the Setup steps. It reads `.lean/design/rules.md` and `~/.lean/design/house.md` first, and routes `review` / `lean`, Windows and Tauri targets to the new references.
- `plugin/skills/design/` (generated, renamed by the post-build script) and `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `plugin/.claude-plugin/plugin.json`: plugin and marketplace renamed to `lean-design`, description and owner fields updated. Author credit to Paul Bakaus is kept.

## Skill name: /lean-design:design

- The skill source in `skill/` keeps upstream's name (`impeccable`), so upstream merges stay clean.
- `scripts/lean-design-postbuild.mjs` (new) renames the generated Claude Code plugin copy afterwards. It moves `plugin/skills/impeccable/` to `plugin/skills/design/`, sets `name: design`, rewrites `skills/impeccable/` paths in hooks, agents and references, and turns `/impeccable <cmd>` into `/lean-design:design <cmd>`. It is idempotent.
- Rebuild the plugin copy after a change or an upstream merge:

  ```
  bun run build:skills:release   # upstream build; then revert provider dirs other than plugin/
  node scripts/lean-design-postbuild.mjs
  ```

- The launcher (`scripts/impeccable`) and engine binary are untouched. Engine verbs that look for `skills/impeccable` inside `~/.claude` (for example `hooks on` without a project skill) won't find the renamed plugin copy; the plugin's own hooks use the new path.

## Merging upstream

```
git fetch upstream
git merge upstream/main
```

Conflicts, if any, are expected only in `skill/SKILL.src.md` (our marked block) and the three manifest files.
