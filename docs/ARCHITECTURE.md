# Project architecture

High-level overview of how the theme mode toggle works across web and WordPress.

- UI layer
  - HTML segmented control with role="radiogroup" and three buttons (Light, Dark, Colorblind)
  - The same markup exists in web/index.html and is emitted by the WordPress shortcode
- Behavior layer (toggle.js)
  - Initializes on DOMContentLoaded, attaches to all `[data-component="a11y-toggle"] .toggle`
  - Reads/writes localStorage for theme and colorblind subtype
  - Applies classes and data-* attributes on <html>
- Styling layer (styles.css)
  - CSS variables define tokens; classes switch variables for modes/subtypes

Mermaid diagram
```mermaid
flowchart TD
  A[User interacts with toggle\n(click or keyboard)] --> B{toggle.js}
  B -->|loadState()| LS[(localStorage)]
  B -->|applyTheme()| H[documentElement\n<html>]
  H -->|classList\n+ data-theme/data-cb| CSS[CSS variables]
  CSS --> UI[Site UI colors]
  B -->|saveState()| LS

  subgraph Web (static)
    A
    B
    H
    CSS
  end

  subgraph WordPress
    WP[Shortcode [mode_toggle]\n emits same HTML]
    ENQ[enqueue_once()\n enqueues assets]
  end

  WP --> A
  ENQ --> B
```
