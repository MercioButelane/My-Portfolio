// Language management system
let currentLanguage = localStorage.getItem("language") || "en";
let translations = {};

// Load translations
async function loadTranslations() {
  try {
    const response = await fetch("JS/translations.json");
    translations = await response.json();
    initLanguage();
  } catch (error) {
    console.error("Error loading translations:", error);
  }
}

// Initialize language on page load
function initLanguage() {
  applyLanguage(currentLanguage);
  updateLanguageSwitcher();
}

// Apply language to page
function applyLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem("language", lang);
  document.documentElement.lang = lang;

  // Update language flag and code in switcher
  const flag = document.getElementById("currentLanguageFlag");
  const code = document.getElementById("currentLanguageCode");
  if (flag && code) {
    flag.textContent = lang === "en" ? "🇬🇧" : "🇵🇹";
    code.textContent = lang === "en" ? "EN" : "PT";
  }

  // Update all elements with data-i18n attribute
  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      // Check if it's a placeholder
      if (element.hasAttribute("placeholder")) {
        element.setAttribute("placeholder", translations[lang][key]);
      } else if (element.hasAttribute("alt")) {
        element.setAttribute("alt", translations[lang][key]);
      } else {
        element.textContent = translations[lang][key];
      }
    }
  });

  // Update language switcher button
  updateLanguageSwitcher();
}

// Update language switcher active state
function updateLanguageSwitcher() {
  const languageBtns = document.querySelectorAll(".languageBtn");
  languageBtns.forEach((btn) => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-lang") === currentLanguage) {
      btn.classList.add("active");
    }
  });
}

// Toggle language switcher dropdown
function toggleLanguageDropdown() {
  const dropdown = document.getElementById("languageDropdown");
  if (dropdown) {
    dropdown.classList.toggle("show");
  }
}

// Close language dropdown when clicking outside
document.addEventListener("click", function (event) {
  const toggleButton = event.target.closest("#languageToggleButton");
  if (toggleButton) {
    toggleLanguageDropdown();
    return;
  }

  const languageBtn = event.target.closest(".languageBtn[data-lang]");
  if (languageBtn) {
    switchLanguage(languageBtn.getAttribute("data-lang"));
    return;
  }

  const languageSwitcher = document.getElementById("languageSwitcher");
  const dropdown = document.getElementById("languageDropdown");

  if (
    languageSwitcher &&
    !languageSwitcher.contains(event.target) &&
    dropdown &&
    dropdown.classList.contains("show")
  ) {
    dropdown.classList.remove("show");
  }
});

// Switch language
function switchLanguage(lang) {
  applyLanguage(lang);
  const dropdown = document.getElementById("languageDropdown");
  if (dropdown) {
    dropdown.classList.remove("show");
  }
}

// Load translations when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", loadTranslations);
} else {
  loadTranslations();
}
