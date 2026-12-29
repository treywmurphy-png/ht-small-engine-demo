document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav");

function closeMenu() {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

const dateInput = document.getElementById("preferred-date");
function localToday() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
dateInput.min = localToday();
dateInput.addEventListener("change", () => {
  dateInput.setCustomValidity("");
  if (dateInput.value) {
    const day = new Date(dateInput.value + "T12:00:00").getDay();
    if (day === 0) dateInput.setCustomValidity("The shop is closed on Sundays. Please choose another day or call the shop.");
  }
  dateInput.reportValidity();
});

function resetView(form) {
  const card = form.closest(".form-card");
  form.hidden = false;
  card.querySelector(".success").hidden = true;
}

const inquiryForm = document.getElementById("inquiry-form");
const inquiryItem = document.getElementById("inquiry-item");
const inquiryMessage = document.getElementById("inquiry-message");
const repairForm = document.getElementById("repair-form");

document.querySelectorAll(".ask").forEach(button => {
  button.addEventListener("click", () => {
    resetView(inquiryForm);
    const item = button.dataset.item;
    inquiryItem.value = item;
    if (!inquiryMessage.value.trim() || inquiryMessage.dataset.auto === "true") {
      inquiryMessage.value = "Hi, I'd like to ask about this listing: " + item + ". Is it available, and what is the price?";
      inquiryMessage.dataset.auto = "true";
    }
    const section = document.getElementById("inquiry");
    section.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start"});
    const card = inquiryForm.closest(".form-card");
    card.classList.add("highlight");
    setTimeout(() => card.classList.remove("highlight"), 1600);
    inquiryForm.querySelector('[name="name"]').focus({preventScroll: true});
  });
});

inquiryMessage.addEventListener("input", () => {
  inquiryMessage.dataset.auto = "false";
});
inquiryItem.addEventListener("change", () => {
  if (inquiryMessage.dataset.auto === "true") {
    inquiryMessage.value = inquiryItem.value === "General availability"
      ? "Hi, I'd like to ask what equipment you currently have for sale."
      : "Hi, I'd like to ask about this listing: " + inquiryItem.value + ". Is it available, and what is the price?";
  }
});

document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    resetView(repairForm);
    const problem = document.getElementById("problem");
    if (!problem.value.trim() || problem.dataset.auto === "true") {
      problem.value = link.dataset.service + ": ";
      problem.dataset.auto = "true";
    }
  });
});
document.getElementById("problem").addEventListener("input", event => {
  event.target.dataset.auto = "false";
});

document.querySelectorAll(".demo-form").forEach(form => {
  const phone = form.querySelector('[name="phone"]');
  phone.addEventListener("input", () => phone.setCustomValidity(""));

  form.addEventListener("submit", event => {
    event.preventDefault();
    const digits = phone.value.replace(/\D/g, "");
    if (!(digits.length === 10 || (digits.length === 11 && digits.startsWith("1")))) {
      phone.setCustomValidity("Please enter a 10-digit phone number.");
      phone.reportValidity();
      return;
    }

    /*
     * DEMO ONLY: this form does not send or store any customer information.
     * To connect Web3Forms:
     *   1. Add a hidden access_key input to the form in index.html.
     *   2. Replace the success-only behavior below with an async submission:
     *
     *   const data = new FormData(form);
     *   const response = await fetch("https://api.web3forms.com/submit", {
     *     method: "POST",
     *     body: data
     *   });
     *   const result = await response.json();
     *   if (!result.success) { throw new Error(result.message); }
     *
     * Show the success message only after a successful response, and remove
     * the demo notices from the page before launching.
     */

    const card = form.closest(".form-card");
    const success = card.querySelector(".success");
    if (form.dataset.kind === "inquiry") {
      success.querySelector(".success-text").textContent =
        "Your inquiry about " + inquiryItem.value + " is ready in this preview.";
    }
    form.hidden = true;
    success.hidden = false;
    form.reset();
    card.scrollIntoView({behavior: "auto", block: "center"});
    success.focus({preventScroll: true});
  });

  form.closest(".form-card").querySelector(".again").addEventListener("click", () => {
    resetView(form);
    form.querySelector("input:not([type=hidden]), select").focus();
  });
});
