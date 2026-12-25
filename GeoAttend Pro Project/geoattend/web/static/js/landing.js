/* GeoAttend Pro - landing page: screenshot tabs and the "Remember me" switch. Developer: Syed Abue Tayeb Al-Zeyed */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    function all(q) { return [].slice.call(document.querySelectorAll(q)); }
    var tabs = all(".tabs button"), caps = all("#cap .capt"), shot = document.getElementById("shot"), pane = document.getElementById("pane");
    function show(i) {
      tabs.forEach(function (b, k) { b.setAttribute("aria-selected", String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      caps.forEach(function (c, k) { c.hidden = k !== i; });
      shot.src = caps[i].dataset.src; shot.alt = caps[i].dataset.alt;
      pane.setAttribute("aria-labelledby", tabs[i].id);
    }
    tabs.forEach(function (b, i) {
      b.tabIndex = i ? -1 : 0;
      b.addEventListener("click", function () { show(i); });
      b.addEventListener("keydown", function (e) {
        var n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (n) { n = (i + n + tabs.length) % tabs.length; show(n); tabs[n].focus(); }
      });
    });
    // the switch travels to the sign-in page as remember=1
    var box = document.getElementById("remember");
    function sync() {
      all("a[data-demo]").forEach(function (a) { a.setAttribute("href", "/login?demo=" + a.dataset.demo + (box.checked ? "&remember=1" : "")); });
    }
    if (box) { box.addEventListener("change", sync); window.addEventListener("pageshow", sync); sync(); }
  });
})();
