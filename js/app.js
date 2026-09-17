// ============================================================
// Community Compass / Boussole communautaire / Brújula comunitaria
// App logic — vanilla JS, no build step. Data comes from data/orgs.js
// (CC_ORGS, CC_CATEGORIES, CC_MUNICIPALITIES globals).
// Languages: fr (default), en, es. Org-level fields fall back
// es → fr → en when a translation is missing.
// ============================================================

(function () {
  "use strict";

  // ---------- i18n ----------
  const I18N = {
    fr: {
      appName: "Boussole communautaire",
      tagline: "Trouver de l'aide dans le Haut-Saint-Laurent",
      navFind: "Trouver de l'aide",
      navDir: "Répertoire",
      navAbout: "À propos",
      crisisLabel: "Besoin d'aide immédiate?",
      // Short by design: the strip is sticky, so every extra word is a row of
      // screen taken from the directory. The full wording is one tap away on
      // the static crisis page.
      crisisEmergency: "Urgence",
      crisisSuicide: "Crise · suicide",
      crisisInfoSocial: "Info-Social",
      crisisAll: "Toutes les lignes",
      crisisPath: "/fr/urgence/",
      aboutPath: "/fr/a-propos/",
      aboutLimits: "À propos et limites",
      actCall: "Appeler",
      actSite: "Site web",
      demoBanner: "Version de démonstration — les coordonnées proviennent de sources publiques et restent à confirmer auprès des organismes.",
      stepOf: (n) => `Étape ${n} de 3`,
      w1Title: "De quel type d'aide avez-vous besoin?",
      w1Sub: "Choisissez la catégorie qui ressemble le plus à votre situation.",
      notSure: "Je ne suis pas certain·e — voir tout le répertoire",
      w2Title: "Pour qui cherchez-vous de l'aide?",
      w2Sub: "Cela nous aide à suggérer les bons services. Vous pouvez passer cette question.",
      whoYouth: "Un jeune (moins de 18 ans)",
      whoAdult: "Un adulte",
      whoSenior: "Un aîné (65 ans et plus)",
      whoFamily: "Une famille",
      whoSkip: "Je préfère ne pas répondre",
      w3Title: "Dans quelle municipalité êtes-vous?",
      w3Sub: "La plupart des organismes desservent toute la MRC, mais certains sont plus près de chez vous.",
      anywhere: "Partout dans la MRC",
      chooseMuni: "Choisir une municipalité…",
      back: "← Retour",
      restart: "↺ Recommencer",
      resultsTitle: "Ressources suggérées",
      resultsCount: (n) => n === 1 ? "1 organisme trouvé" : `${n} organismes trouvés`,
      resultsNone: "Aucun organisme trouvé pour ces critères.",
      resultsNoneTip: "Essayez d'élargir votre recherche, consultez le répertoire complet, ou composez le 211 (service gratuit et confidentiel, 7 jours sur 7) pour parler à quelqu'un qui connaît les ressources de la région.",
      browseAll: "Voir tout le répertoire",
      searchPlaceholder: "Rechercher un organisme ou un service…",
      allCats: "Toutes les catégories",
      allMunis: "Toute la région",
      dirTitle: "Répertoire des organismes",
      dirCount: (n) => n === 1 ? "1 organisme" : `${n} organismes`,
      cardDetails: "Coordonnées et détails",
      cardServices: "Services offerts",
      cardAddress: "Adresse",
      cardPhone: "Téléphone",
      cardEmail: "Courriel",
      cardWebsite: "Site web",
      cardHours: "Horaire",
      cardCost: "Coût",
      cardLangs: "Langues",
      cardServes: "Territoire desservi",
      servesAll: "Toute la MRC du Haut-Saint-Laurent",
      basedIn: "Basé à",
      crisisBadge: "24/7",
      unverifiedBadge: "Coordonnées à valider",
      langNames: { fr: "Français", en: "English", es: "Español" },
      aboutTitle: "À propos de la Boussole communautaire",
      aboutBody: [
        "La Boussole communautaire aide les gens du Haut-Saint-Laurent à trouver rapidement l'organisme communautaire ou le service qui répond à leur besoin : aide alimentaire, santé mentale, soutien aux familles, dépendances, logement et plus.",
        "Répondez à trois questions simples et l'application vous suggère les ressources les plus pertinentes — ou parcourez le répertoire complet à votre rythme. Tout est gratuit et confidentiel, en français, en anglais et en espagnol.",
        "Cette version est une démonstration : les coordonnées proviennent de sources publiques (sites des organismes, CDC du Haut-Saint-Laurent, 211) et doivent être confirmées avant le lancement public. Vous représentez un organisme? Écrivez-nous pour ajouter ou corriger vos informations.",
        "En tout temps, le 211 (téléphone ou texto) est la porte d'entrée officielle vers les services communautaires du Québec."
      ],
      aboutCredit: "Un projet citoyen propulsé par strAI.ca",
      footerDisclaimer: "Les informations sont fournies à titre indicatif. En cas d'urgence, composez le 911.",
      skipToContent: "Aller au contenu"
    },
    en: {
      appName: "Community Compass",
      tagline: "Finding help in the Haut-Saint-Laurent",
      navFind: "Find help",
      navDir: "Directory",
      navAbout: "About",
      crisisLabel: "Need help right now?",
      crisisEmergency: "Emergency",
      crisisSuicide: "Suicide crisis",
      crisisInfoSocial: "Info-Social",
      crisisAll: "All crisis lines",
      crisisPath: "/en/emergency/",
      aboutPath: "/en/about/",
      aboutLimits: "About & limits",
      actCall: "Call",
      actSite: "Website",
      demoBanner: "Demo version — contact details come from public sources and still need to be confirmed with each organization.",
      stepOf: (n) => `Step ${n} of 3`,
      w1Title: "What kind of help do you need?",
      w1Sub: "Pick the category that feels closest to your situation.",
      notSure: "I'm not sure — browse everything",
      w2Title: "Who needs the support?",
      w2Sub: "This helps us suggest the right services. You can skip this question.",
      whoYouth: "A young person (under 18)",
      whoAdult: "An adult",
      whoSenior: "A senior (65+)",
      whoFamily: "A family",
      whoSkip: "Prefer not to say",
      w3Title: "Which municipality are you in?",
      w3Sub: "Most organizations serve the whole MRC, but some are closer to home.",
      anywhere: "Anywhere in the MRC",
      chooseMuni: "Choose a municipality…",
      back: "← Back",
      restart: "↺ Start over",
      resultsTitle: "Suggested resources",
      resultsCount: (n) => n === 1 ? "1 organization found" : `${n} organizations found`,
      resultsNone: "No organizations matched those answers.",
      resultsNoneTip: "Try broadening your search, browse the full directory, or dial 211 (free and confidential, 7 days a week) to talk to someone who knows the region's resources.",
      browseAll: "Browse the full directory",
      searchPlaceholder: "Search for an organization or service…",
      allCats: "All categories",
      allMunis: "Whole region",
      dirTitle: "Organization directory",
      dirCount: (n) => n === 1 ? "1 organization" : `${n} organizations`,
      cardDetails: "Contact info & details",
      cardServices: "Services offered",
      cardAddress: "Address",
      cardPhone: "Phone",
      cardEmail: "Email",
      cardWebsite: "Website",
      cardHours: "Hours",
      cardCost: "Cost",
      cardLangs: "Languages",
      cardServes: "Area served",
      servesAll: "Entire Haut-Saint-Laurent MRC",
      basedIn: "Based in",
      crisisBadge: "24/7",
      unverifiedBadge: "Contact info to verify",
      langNames: { fr: "Français", en: "English", es: "Español" },
      aboutTitle: "About Community Compass",
      aboutBody: [
        "Community Compass helps people in the Haut-Saint-Laurent quickly find the community organization or service that meets their need: food assistance, mental health, family support, addiction, housing and more.",
        "Answer three simple questions and the app suggests the most relevant resources — or browse the full directory at your own pace. Everything is free and confidential, in English, French and Spanish.",
        "This version is a demonstration: contact details come from public sources (org websites, the CDC du Haut-Saint-Laurent, 211) and must be confirmed before a public launch. Do you run an organization? Write to us to add or correct your information.",
        "At any time, 211 (phone or text) is the official gateway to community services across Quebec."
      ],
      aboutCredit: "A civic project powered by strAI.ca",
      footerDisclaimer: "Information is provided as a guide only. In an emergency, call 911.",
      skipToContent: "Skip to content"
    },
    es: {
      appName: "Brújula comunitaria",
      tagline: "Encontrar ayuda en el Haut-Saint-Laurent",
      navFind: "Buscar ayuda",
      navDir: "Directorio",
      navAbout: "Acerca de",
      crisisLabel: "¿Necesita ayuda ahora mismo?",
      crisisEmergency: "Emergencia",
      crisisSuicide: "Crisis · suicidio",
      crisisInfoSocial: "Info-Social",
      crisisAll: "Todas las líneas de urgencia",
      // No /es/urgencia/ page exists yet — the Spanish crisis page is the
      // first thing to hand-translate. Until it does, point at the French
      // page: it is number-forward and legible without reading French.
      crisisPath: "/fr/urgence/",
      aboutPath: "/fr/a-propos/",
      aboutLimits: "Acerca de y límites",
      actCall: "Llamar",
      actSite: "Sitio web",
      demoBanner: "Versión de demostración — los datos de contacto provienen de fuentes públicas y todavía deben confirmarse con cada organismo.",
      stepOf: (n) => `Paso ${n} de 3`,
      w1Title: "¿Qué tipo de ayuda necesita?",
      w1Sub: "Elija la categoría que más se parezca a su situación.",
      notSure: "No estoy seguro/a — ver todo el directorio",
      w2Title: "¿Para quién busca ayuda?",
      w2Sub: "Esto nos ayuda a sugerir los servicios adecuados. Puede omitir esta pregunta.",
      whoYouth: "Un/a joven (menos de 18 años)",
      whoAdult: "Un adulto",
      whoSenior: "Una persona mayor (65+)",
      whoFamily: "Una familia",
      whoSkip: "Prefiero no responder",
      w3Title: "¿En qué municipio se encuentra?",
      w3Sub: "La mayoría de los organismos atienden a toda la región, pero algunos están más cerca de usted.",
      anywhere: "En toda la región (MRC)",
      chooseMuni: "Elegir un municipio…",
      back: "← Atrás",
      restart: "↺ Empezar de nuevo",
      resultsTitle: "Recursos sugeridos",
      resultsCount: (n) => n === 1 ? "1 organismo encontrado" : `${n} organismos encontrados`,
      resultsNone: "Ningún organismo corresponde a esos criterios.",
      resultsNoneTip: "Amplíe su búsqueda, consulte el directorio completo o marque el 211 (gratuito y confidencial, 7 días a la semana) para hablar con alguien que conoce los recursos de la región (servicio en francés e inglés).",
      browseAll: "Ver todo el directorio",
      searchPlaceholder: "Buscar un organismo o un servicio…",
      allCats: "Todas las categorías",
      allMunis: "Toda la región",
      dirTitle: "Directorio de organismos",
      dirCount: (n) => n === 1 ? "1 organismo" : `${n} organismos`,
      cardDetails: "Contacto y detalles",
      cardServices: "Servicios ofrecidos",
      cardAddress: "Dirección",
      cardPhone: "Teléfono",
      cardEmail: "Correo electrónico",
      cardWebsite: "Sitio web",
      cardHours: "Horario",
      cardCost: "Costo",
      cardLangs: "Idiomas",
      cardServes: "Territorio atendido",
      servesAll: "Toda la MRC del Haut-Saint-Laurent",
      basedIn: "Ubicado en",
      crisisBadge: "24/7",
      unverifiedBadge: "Datos por verificar",
      langNames: { fr: "Français", en: "English", es: "Español" },
      aboutTitle: "Acerca de la Brújula comunitaria",
      aboutBody: [
        "La Brújula comunitaria ayuda a la gente del Haut-Saint-Laurent a encontrar rápidamente el organismo comunitario o el servicio que responde a su necesidad: ayuda alimentaria, salud mental, apoyo a las familias, adicciones, vivienda y más.",
        "Responda tres preguntas sencillas y la aplicación le sugiere los recursos más pertinentes — o consulte el directorio completo a su propio ritmo. Todo es gratuito y confidencial, en español, francés e inglés.",
        "Esta versión es una demostración: los datos provienen de fuentes públicas (sitios de los organismos, la CDC du Haut-Saint-Laurent, el 211) y deben confirmarse antes del lanzamiento público. ¿Representa usted un organismo? Escríbanos para agregar o corregir su información.",
        "Nota: muchos organismos atienden en francés o inglés. El campo «Idiomas» de cada ficha indica si hay servicio en español."
      ],
      aboutCredit: "Un proyecto ciudadano impulsado por strAI.ca",
      footerDisclaimer: "La información se ofrece únicamente a título indicativo. En caso de emergencia, llame al 911.",
      skipToContent: "Ir al contenido"
    }
  };

  const LANGS = ["fr", "en", "es"];

  // ---------- state ----------
  // localStorage can throw (private browsing, sandboxed embeds) — degrade to in-session only.
  const storage = {
    get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (_) { /* no persistence */ } }
  };
  const saved = storage.get("cc-lang");
  const browserLang = (navigator.language || "fr").toLowerCase();
  const detected = browserLang.startsWith("en") ? "en" : browserLang.startsWith("es") ? "es" : "fr";
  const state = {
    lang: LANGS.includes(saved) ? saved : detected,
    view: "wizard",
    wizard: { step: 1, category: null, who: null, muni: null },
    dir: { q: "", cat: "all", muni: "all" }
  };

  const t = (key) => I18N[state.lang][key];
  // Localize an org-level {fr, en, es} field with fallback es → fr → en.
  const loc = (obj) => {
    if (obj == null) return "";
    return obj[state.lang] != null && obj[state.lang] !== "" ? obj[state.lang]
      : (obj.fr != null && obj.fr !== "" ? obj.fr : (obj.en != null ? obj.en : ""));
  };
  const catById = (id) => CC_CATEGORIES.find((c) => c.id === id);
  const catLabel = (id) => { const c = catById(id); return c ? (c[state.lang] || c.fr) : id; };

  const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  // ---------- matching ----------
  function matchOrgs({ category, who, muni }) {
    const list = CC_ORGS.filter((o) => {
      if (category && !o.categories.includes(category)) return false;
      if (who && !(o.clientele.includes("all") || o.clientele.includes(who))) return false;
      if (muni && !(o.serves.includes("all") || o.serves.includes(muni))) return false;
      return true;
    });
    return sortOrgs(list, muni);
  }

  function sortOrgs(list, muni) {
    return list.slice().sort((a, b) => {
      if (muni) {
        const aLocal = a.basedIn === muni ? 0 : 1;
        const bLocal = b.basedIn === muni ? 0 : 1;
        if (aLocal !== bLocal) return aLocal - bLocal;
      }
      const aIn = CC_MUNICIPALITIES.includes(a.basedIn) ? 0 : 1;
      const bIn = CC_MUNICIPALITIES.includes(b.basedIn) ? 0 : 1;
      if (aIn !== bIn) return aIn - bIn;
      return a.name.localeCompare(b.name, "fr");
    });
  }

  function searchOrgs({ q, cat, muni }) {
    const needle = q.trim().toLowerCase();
    const list = CC_ORGS.filter((o) => {
      if (cat !== "all" && !o.categories.includes(cat)) return false;
      if (muni !== "all" && !(o.serves.includes("all") || o.serves.includes(muni))) return false;
      if (needle) {
        const svc = o.services;
        const hay = [
          o.name,
          o.desc.fr, o.desc.en, o.desc.es,
          (svc.fr || []).join(" "), (svc.en || []).join(" "), (svc.es || []).join(" "),
          o.categories.map(catLabel).join(" "),
          o.basedIn
        ].join(" ").toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
    return sortOrgs(list, muni === "all" ? null : muni);
  }

  // ---------- rendering ----------
  const $app = document.getElementById("app");

  function render() {
    document.documentElement.lang = state.lang;
    document.title = `${t("appName")} — Haut-Saint-Laurent`;
    $app.innerHTML = `
      ${renderHeader()}
      ${renderCrisisStrip()}
      <main id="main" class="container" tabindex="-1">
        <div class="demo-banner" role="note">⚠️ ${esc(t("demoBanner"))}</div>
        ${state.view === "wizard" ? renderWizard() : ""}
        ${state.view === "directory" ? renderDirectory() : ""}
        ${state.view === "about" ? renderAbout() : ""}
      </main>
      ${renderFooter()}
    `;
    bindEvents();
  }

  function renderHeader() {
    const nav = [
      { id: "wizard", label: t("navFind") },
      { id: "directory", label: t("navDir") },
      { id: "about", label: t("navAbout") }
    ];
    return `
      <a class="skip-link" href="#main">${esc(t("skipToContent"))}</a>
      <header class="site-header">
        <div class="container header-inner">
          <div class="brand" data-action="nav" data-view="wizard" role="link" tabindex="0">
            <span class="brand-icon" aria-hidden="true">🧭</span>
            <span class="brand-text">
              <strong>${esc(t("appName"))}</strong>
              <small>${esc(t("tagline"))}</small>
            </span>
          </div>
          <div class="lang-switch" role="group" aria-label="Langue / Language / Idioma">
            ${LANGS.map((l) => `
              <button class="lang-btn ${state.lang === l ? "active" : ""}"
                      data-action="lang" data-lang="${l}"
                      aria-pressed="${state.lang === l}"
                      aria-label="${esc(t("langNames")[l])}">${l.toUpperCase()}</button>
            `).join("")}
          </div>
        </div>
        <nav class="container site-nav" aria-label="Navigation">
          ${nav.map((n) => `
            <button class="nav-btn ${state.view === n.id ? "active" : ""}"
                    data-action="nav" data-view="${n.id}">${esc(n.label)}</button>
          `).join("")}
        </nav>
      </header>
    `;
  }

  // Sticky. The strip also links out to the static crisis page, which is the
  // zero-JS escape hatch — if this app is what failed, that page still works.
  function renderCrisisStrip() {
    return `
      <div class="crisis-strip" role="region" aria-label="${esc(t("crisisLabel"))}">
        <a href="tel:911"><b>911</b> ${esc(t("crisisEmergency"))}</a>
        <a href="tel:988"><b>988</b> ${esc(t("crisisSuicide"))}</a>
        <a href="tel:811"><b>811</b> ${esc(t("crisisInfoSocial"))}</a>
        <a class="crisis-more" href="${esc(t("crisisPath"))}">${esc(t("crisisAll"))} &rarr;</a>
      </div>
    `;
  }

  function renderWizard() {
    const w = state.wizard;
    if (w.step === 4) return renderResults();
    const steps = { 1: renderStep1, 2: renderStep2, 3: renderStep3 };
    return `
      <section class="wizard" aria-live="polite">
        <div class="wizard-progress">
          <p class="step-indicator">${esc(t("stepOf")(w.step))}</p>
          <span class="wizard-progress-track" aria-hidden="true">
            ${[1, 2, 3].map((n) => `<span class="${n <= w.step ? "on" : ""}"></span>`).join("")}
          </span>
        </div>
        ${steps[w.step]()}
        <div class="wizard-nav">
          ${w.step > 1 ? `<button class="btn ghost" data-action="wizard-back">${esc(t("back"))}</button>` : ""}
        </div>
      </section>
    `;
  }

  function renderStep1() {
    return `
      <h1>${esc(t("w1Title"))}</h1>
      <p class="sub">${esc(t("w1Sub"))}</p>
      <div class="cat-grid">
        ${CC_CATEGORIES.map((c) => `
          <button class="cat-card" data-action="pick-category" data-cat="${c.id}">
            <span class="cat-icon" aria-hidden="true">${c.icon}</span>
            <span>${esc(c[state.lang] || c.fr)}</span>
          </button>
        `).join("")}
      </div>
      <button class="btn link" data-action="nav" data-view="directory">${esc(t("notSure"))}</button>
    `;
  }

  function renderStep2() {
    const opts = [
      { id: "youth", label: t("whoYouth"), icon: "🧑" },
      { id: "adult", label: t("whoAdult"), icon: "🧍" },
      { id: "senior", label: t("whoSenior"), icon: "🌼" },
      { id: "family", label: t("whoFamily"), icon: "👨‍👩‍👧" },
      { id: "", label: t("whoSkip"), icon: "➡️" }
    ];
    return `
      <h1>${esc(t("w2Title"))}</h1>
      <p class="sub">${esc(t("w2Sub"))}</p>
      <div class="opt-list">
        ${opts.map((o) => `
          <button class="opt-btn" data-action="pick-who" data-who="${o.id}">
            <span aria-hidden="true">${o.icon}</span> ${esc(o.label)}
          </button>
        `).join("")}
      </div>
    `;
  }

  function renderStep3() {
    return `
      <h1>${esc(t("w3Title"))}</h1>
      <p class="sub">${esc(t("w3Sub"))}</p>
      <div class="muni-row">
        <label class="visually-hidden" for="muni-select">${esc(t("w3Title"))}</label>
        <select id="muni-select" class="select">
          <option value="">${esc(t("chooseMuni"))}</option>
          ${CC_MUNICIPALITIES.map((m) => `<option value="${esc(m)}">${esc(m)}</option>`).join("")}
        </select>
      </div>
      <div class="opt-list">
        <button class="opt-btn accent" data-action="pick-muni" data-muni="">
          <span aria-hidden="true">🗺️</span> ${esc(t("anywhere"))}
        </button>
      </div>
    `;
  }

  function renderResults() {
    const w = state.wizard;
    const orgs = matchOrgs({ category: w.category, who: w.who || null, muni: w.muni || null });
    const cat = w.category ? catById(w.category) : null;
    const whoLabels = { youth: t("whoYouth"), adult: t("whoAdult"), senior: t("whoSenior"), family: t("whoFamily") };
    const chips = [
      cat ? `${cat.icon} ${catLabel(cat.id)}` : null,
      w.who ? whoLabels[w.who] : null,
      w.muni || null
    ].filter(Boolean);
    return `
      <section class="results" aria-live="polite">
        <h1>${esc(t("resultsTitle"))}</h1>
        <p class="chips">${chips.map((c) => `<span class="chip">${esc(c)}</span>`).join(" ")}</p>
        <p class="sub">${esc(t("resultsCount")(orgs.length))}</p>
        ${orgs.length
          ? `<div class="org-list">${orgs.map(renderOrgCard).join("")}</div>`
          : `<div class="empty">
               <p><strong>${esc(t("resultsNone"))}</strong></p>
               <p>${esc(t("resultsNoneTip"))}</p>
               <button class="btn" data-action="nav" data-view="directory">${esc(t("browseAll"))}</button>
             </div>`}
        <div class="wizard-nav">
          <button class="btn ghost" data-action="wizard-back">${esc(t("back"))}</button>
          <button class="btn ghost" data-action="wizard-restart">${esc(t("restart"))}</button>
        </div>
      </section>
    `;
  }

  function renderDirectory() {
    const d = state.dir;
    const orgs = searchOrgs(d);
    return `
      <section class="directory">
        <h1>${esc(t("dirTitle"))}</h1>
        <div class="dir-controls">
          <input id="dir-search" class="input" type="search"
                 placeholder="${esc(t("searchPlaceholder"))}" value="${esc(d.q)}"
                 aria-label="${esc(t("searchPlaceholder"))}">
          <select id="dir-cat" class="select" aria-label="${esc(t("allCats"))}">
            <option value="all">${esc(t("allCats"))}</option>
            ${CC_CATEGORIES.map((c) => `
              <option value="${c.id}" ${d.cat === c.id ? "selected" : ""}>${esc(c[state.lang] || c.fr)}</option>
            `).join("")}
          </select>
          <select id="dir-muni" class="select" aria-label="${esc(t("allMunis"))}">
            <option value="all">${esc(t("allMunis"))}</option>
            ${CC_MUNICIPALITIES.map((m) => `
              <option value="${esc(m)}" ${d.muni === m ? "selected" : ""}>${esc(m)}</option>
            `).join("")}
          </select>
        </div>
        <p class="sub">${esc(t("dirCount")(orgs.length))}</p>
        <div class="org-list">${orgs.map(renderOrgCard).join("")}</div>
      </section>
    `;
  }

  function renderOrgCard(o) {
    const servesText = o.serves.includes("all")
      ? t("servesAll")
      : o.serves.join(", ");
    const services = o.services[state.lang] && o.services[state.lang].length
      ? o.services[state.lang]
      : (o.services.fr && o.services.fr.length ? o.services.fr : (o.services.en || []));
    const row = (label, valueHtml) => valueHtml
      ? `<div class="detail-row"><dt>${esc(label)}</dt><dd>${valueHtml}</dd></div>` : "";

    // Websites are whitelisted to http(s). This data is third-party authored
    // and regenerated from Notion — a javascript: URL in a text field must
    // never become a live link here.
    const site = o.website && /^https?:\/\//i.test(o.website) ? o.website : "";
    const tel = o.phone ? o.phone.replace(/[^\d+]/g, "") : "";

    // Calling is the point of a directory, so the number is a full-size
    // button on the face of the card rather than a row inside the disclosure.
    const actions = [
      tel ? `<a class="act" href="tel:${esc(tel)}">&#9742; ${esc(t("actCall"))} ${esc(o.phone)}</a>` : "",
      site ? `<a class="act secondary" href="${esc(site)}" target="_blank" rel="noopener">${esc(t("actSite"))} &#8599;</a>` : ""
    ].join("");

    return `
      <article class="org-card">
        <div class="org-head">
          <h2>${esc(o.name)}</h2>
          <div class="badges">
            ${o.crisis ? `<span class="badge crisis">☎ ${esc(t("crisisBadge"))}</span>` : ""}
            ${!o.verified ? `<span class="badge demo">${esc(t("unverifiedBadge"))}</span>` : ""}
          </div>
        </div>
        <p class="org-cats">${o.categories.map((cid) => {
          const c = catById(cid);
          return `<span class="chip small">${c ? c.icon + " " : ""}${esc(catLabel(cid))}</span>`;
        }).join(" ")}</p>
        <p class="org-desc">${esc(loc(o.desc))}</p>
        <p class="org-loc">📍 ${esc(t("basedIn"))} ${esc(o.basedIn)}</p>
        ${actions ? `<div class="org-actions">${actions}</div>` : ""}
        <details>
          <summary>${esc(t("cardDetails"))}</summary>
          <div class="org-details">
            <h3>${esc(t("cardServices"))}</h3>
            <ul>${services.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
            <dl>
              ${row(t("cardAddress"), o.address ? esc(o.address) : "")}
              ${row(t("cardEmail"), o.email ? `<a href="mailto:${esc(o.email)}">${esc(o.email)}</a>` : "")}
              ${row(t("cardWebsite"), site ? `<a href="${esc(site)}" target="_blank" rel="noopener">${esc(site.replace(/^https?:\/\//, ""))}</a>` : "")}
              ${row(t("cardHours"), esc(loc(o.hours)))}
              ${row(t("cardCost"), esc(loc(o.cost)))}
              ${row(t("cardLangs"), o.languages.map((l) => t("langNames")[l] || l).join(" · "))}
              ${row(t("cardServes"), esc(servesText))}
            </dl>
          </div>
        </details>
      </article>
    `;
  }

  function renderAbout() {
    return `
      <section class="about">
        <h1>${esc(t("aboutTitle"))}</h1>
        ${t("aboutBody").map((p) => `<p>${esc(p)}</p>`).join("")}
        <p class="credit">${esc(t("aboutCredit"))}</p>
        <div class="about-links">
          <a class="btn ghost" href="${esc(t("aboutPath"))}">${esc(t("aboutLimits"))}</a>
          <a class="btn ghost" href="${esc(t("crisisPath"))}">${esc(t("crisisAll"))}</a>
        </div>
      </section>
    `;
  }

  function renderFooter() {
    return `
      <footer class="site-footer">
        <div class="container">
          <p>${esc(t("footerDisclaimer"))}</p>
          <p>🧭 ${esc(t("appName"))} · ${esc(t("aboutCredit"))}</p>
          <nav class="footer-links" aria-label="${esc(t("navAbout"))}">
            <a href="${esc(t("crisisPath"))}">${esc(t("crisisAll"))}</a>
            <a href="${esc(t("aboutPath"))}">${esc(t("aboutLimits"))}</a>
          </nav>
        </div>
      </footer>
    `;
  }

  // ---------- events ----------
  function bindEvents() {
    $app.querySelectorAll("[data-action]").forEach((el) => {
      el.addEventListener("click", onAction);
      if (el.getAttribute("role") === "link") {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onAction(e); }
        });
      }
    });
    const search = document.getElementById("dir-search");
    if (search) {
      search.addEventListener("input", () => {
        state.dir.q = search.value;
        refreshDirectoryList();
      });
    }
    const dirCat = document.getElementById("dir-cat");
    if (dirCat) dirCat.addEventListener("change", () => { state.dir.cat = dirCat.value; refreshDirectoryList(); });
    const dirMuni = document.getElementById("dir-muni");
    if (dirMuni) dirMuni.addEventListener("change", () => { state.dir.muni = dirMuni.value; refreshDirectoryList(); });
    const muniSelect = document.getElementById("muni-select");
    if (muniSelect) {
      muniSelect.addEventListener("change", () => {
        if (muniSelect.value) { state.wizard.muni = muniSelect.value; state.wizard.step = 4; render(); }
      });
    }
  }

  // Re-render only the directory list so the search input keeps focus.
  function refreshDirectoryList() {
    const orgs = searchOrgs(state.dir);
    const section = $app.querySelector(".directory");
    if (!section) return;
    section.querySelector(".sub").textContent = t("dirCount")(orgs.length);
    section.querySelector(".org-list").innerHTML = orgs.map(renderOrgCard).join("");
  }

  function onAction(e) {
    const el = e.currentTarget;
    const action = el.dataset.action;
    if (action === "lang") {
      state.lang = el.dataset.lang;
      storage.set("cc-lang", state.lang);
      render();
    } else if (action === "nav") {
      state.view = el.dataset.view;
      if (state.view === "wizard") state.wizard = { step: 1, category: null, who: null, muni: null };
      render();
      window.scrollTo({ top: 0 });
    } else if (action === "pick-category") {
      state.wizard.category = el.dataset.cat;
      state.wizard.step = 2;
      render();
    } else if (action === "pick-who") {
      state.wizard.who = el.dataset.who || null;
      state.wizard.step = 3;
      render();
    } else if (action === "pick-muni") {
      state.wizard.muni = el.dataset.muni || null;
      state.wizard.step = 4;
      render();
    } else if (action === "wizard-back") {
      state.wizard.step = Math.max(1, state.wizard.step - 1);
      render();
    } else if (action === "wizard-restart") {
      state.wizard = { step: 1, category: null, who: null, muni: null };
      render();
    }
  }

  render();
})();
