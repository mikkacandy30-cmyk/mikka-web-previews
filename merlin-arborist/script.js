(function () {
  const toggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const form = document.getElementById("consult-form");
  const success = document.getElementById("form-success");
  const successCopy = document.getElementById("success-copy");
  const errorBox = document.getElementById("form-error");
  const resetButton = document.getElementById("reset-form");

  function closeMenu() {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    mobileNav.hidden = true;
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      mobileNav.hidden = open;
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (form && success && successCopy && errorBox) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      errorBox.hidden = true;
      errorBox.textContent = "";

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const role = String(data.get("role") || "").trim();
      const service = String(data.get("service") || "").trim();
      const message = String(data.get("message") || "").trim();

      if (!name || !email || !phone || !role || !service || !message) {
        errorBox.textContent = "Please complete every field before sending your request.";
        errorBox.hidden = false;
        return;
      }

      if (!isEmail(email)) {
        errorBox.textContent = "Please enter a valid email address.";
        errorBox.hidden = false;
        return;
      }

      successCopy.textContent =
        name +
        ", your request for " +
        service.toLowerCase() +
        " is confirmed on this page.";
      form.hidden = true;
      success.hidden = false;
      success.focus({ preventScroll: true });
      success.scrollIntoView({ block: "start", behavior: "smooth" });
    });
  }

  if (resetButton && form && success && errorBox) {
    resetButton.addEventListener("click", function () {
      form.reset();
      form.hidden = false;
      success.hidden = true;
      errorBox.hidden = true;
      form.querySelector("#name").focus();
    });
  }
})();
