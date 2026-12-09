// Mockup-only preference: Hubzilla integration may replace this behavior.
(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem('scottstolz-mockup-theme');
  root.setAttribute('data-bs-theme', saved === 'dark' ? 'dark' : 'light');
  document.getElementById('theme-toggle')?.addEventListener('click', function () {
    const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-bs-theme', next);
    localStorage.setItem('scottstolz-mockup-theme', next);
  });
})();
