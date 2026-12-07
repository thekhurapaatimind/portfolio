// Theme toggle: remembers the choice per browser; falls back to the system setting.
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.theme');
  if (btn) {
    btn.addEventListener('click', function () {
      var dark = root.dataset.theme
        ? root.dataset.theme === 'dark'
        : window.matchMedia('(prefers-color-scheme: dark)').matches;
      var next = dark ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Respect reduced motion for the one-time SVG animation.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.flow animateMotion').forEach(function (a) { a.remove(); });
  }
})();
