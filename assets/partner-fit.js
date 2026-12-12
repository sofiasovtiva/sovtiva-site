/* Preserve explicit locale across commercial entry paths, without changing site-wide language settings. */
(() => {
  "use strict";
  const root = document.documentElement;
  const metadata = {
    "/": {
      en: ["Business Development & Specialist Referrals | Sovtiva","Sovtiva identifies and qualifies enterprise opportunities and coordinates consent-based introductions to independent specialist providers. Explore business development and referral partnerships.","Independent business development, enterprise opportunity qualification and specialist referrals."],
      es: ["Desarrollo comercial y referencias a especialistas | Sovtiva","Sovtiva identifica y califica oportunidades empresariales y coordina presentaciones autorizadas a proveedores especializados independientes. Conoce nuestras colaboraciones comerciales.","Desarrollo comercial independiente, calificación de oportunidades empresariales y referencias a especialistas."]
    },
    "/partners/": {
      en: ["Work with Sovtiva | Referral Partnerships","Explore a commercial referral partnership with Sovtiva. We research and qualify enterprise opportunities and coordinate consent-based introductions to independent providers.","Independent enterprise opportunity sourcing, referral eligibility and consent-based introductions."],
      es: ["Colabora con Sovtiva | Alianzas comerciales","Explora una colaboración comercial con Sovtiva. Investigamos y calificamos oportunidades empresariales y coordinamos presentaciones autorizadas a proveedores independientes.","Búsqueda independiente de oportunidades empresariales, elegibilidad de referencias y presentaciones autorizadas."]
    }
  };
  function apply() {
    const lang = root.lang.startsWith("es") ? "es" : "en";
    document.querySelectorAll(".sv-commercial a[href^='/'], .primary-nav a[href^='/partners/#partner-inquiry'], .primary-nav a[data-sv-route]").forEach(a => {
      const url = new URL(a.getAttribute("href"), location.origin);
      url.searchParams.set("lang", lang);
      a.setAttribute("href", url.pathname + url.search + url.hash);
    });
    const mail = document.querySelector("#partner-inquiry a[href^='mailto:']");
    if (mail) mail.href = "mailto:sofia.delgado@sovtiva.com?subject=" + encodeURIComponent(lang === "es" ? "Colaboración comercial" : "Referral partnership");
    const copy = metadata[location.pathname]?.[lang];
    if (copy) {
      document.title = copy[0];
      document.querySelector('meta[name="description"]')?.setAttribute("content",copy[1]);
      document.querySelector('meta[property="og:title"]')?.setAttribute("content",copy[0]);
      document.querySelector('meta[property="og:description"]')?.setAttribute("content",copy[2]);
    }
  }
  document.addEventListener("sovtiva:language", apply);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply, {once:true});
  else apply();
})();
