### Windows native UI (lean-design addition)

Load this when PRODUCT.md or `.lean/design/rules.md` names a Windows desktop target (WinUI 3, WPF, WinForms, Slint, egui, Flutter desktop, or a Tauri/Electron shell judged as a Windows app). The rules below are Fluent 2 and Windows 11 conventions, distilled. House rules from `.lean/design/rules.md` win over anything here.

#### Layout and size

- Design at 100% scale first, then check 125%, 150% and 200%. Use effective pixels (epx), never device pixels. Nothing may clip, overlap or truncate at 150% in the default window size.
- Windows are resizable. Show the default size and one small size (about 800x600). Content reflows or scrolls; it never gets cut off with no way to reach it.
- Spacing follows a 4 epx grid. Common steps: 4, 8, 12, 16, 24, 32. Page margin 24 on wide windows, 16 on narrow ones.
- Minimum hit target is 32 epx high for mouse/pen; use 40 or more on touch-first surfaces. Keep 4 epx between adjacent targets.

#### Title bar and window chrome

- Prefer the system title bar (Mica or Mica Alt backdrop on Windows 11). A custom title bar must keep: draggable region, minimize / maximize / close at the top right, snap-layouts hover on maximize, and the system menu on right-click of the icon.
- Caption buttons are 46 epx wide, 32 epx high. Close turns red on hover. Do not restyle them to look like macOS traffic lights.
- App title and icon sit top left. Search, if present, is centered or left-aligned in the title bar, not a floating pill below it.
- Rounded corners: 8 epx on windows, 4 epx on controls, 8 epx on cards and flyouts. Do not nest radius on radius.

#### Type, color, materials

- Font: Segoe UI Variable (Text at 14 px and below, Display above 36 px). Never ship a web font as the primary UI font in a native-feeling Windows app.
- Type ramp: Caption 12, Body 14, Body Strong 14 semibold, Subtitle 20, Title 28, Title Large 40. Body is 14, not 16.
- Support light, dark and high contrast. Read the system theme and accent; do not hard-code one accent. Contrast: 4.5:1 text, 3:1 for control boundaries and focus rings. In high contrast, use system colors only.
- Mica is for the window base layer; Acrylic is for transient surfaces (flyouts, menus). Cards sit on the base with a 1 px subtle stroke, not a heavy shadow.
- Icons: Segoe Fluent Icons or a matching 16/20 px stroke set, 1 px stroke, consistent size per toolbar.

#### Keyboard and focus

- Every action is reachable by keyboard. Tab order follows reading order; arrow keys move within a group (list, tab strip, menu); Enter and Space activate; Esc dismisses flyouts and dialogs.
- A visible focus rectangle is required on every focusable control: a 2 px inner and 1 px outer ring (white and black) or the system focus visual. Never `outline: none` without a replacement.
- Standard shortcuts: Ctrl+S, Ctrl+Z, Ctrl+Y, Ctrl+F, Ctrl+W, F5, F2 (rename), Delete, Alt+F4. Menu items show their shortcut at the right.
- Access keys (Alt+letter) for menu bars and dialog buttons when the app has a menu bar.
- Context menus open on right-click and the Menu key / Shift+F10.

#### Controls and patterns

- Navigation: left NavigationView (compact 48 epx rail, expanded 320 epx) for 5 or more top-level areas; top tabs for 2 to 4 peers. Selected item has the accent pill on its left edge.
- Dialogs: title, body, up to three buttons. Primary action is the accent button, at the right; the safe action sits beside it. No dialogs for things that can be undone.
- Commands live in a CommandBar (icon plus label, overflow into "..."), not a row of mystery icons.
- Lists and tables: 40 epx rows by default (32 compact), sticky header, visible selection, no zebra stripes by default.
- Status: InfoBar for inline messages, ProgressRing or ProgressBar for work, never a blocking spinner for something that can stream in.
- Toggle switch for settings that apply immediately; checkbox when the user must confirm with a button.

#### What reads as "not Windows"

- Rounded pill buttons on every control, large drop shadows, gradient headers, centered title text, hamburger-only navigation on a wide window, a web-style cookie-banner footer, 16 px body text, an all-caps nav.
- These are fails unless the product rules explicitly choose that look.
