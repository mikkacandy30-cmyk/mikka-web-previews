const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");
const estimateForm = document.querySelector("#estimate-form");
const formError = document.querySelector("#form-error");
const formSuccess = document.querySelector("#form-success");
const resetFormButton = document.querySelector("#reset-form");

function closeMenu() {
  siteNav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open menu");
}

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

function showError(message) {
  formError.hidden = false;
  formError.textContent = message;
}

estimateForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formError.hidden = true;

  const data = new FormData(estimateForm);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const email = String(data.get("email") || "").trim();
  const service = String(data.get("service") || "").trim();
  const details = String(data.get("details") || "").trim();

  if (!name || !phone || !email || !service || !details) {
    showError("Please complete name, phone, email, service, and project details.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError("Please enter a valid email address.");
    return;
  }

  estimateForm.hidden = true;
  formSuccess.hidden = false;
  formSuccess.focus();
});

resetFormButton.addEventListener("click", () => {
  estimateForm.reset();
  estimateForm.hidden = false;
  formSuccess.hidden = true;
  formError.hidden = true;
  estimateForm.querySelector("input[name='name']").focus();
});
