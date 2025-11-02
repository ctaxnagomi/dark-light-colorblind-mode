/* Version: 0.0.0.0 */
(function () {
  const STORAGE = {
    theme: 'a11y.theme',
    cbType: 'a11y.cbType'
  };

  const THEMES = ['light', 'dark', 'colorblind'];
  const CB_TYPES = ['protanopia', 'deuteranopia', 'tritanopia', 'achromatopsia'];

  function normalizeCbInput(input) {
    if (!input) return null;
    const val = String(input).trim().toLowerCase();
    if (['red', 'protanopia', 'prot', 'r'].includes(val)) return 'protanopia';
    if (['green', 'deuteranopia', 'deut', 'g'].includes(val)) return 'deuteranopia';
    if (['blue', 'tritanopia', 'trit', 'b'].includes(val)) return 'tritanopia';
    if (['none', 'grayscale', 'achromatopsia', 'achromat', 'mono', 'all'].includes(val)) return 'achromatopsia';
    return null;
  }

  function promptCbType(prev) {
    const help = 'Please enter the color(s) you have difficulty seeing (e.g., red / green / blue / none):';
    const input = window.prompt(help, prev ? prev : '');
    const normalized = normalizeCbInput(input);
    if (!normalized) {
      if (input === null) return prev || 'protanopia';
      alert('Unrecognized input. Defaulting to protanopia (red deficiency).');
      return 'protanopia';
    }
    return normalized;
  }

  function saveState(theme, cbType) {
    try {
      localStorage.setItem(STORAGE.theme, theme);
      if (cbType) localStorage.setItem(STORAGE.cbType, cbType);
    } catch {}
  }
  function loadState() {
    try {
      return {
        theme: localStorage.getItem(STORAGE.theme),
        cbType: localStorage.getItem(STORAGE.cbType)
      };
    } catch { return { theme: null, cbType: null }; }
  }

  function applyTheme(theme, cbType) {
    const root = document.documentElement;
    root.classList.remove('theme-light', 'theme-dark', 'theme-cb', 'cb-protanopia', 'cb-deuteranopia', 'cb-tritanopia', 'cb-achromatopsia');
    if (theme === 'light') {
      root.classList.add('theme-light');
      root.setAttribute('data-theme', 'light');
    } else if (theme === 'dark') {
      root.classList.add('theme-dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.add('theme-cb');
      root.setAttribute('data-theme', 'colorblind');
      const cls = cbType && CB_TYPES.includes(cbType) ? cbType : 'protanopia';
      root.classList.add('cb-' + cls);
      root.setAttribute('data-cb', cls);
    }
  }

  function updateToggleUI(container, theme) {
    const options = Array.from(container.querySelectorAll('.option'));
    const idx = Math.max(0, THEMES.indexOf(theme));
    options.forEach((btn, i) => {
      const checked = i === idx;
      btn.setAttribute('aria-checked', String(checked));
    });
    const slider = container.querySelector('.slider');
    if (slider) {
      const pct = idx / 3 * 100; // 0, 33.33, 66.66
      slider.style.transform = `translateX(${pct}%)`;
    }
  }

  function attach(container) {
    const state = loadState();
    let theme = state.theme || 'light';
    let cbType = state.cbType || null;

    applyTheme(theme, cbType);
    updateToggleUI(container, theme);

    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.option');
      if (!btn) return;
      const mode = btn.getAttribute('data-mode');
      if (!mode) return;

      if (mode === 'colorblind') {
        cbType = promptCbType(cbType);
      }
      theme = mode === 'colorblind' ? 'colorblind' : mode;
      applyTheme(theme, cbType);
      updateToggleUI(container, theme);
      saveState(theme, cbType);
    });

    // Keyboard support for radio group behavior
    container.addEventListener('keydown', (e) => {
      const key = e.key;
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key)) return;
      e.preventDefault();
      const options = Array.from(container.querySelectorAll('.option'));
      let idx = THEMES.indexOf(theme);
      if (key === 'ArrowRight') idx = (idx + 1) % THEMES.length;
      if (key === 'ArrowLeft') idx = (idx - 1 + THEMES.length) % THEMES.length;
      if (key === 'Home') idx = 0;
      if (key === 'End') idx = THEMES.length - 1;
      const mode = THEMES[idx];
      if (mode === 'colorblind') cbType = cbType || promptCbType(cbType);
      theme = mode;
      applyTheme(theme, cbType);
      updateToggleUI(container, theme);
      saveState(theme, cbType);
      options[idx].focus();
    });
  }

  function init() {
    const containers = document.querySelectorAll('[data-component="a11y-toggle"] .toggle');
    containers.forEach(attach);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();
