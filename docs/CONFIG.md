# Manual configuration

This document explains how to integrate and configure the theme mode toggle across surfaces.

Web (HTML/CSS/JS)
- Mount points: Any element with `[data-component="a11y-toggle"] .toggle` will be wired up automatically on DOMContentLoaded.
- Default theme:
  - The script loads from localStorage first. To force a default on first visit, you can pre-populate before loading toggle.js:
    <script>
      try { localStorage.setItem('a11y.theme', 'dark'); } catch {}
    </script>
- Accessing state in CSS:
  - The script sets attributes on <html>: `data-theme="light|dark|colorblind"` and, when colorblind, `data-cb="protanopia|deuteranopia|tritanopia|achromatopsia"`.
  - You can target these for page-specific styles, e.g. `html[data-theme="dark"] .my-card { ... }`.
- Customizing the palette:
  - Override CSS variables in your own stylesheet after including the provided CSS. For example:
    :root { --accent: #ff4d4f; }
    .theme-dark { --accent: #ff7875; }
- Multiple toggles per page:
  - Supported. All toggles reflect the same state; the JS attaches to every matching element.
- Colorblind prompt behavior:
  - On click of "Colorblind", a prompt asks the user which color is difficult (red/green/blue/none) and normalizes to a subtype. Keyboard navigation defaults to prompting only if a subtype is not yet set.

WordPress
- Usage: Place the `[mode_toggle]` shortcode in posts/pages or echo it in templates.
- Enqueue behavior: Assets enqueue once per request via `a11y_tmt_enqueue_once()`.
- Overriding styles in your theme:
  - Add a stylesheet in your theme that overrides the CSS variables or component styles. Example (functions.php):
    wp_enqueue_style('my-theme-overrides', get_stylesheet_directory_uri() . '/a11y-overrides.css', [], null);
- Forcing a default theme for first visit:
  - Inject a small inline script in your theme header before the plugin script:
    <script>try { localStorage.setItem('a11y.theme', 'dark'); } catch {}</script>
- Placing multiple toggles: You can place the shortcode multiple times; they share the same persistent state.

Persistence and keys
- localStorage keys used by the script:
  - `a11y.theme`: "light" | "dark" | "colorblind"
  - `a11y.cbType`: "protanopia" | "deuteranopia" | "tritanopia" | "achromatopsia"
- Changing keys will reset user preferences; avoid unless you implement a migration.
