# Accessibility Theme Mode Toggle

[![Release](https://img.shields.io/github/v/release/ctaxnagomi/dark-light-colorblind-mode?sort=semver)](https://github.com/ctaxnagomi/dark-light-colorblind-mode/releases) [![Package ZIP](https://github.com/ctaxnagomi/dark-light-colorblind-mode/actions/workflows/release-package.yml/badge.svg)](https://github.com/ctaxnagomi/dark-light-colorblind-mode/actions/workflows/release-package.yml)
Version: 0.0.0.0
Developer: Rikayu Wilzam/ctaxnagom

Dark, Light, and Colorblind mode toggle with accessible, responsive design for web and WordPress.

- Modes: light, dark, colorblind (prompts for color vision deficiency)
- Colorblind subtypes: protanopia, deuteranopia, tritanopia, achromatopsia
- Persists selection in localStorage

## Web (HTML/CSS/JS)

Open `web/index.html` in a browser. The toggle renders and controls the theme globally via CSS variables on `:root`.

To serve locally:

- Node: `npx serve web -l 8080` (or `npx http-server web -p 8080`)
- Python: `python -m http.server 8080 --directory web`

## WordPress Plugin

1. Copy `wp-plugin/theme-mode-toggle` into your WordPress `wp-content/plugins/` directory.
2. Activate "Accessibility Theme Mode Toggle" in wp-admin.
3. Use the shortcode in posts/pages or templates:

Shortcode: `[mode_toggle]`

Assets are enqueued automatically.

### Package for upload

- PowerShell:
  - `New-Item -ItemType Directory -Force -Path dist | Out-Null`
  - `Compress-Archive -Path .\\wp-plugin\\theme-mode-toggle\\* -DestinationPath .\\dist\\theme-mode-toggle.zip -Force`
- Bash: `mkdir -p dist && (cd wp-plugin && zip -r ../dist/theme-mode-toggle.zip theme-mode-toggle)`

## Notes

- The Colorblind mode will prompt: "Please enter the color(s) you have difficulty seeing (e.g., red / green / blue / none)".
- The palette adjusts to improve contrast and distinguishability for the selected subtype.
- Keyboard support: Left/Right/Home/End to change selection within the toggle.
