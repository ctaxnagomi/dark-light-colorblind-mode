# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

Project scope
- Two delivery surfaces share the same feature: an accessible theme mode toggle supporting light, dark, and colorblind modes.
  - Web demo: static HTML/CSS/JS under web/
  - WordPress plugin: wp-plugin/theme-mode-toggle/

Commands
- Preview the web demo locally
  - Node (if available):
    - npx serve web -l 8080
    - or: npx http-server web -p 8080
  - Python (any version with http.server):
    - python -m http.server 8080 --directory web
- Package the WordPress plugin as a zip (for upload in wp-admin)
  - PowerShell:
    - New-Item -ItemType Directory -Force -Path dist | Out-Null
    - Compress-Archive -Path .\wp-plugin\theme-mode-toggle\* -DestinationPath .\dist\theme-mode-toggle.zip -Force
  - Bash:
    - mkdir -p dist && (cd wp-plugin && zip -r ../dist/theme-mode-toggle.zip theme-mode-toggle)
- Lint/format: not configured in this repo
- Tests: not configured in this repo

Essential repo structure (high-level)
- web/: Static demo page that renders the toggle and shows palette swatches
  - css/styles.css: Theme tokens via CSS variables; classes control modes (theme-dark, theme-cb) and colorblind subtypes (cb-*)
  - js/toggle.js: Attaches handlers to the segmented control and applies theme classes on <html>
- wp-plugin/theme-mode-toggle/: WordPress plugin packaging of the same UI and logic
  - theme-mode-toggle.php: Registers shortcode [mode_toggle] and enqueues assets once
  - assets/css/styles.css, assets/js/toggle.js: Mirrored from web/ with the same variables/behavior

Big-picture architecture
- UI: Segmented toggle rendered in HTML (either web/index.html or via WordPress shortcode). It’s a radiogroup (role="radiogroup", buttons with role="radio") with keyboard support (ArrowLeft/Right, Home/End).
- State and persistence:
  - localStorage keys: a11y.theme ("light" | "dark" | "colorblind"), a11y.cbType ("protanopia" | "deuteranopia" | "tritanopia" | "achromatopsia").
  - On init, loadState() restores prior choices; saveState() persists updates.
- Theme application:
  - JS applies classes to documentElement: theme-light | theme-dark | theme-cb and cb-<subtype> when colorblind.
  - CSS defines variables for each mode/subtype; all page elements derive colors from these variables.
- WordPress integration:
  - Shortcode [mode_toggle] outputs the same HTML structure as the web demo.
  - a11y_tmt_enqueue_once() ensures CSS/JS are enqueued just once per page.

Important implementation notes for future agents
- The JS and CSS exist in two places (web/ and wp-plugin/.../assets/). Keep them in sync when changing variables, classes, or behavior. Consider factoring a single source if build tooling is later added.
- Do not change localStorage keys (a11y.theme, a11y.cbType) without a migration strategy, or user preferences will be lost.
- Accessibility: Maintain radiogroup semantics and keyboard interactions when modifying the toggle markup or behavior.
- Versioning appears in: CSS header comments, web JS/CSS comments, and the WordPress plugin header. Keep versions consistent when bumping.

Key usage from README
- Web: open web/index.html (or serve the web/ directory) to try the toggle.
- WordPress: copy wp-plugin/theme-mode-toggle into wp-content/plugins/, activate, then use [mode_toggle] in content/templates. Assets enqueue automatically.
