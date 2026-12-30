/* Light and dark version. Without a choice the site follows the computer's setting. */
(function () {
  var dark = document.getElementById("css-dark"), light = document.getElementById("css-light");
  var system = window.matchMedia("(prefers-color-scheme: dark)");
  function saved() { try { return localStorage.getItem("colors"); } catch (e) { return null; } }
  function now() { return saved() || (system.matches ? "dark" : "light"); }
  function show() {
    var d = now() === "dark";
    dark.media = d ? "screen" : "not all";
    light.media = d ? "print" : "all";
    document.documentElement.style.colorScheme = d ? "dark" : "light";
    var b = document.getElementById("color-toggle");
    if (b) { b.hidden = false; b.lastChild.textContent = d ? "Switch to light colors" : "Switch to dark colors"; b.title = b.lastChild.textContent; }
  }
  show();
  document.addEventListener("DOMContentLoaded", function () {
    show();
    document.getElementById("color-toggle").addEventListener("click", function () {
      try { localStorage.setItem("colors", now() === "dark" ? "light" : "dark"); } catch (e) {}
      show();
    });
  });
  if (system.addEventListener) system.addEventListener("change", show);
})();
