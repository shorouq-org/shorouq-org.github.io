const siteTranslations = {
  ar: {
    nav_home: "الرئيسية",
    hero_title: "منظمة شروق للتميز"
  },
  en: {
    nav_home: "Home",
    hero_title: "Shorouq Organization for Excellence"
  },
  fr: {
    nav_home: "Accueil",
    hero_title: "Organisation Shorouq pour l'Excellence"
  }
};

function setLanguage(lang) {
  const selected = siteTranslations[lang] ? lang : "ar";
  const dict = siteTranslations[selected];

  document.documentElement.lang = selected;
  document.documentElement.dir = selected === "ar" ? "rtl" : "ltr";
  localStorage.setItem("preferred_lang", selected);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key] !== undefined) el.setAttribute("alt", dict[key]);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setLanguage(localStorage.getItem("preferred_lang") || "ar");
});
