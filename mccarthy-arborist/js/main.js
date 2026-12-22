(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");
  const form = document.querySelector("#consult-form");
  const success = document.querySelector("#form-success");
  const errorEl = document.querySelector("#form-error");
  const successCopy = document.querySelector("#success-copy");
  const mailtoLink = document.querySelector("#mailto-link");
  const resetButton = document.querySelector("#reset-form");

  function closeNav() {
    if (!toggle || !nav) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      nav.classList.toggle("is-open", !open);
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
  }

  function showError(message) {
    errorEl.hidden = false;
    errorEl.textContent = message;
  }

  function clearError() {
    errorEl.hidden = true;
    errorEl.textContent = "";
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (form && success) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearError();

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const location = String(data.get("location") || "").trim();
      const clientType = String(data.get("clientType") || "").trim();
      const service = String(data.get("service") || "").trim();
      const message = String(data.get("message") || "").trim();

      if (!name || !email || !location || !message) {
        showError("Please complete your name, email, town and state, and a short description of the work.");
        return;
      }

      if (!isValidEmail(email)) {
        showError("Please enter a valid email address.");
        return;
      }

      const body = [
        "Consultation request for Charles W. McCarthy, Consulting Arborist",
        "",
        "Name: " + name,
        "Email: " + email,
        "Phone: " + (phone || "Not provided"),
        "Location: " + location,
        "Client type: " + clientType,
        "Service: " + service,
        "",
        message,
      ].join("\n");

      successCopy.textContent =
        "Thank you, " +
        name +
        ". This preview keeps the request on this page only. Please email or call so Charles can receive it.";
      mailtoLink.href =
        "mailto:cwarborist@charter.net?subject=" +
        encodeURIComponent("Consultation request from " + name) +
        "&body=" +
        encodeURIComponent(body);

      form.hidden = true;
      success.hidden = false;
      success.focus();
    });
  }

  if (resetButton && form && success) {
    resetButton.addEventListener("click", function () {
      form.reset();
      form.hidden = false;
      success.hidden = true;
      clearError();
      form.querySelector("#name").focus();
    });
  }
})();
