/* GeoAttend Pro - demo role buttons on the sign-in page (loaded in demo mode only). Developer: Syed Abue Tayeb Al-Zeyed
 * A role button fills in the username and a row of dots. The dots are not the password: the server signs the chosen role in by itself. */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    function $(id) { return document.getElementById(id); }
    var user = $("u"), pass = $("p"), picked = $("demoRoleInput"), box = $("demoPick"), mask = box.dataset.mask;
    var buttons = [].slice.call(box.querySelectorAll("button"));
    function mark(role) {
      picked.value = role;
      pass.toggleAttribute("data-masked", !!role);   // js/app.js keeps a masked box hidden when the eye is pressed
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.value === role)); });
    }
    buttons.forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault();
        user.value = "demo." + b.value; pass.value = mask; pass.type = "password";
        mark(b.value);
        $("signIn").focus();
      });
    });
    // typing in either box turns it back into a normal sign-in
    user.addEventListener("input", function () {
      if (!picked.value || user.value === "demo." + picked.value) return;
      if (pass.value === mask) pass.value = "";
      mark("");
    });
    pass.addEventListener("input", function () {
      if (!picked.value || pass.value === mask) return;
      pass.value = pass.value.split(mask.charAt(0)).join("");
      mark("");
    });
    pass.addEventListener("focus", function () { if (picked.value) pass.select(); });
  });
})();
