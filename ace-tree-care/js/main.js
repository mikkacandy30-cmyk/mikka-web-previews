(function () {
  const toggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const form = document.getElementById("bid-form");
  const confirmPanel = document.getElementById("bid-confirm");
  const confirmName = document.getElementById("confirm-name");
  const confirmSummary = document.getElementById("confirm-summary");
  const formError = document.getElementById("form-error");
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

  function showError(message) {
    formError.hidden = false;
    formError.textContent = message;
  }

  function clearError() {
    formError.hidden = true;
    formError.textContent = "";
  }

  if (form && confirmPanel) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearError();

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const email = String(data.get("email") || "").trim();
      const location = String(data.get("location") || "").trim();
      const service = String(data.get("service") || "").trim();
      const message = String(data.get("message") || "").trim();

      if (!name || !phone || !email || !location || !service || !message) {
        showError("Please complete every field so we can prepare a bid.");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError("Please enter a valid email address.");
        return;
      }

      confirmName.textContent = name.split(" ")[0];
      confirmSummary.textContent =
        service + " request for " + location + ". We have your notes and will use " + phone + " or " + email + " for follow-up.";
      form.hidden = true;
      confirmPanel.hidden = false;
      confirmPanel.focus();
    });
  }

  if (resetButton && form && confirmPanel) {
    resetButton.addEventListener("click", function () {
      form.reset();
      clearError();
      confirmPanel.hidden = true;
      form.hidden = false;
      document.getElementById("name").focus();
    });
  }
})();
