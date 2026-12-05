const siteTranslations = {
  ar: {
    org_name: "منظمة شروق للتميز",
    location_badge: "نهر النيل - السودان",
    org_tagline: "إغاثة إنسانية • صحة وتغذية • تنمية مجتمعية مستدامة",
    nav_about: "عن المنظمة",
    nav_programs: "البرامج والمشاريع",
    nav_coverage: "التغطية والأثر",
    nav_partners: "الشركاء",
    nav_home: "الرئيسية",
    hero_title: "منظمة شروق للتميز"
  },
  en: {
    org_name: "Shorouq Organization for Excellence",
    location_badge: "River Nile - Sudan",
    org_tagline: "Humanitarian Relief • Health & Nutrition • Sustainable Community Development",
    nav_about: "About Us",
    nav_programs: "Programs & Projects",
    nav_coverage: "Coverage & Impact",
    nav_partners: "Partners",
    nav_home: "Home",
    hero_title: "Shorouq Organization for Excellence"
  },
  fr: {
    org_name: "Organisation Shorouq pour l'Excellence",
    location_badge: "État du Nil - Soudan",
    org_tagline: "Aide humanitaire • Santé et nutrition • Développement communautaire durable",
    nav_about: "À propos",
    nav_programs: "Programmes et projets",
    nav_coverage: "Couverture et impact",
    nav_partners: "Partenaires",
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
