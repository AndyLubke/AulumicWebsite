/* The Dark / Light button. Without a choice the page follows the theme the browser
   asks for (its own setting, or that of Windows). A choice that differs from it is
   kept in the browser of this device only; nothing is sent anywhere. */
(function () {
  var KEY = 'aulumic-theme';
  var root = document.documentElement;

  try {
    var saved = localStorage.getItem(KEY);
    if (saved === 'dark' || saved === 'light') root.dataset.theme = saved;
  } catch (e) { /* storage switched off: the page follows the system */ }

  var lightQuery = window.matchMedia('(prefers-color-scheme: light)');

  function system() { return lightQuery.matches ? 'light' : 'dark'; }
  function current() { return root.dataset.theme || system(); }

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('themeBtn');
    if (!button) return;

    function label() {
      var other = current() === 'dark' ? 'Light' : 'Dark';
      button.textContent = other;
      button.setAttribute('aria-label', 'Switch to the ' + other.toLowerCase() + ' theme');
    }

    button.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      if (next === system()) {
        // Back to what the browser asks for: forget the choice and follow it again.
        delete root.dataset.theme;
        try { localStorage.removeItem(KEY); } catch (e) { }
      } else {
        root.dataset.theme = next;
        try { localStorage.setItem(KEY, next); } catch (e) { }
      }
      label();
    });

    // The browser or Windows switches its theme while the page is open.
    if (lightQuery.addEventListener) lightQuery.addEventListener('change', label);

    label();
    button.hidden = false;
  });
})();
