# Changes from upstream

lean-design is a fork of [pbakaus/impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0, Copyright Paul Bakaus). This file records what we changed, as Apache-2.0 section 4(b) requires. LICENSE and NOTICE.md are kept as upstream has them.

Fork point: upstream `main` at `fd00b34ef`.

## New files (no upstream equivalent)

- `skill/reference/windows.md`: WinUI / WPF / Fluent conventions, DPI, title bar, keyboard focus.
- `skill/reference/tauri.md`: native-feeling web UI in a desktop shell, window chrome, OS fonts, how to attach for shots.
- `skill/reference/lean-review.md`: screenshot-only reviewer mode. Inputs: shots, element trees, `.lean/design/rules.md`, the task card. Output: `screen · state · size · where · what · fix`, at most 10 issues. Two independent passes (hard bans and rules, then defaults and taste), merged.
- `skill/reference/house-examples/`: three DESIGN.md examples copied verbatim from [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (MIT, license text in the folder's README.txt). Renamed `.DESIGN.txt` so the build's em-dash check on `*.md` does not reject them.
- `CHANGES.md`: this file.

## Edited upstream files (kept small so upstream merges stay clean)

- `skill/SKILL.src.md`: one block between `lean-design:begin` and `lean-design:end` markers, after the Setup steps. It reads `.lean/design/rules.md` and `~/.lean/design/house.md` first, and routes `review` / `lean`, Windows and Tauri targets to the new references.
- `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `plugin/.claude-plugin/plugin.json`: plugin and marketplace renamed to `lean-design`, description and owner fields updated. Author credit to Paul Bakaus is kept.

## Not changed on purpose

- The skill's internal name stays `impeccable`, so the command is `/lean-design:impeccable` when installed as a plugin. Renaming it touches the generated provider copies, the engine launcher and tests, and would make every upstream merge conflict.
- The launcher and engine binary are untouched. The generated provider copies and `plugin/skills/impeccable/` are refreshed by upstream's release build only (see `CLAUDE.md`), not hand-edited here. Until `bun run build:release` is run on a release branch, the plugin copy does not contain the additions above.

## Merging upstream

```
git fetch upstream
git merge upstream/main
```

Conflicts, if any, are expected only in `skill/SKILL.src.md` (our marked block) and the three manifest files.
