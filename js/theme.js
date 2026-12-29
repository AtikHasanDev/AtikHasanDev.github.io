(() => {
  const key = 'atik-portfolio-theme';
  const root = document.documentElement;
  let button;

  function apply(theme) {
    const dark = theme === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    if (button) {
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', button.title);
    }
  }

  // Run before first paint, including when storage is unavailable.
  try { apply(localStorage.getItem(key)); } catch { apply('light'); }
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });

  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.site-header, .toolbar');
    if (!header) return;
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    button.innerHTML = [
      '<span class="theme-track" aria-hidden="true"><span class="theme-thumb">',
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
      '<g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/></g>',
      '<path class="moon" d="M20.9 13A9 9 0 0 1 11 3.1 7.5 7.5 0 0 0 20.9 13Z"/>',
      '</svg></span></span>'
    ].join('');
    apply(root.dataset.theme);
    button.addEventListener('click', () => {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, root.dataset.theme); } catch { /* Session only */ }
    });
    header.append(button);
  });
})();
