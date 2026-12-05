### Tauri and native-feeling web UI (lean-design addition)

Load this when the project is a Tauri app (a `src-tauri/` folder, or `tauri.conf.json`), or a web UI shipped inside a desktop shell. On Windows also load `reference/windows.md`. The goal: the app must not look like a website in a frame. House rules from `.lean/design/rules.md` win over anything here.

#### Window chrome

- With `decorations: true` (default), the OS draws the title bar and the web view starts below it. Do not draw a second fake header with the app name.
- With `decorations: false` or `titleBarStyle: Overlay`, you own the title bar. Provide a drag region (`data-tauri-drag-region`, or `-webkit-app-region: drag`), exclude buttons and inputs from it, and render real minimize / maximize / close controls that match the OS. Respect the safe inset on macOS traffic lights.
- Set a sensible `minWidth` / `minHeight` in `tauri.conf.json` so layouts never break below the smallest designed size. Test the default window size and the minimum.
- Transparent or Mica / Acrylic windows (`transparent`, `windowEffects`): keep text on a surface with enough contrast; check light and dark.

#### Feel

- Disable page-like behavior: `user-select: none` on chrome (labels, buttons, nav), but keep it on content people copy. No text-cursor over buttons. `cursor: default` for controls, not `pointer` on everything.
- No rubber-band overscroll on the body, no pull to refresh, no browser context menu on chrome (keep it on text and inputs). The window never scrolls; panels do.
- No page transitions that reload the shell. Navigation swaps content inside persistent chrome.
- Scrollbars: style them thin and themed, or use overlay scrollbars; the default fat Chromium scrollbar breaks the illusion on Windows 11.
- Focus rings stay visible (see windows.md). Keyboard shortcuts match the OS: Ctrl on Windows and Linux, Cmd on macOS. Show them in menus.
- Right-click menus, drag and drop files, and system dialogs (open, save) use the OS versions via the Tauri plugins, not web lookalikes.
- Respect `prefers-color-scheme`, `prefers-reduced-motion`, and system accent (`AccentColor` / `accent-color`). Do not make the user pick a theme the OS already knows.

#### Type and fonts

- Use the OS UI font stack for chrome and dense UI: `system-ui, "Segoe UI Variable Text", "Segoe UI", -apple-system, "SF Pro Text", Roboto, sans-serif`. Body size 13 to 14 px, not the 16 px of a web page.
- A brand font is allowed for headings or a logo when the product rules say so. Bundle it locally (no CDN call at startup, the app may be offline) and set `font-display: block` for chrome to avoid a flash of the wrong font.
- Monospace for code and numbers in tables: `ui-monospace, "Cascadia Code", Consolas, monospace`, with `font-variant-numeric: tabular-nums` on figures.

#### Density and layout

- Desktop density, not marketing density: 28 to 36 px controls, 32 to 40 px rows, 8 px gaps. No hero sections, no full-width marketing cards inside the app.
- Use the window: a sidebar plus content, or a toolbar plus content. Avoid a single centered column floating in a wide window unless it is a reading surface.
- Do not use viewport-based type scaling (`vw` fonts). The window size changes constantly; type stays fixed.

#### Rendering and testing

- WebView2 (Windows) is Chromium. WKWebView (macOS) and WebKitGTK (Linux) lag on newer CSS; check `@supports` for anything recent (container queries, `:has`, view transitions, `color-mix`).
- For review shots, run the real app and attach over CDP: launch with `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS=--remote-debugging-port=<N>` and use a separate `WEBVIEW2_USER_DATA_FOLDER` per instance. Browser-only shots with mocked IPC (`mockIPC`) miss the window chrome; say so in the review.
