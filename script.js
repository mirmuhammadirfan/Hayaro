/* =========================================================
   LANDING PAGE MAIN SCRIPT
   এই file-এর কাজ:
   1. বাংলা / English toggle
   2. language save করা
   3. future automation-ready structure রাখা
   ========================================================= */

/* -----------------------------
   1. সব প্রয়োজনীয় element select করা
   ----------------------------- */
const btnBn = document.getElementById("btn-bn");
const btnEn = document.getElementById("btn-en");

/*
  যেসব element-এর মধ্যে data-bn / data-en আছে,
  সেগুলো language change হলে text বদলাবে।
*/
const translatableElements = document.querySelectorAll("[data-bn][data-en]");

/* -----------------------------
   2. Language apply function
   lang = "bn" or "en"
   ----------------------------- */
function applyLanguage(lang) {
  // html tag এর language update
  document.documentElement.lang = lang;

  // সব text update
  translatableElements.forEach((element) => {
    if (lang === "bn") {
      element.textContent = element.getAttribute("data-bn");
    } else {
      element.textContent = element.getAttribute("data-en");
    }
  });

  // button active state
  if (lang === "bn") {
    btnBn.classList.add("active");
    btnEn.classList.remove("active");
  } else {
    btnEn.classList.add("active");
    btnBn.classList.remove("active");
  }

  // localStorage এ language save
  localStorage.setItem("preferredLanguage", lang);
}

/* -----------------------------
   3. Button click event
   ----------------------------- */
btnBn.addEventListener("click", () => {
  applyLanguage("bn");
});

btnEn.addEventListener("click", () => {
  applyLanguage("en");
});

/* -----------------------------
   4. Page load হলে saved language apply
   ----------------------------- */
window.addEventListener("DOMContentLoaded", () => {
  const savedLanguage = localStorage.getItem("preferredLanguage") || "bn";
  applyLanguage(savedLanguage);

  console.log("Landing page loaded successfully");
});

/* =========================================================
   FUTURE ELITE UPGRADE IDEAS
   নিচে future এ add করতে পারো:

   A) WhatsApp click tracking
   B) Product click analytics
   C) Facebook Pixel event
   D) Google Analytics event
   E) Lead form submission
   F) Google Sheet automation
   ========================================================= */

/*
Example future tracking:

const orderButtons = document.querySelectorAll(".card-btn, .primary-btn, .top-order-btn");

orderButtons.forEach((button) => {
  button.addEventListener("click", () => {
    console.log("Order button clicked");
  });
});
*/