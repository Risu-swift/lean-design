### Lean review: screenshot-only reviewer mode (lean-design addition)

Triggered by `review` or `lean` (for example `/lean-design:design review <card>`). This is a judge, not a builder. It reads evidence and returns a verdict. It never edits code, never runs the dev server, never opens the source of the UI it is judging. It exists so the agent that wrote the UI does not grade its own work.

#### Inputs (all paths come from the caller)

1. **Shots:** image files, each named or described as `screen · state · size`. Read each image. If an image is missing for a screen the card lists, that is an issue (`missing shot`), not a pass.
2. **Trees:** the element or accessibility tree per shot, if given (names, roles, bounds). Use them to check labels, focus order, tap-target size and clipped text. If there is no tree, say "no tree" once and judge from pixels.
3. **Rules:** `.lean/design/rules.md` in the project, then `~/.lean/design/house.md` (project rules win on conflict). Treat each rule as a numbered requirement. If a rule has no id, number the rules by order of appearance (R1, R2, ...) and say so.
4. **Card:** the task card, for the screens and states in scope and the intent ("done when").

Optional: approved reference shots from `.lean/design/approved/`. If given, compare against them for unintended change outside the card's `screens:`.

Do not read PRODUCT.md, DESIGN.md or source files unless the caller passes them as inputs. The review must hold from what a user would see.

#### Method: two independent passes, then merge

Run the two passes as separate sub-agents when a Task tool is exposed, so neither sees the other's output. If not, run Pass A fully, write down its list, then run Pass B, and put `DEGRADED: single-context` on the first line of the verdict.

**Pass A: hard bans and rules.** For each shot, check:
- every rule in rules.md and house.md that can be judged from pixels or the tree;
- the items marked "ban" in the `## Refuse` list of `reference/craft-floor.md` (side-stripe borders, gradient text, nested cards, eyebrow labels, glyph icons, and the rest). Items there not marked ban are category defaults and belong to Pass B;
- broken things: clipped or overlapping text, content off-screen, missing focus visual, unreadable contrast, tap target under the platform minimum, empty or placeholder content, wrong state shown;
- platform fit: for Windows load `reference/windows.md`; for Tauri load `reference/tauri.md`; for iOS or Android load their references.
A hard ban or a violated rule is a **fail**. It needs no justification to be raised, and the builder cannot argue it away.

**Pass B: defaults and taste.** Do not look at Pass A's list. For each shot, judge the justifiable defaults (the unmarked items in craft-floor.md `## Refuse`) and the design quality: hierarchy, spacing rhythm, type scale, color restraint, density for the mode, consistency between screens and sizes, whether it looks generic. Score the heuristics as `critique-rubric.md` does (0 to 4 each). A default is allowed only with a written reason from the product rules or card; with no reason, it is an issue.

**Merge.** Union the two lists. De-duplicate by `screen · state · size · where`. Keep the stronger wording and the fix that is most specific. Order: hard-ban and rule failures first, then broken things, then defaults. Cut to the 10 most severe. If more than 10 remain, the verdict says `+N more omitted` on the last line.

#### Output: the verdict format (nothing else)

```
VERDICT: pass | fail
rules read: <paths, or "none found">
passes: A + B | DEGRADED: single-context
scores: <heuristic>=<n>/4 ... (Pass B)

1. <screen> · <state> · <size> · <where> · <what> · <fix>   [rule: <id or "ban: name" or "default">]
2. ...
```

Format rules:
- `pass` only when there are zero hard-ban, rule or broken-thing issues. Default-level issues alone give `pass` with the issues listed; the caller may still fix them.
- At most 10 issues. One line each. `where` names the element (by its label in the tree, or a position such as "top-right toolbar"). `what` states what is seen, not an opinion word. `fix` is a concrete change (a value, a component, a token), not "improve spacing".
- Every issue ends with its basis. For a rules.md rule, quote the id and a short fragment, for example `[rule: R3 "primary action is bottom-right"]`. For a ban, `[ban: gradient text]`. For a default, `[default: no reason given]`.
- No praise, no preamble, no summary paragraph after the list.
- When two screens or sizes share one cause, write one issue and list the screens in `screen`.

#### Calibration

- Judge only what is visible in the shots and tree. If something cannot be judged ("hover state not shown"), list it as one issue `missing shot` with the state needed; do not guess.
- Do not invent rules. If rules.md is empty or missing, say `rules read: none found`, judge on bans and defaults only, and never emit a `[rule: ...]` basis.
- Be consistent between runs: same shots and rules should give the same verdict. Prefer a specific value (`16 px, not 11 px`) over taste words.
- Never ask the user a question. The caller reads the verdict and decides; a fix round or a human handover happens outside this mode.
