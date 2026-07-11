// ============================================================
// Community Compass / Boussole communautaire — app logic
// Vanilla JS, no build step. Data comes from data/orgs.js
// (CC_ORGS, CC_CATEGORIES, CC_MUNICIPALITIES globals).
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
      crisisEmergency: "Urgence : 911",
      crisisSuicide: "Crise / idées suicidaires : 988 (appel ou texto)",
      crisisInfoSocial: "Info-Social : 811, option 2",
      demoBanner: "Version de démonstration — les coordonnées affichées sont des exemples à valider avant le lancement.",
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
      langFr: "Français",
      langEn: "English",
      aboutTitle: "À propos de la Boussole communautaire",
      aboutBody: [
        "La Boussole communautaire aide les gens du Haut-Saint-Laurent à trouver rapidement l'organisme communautaire ou le service qui répond à leur besoin : aide alimentaire, santé mentale, soutien aux familles, dépendances, logement et plus.",
        "Répondez à trois questions simples et l'application vous suggère les ressources les plus pertinentes — ou parcourez le répertoire complet à votre rythme. Tout est gratuit, confidentiel et disponible en français et en anglais.",
        "Cette version est une démonstration : les organismes listés sont représentatifs de la région, mais leurs coordonnées doivent être validées avant le lancement public. Vous représentez un organisme? Écrivez-nous pour ajouter ou corriger vos informations.",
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
      crisisEmergency: "Emergency: 911",
      crisisSuicide: "Suicide crisis: 988 (call or text)",
      crisisInfoSocial: "Info-Social: 811, option 2",
      demoBanner: "Demo version — contact details shown are placeholders awaiting verification before launch.",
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
      langFr: "Français",
      langEn: "English",
      aboutTitle: "About Community Compass",
      aboutBody: [
        "Community Compass helps people in the Haut-Saint-Laurent quickly find the community organization or service that meets their need: food assistance, mental health, family support, addiction, housing and more.",
        "Answer three simple questions and the app suggests the most relevant resources — or browse the full directory at your own pace. Everything is free, confidential, and available in English and French.",
        "This version is a demonstration: the organizations listed are representative of the region, but their contact details must be verified before a public launch. Do you run an organization? Write to us to add or correct your information.",
        "At any time, 211 (phone or text) is the official gateway to community services across Quebec."
      ],
      aboutCredit: "A civic project powered by strAI.ca",
      footerDisclaimer: "Information is provided as a guide only. In an emergency, call 911.",
      skipToContent: "Skip to content"
    }
  };

  // ---------- state ----------
  // localStorage can throw (private browsing, sandboxed embeds) — degrade to in-session only.
  const storage = {
    get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (_) { /* no persistence */ } }
  };
  const saved = storage.get("cc-lang");
  const state = {
    lang: saved || (navigator.language && navigator.language.toLowerCase().startsWith("en") ? "en" : "fr"),
    view: "wizard",
    wizard: { step: 1, category: null, who: null, muni: null },
    dir: { q: "", cat: "all", muni: "all" }
  };

  const t = (key) => I18N[state.lang][key];
  const catById = (id) => CC_CATEGORIES.find((c) => c.id === id);
  const catLabel = (id) => { const c = catById(id); return c ? c[state.lang] : id; };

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
        const hay = [
          o.name,
          o.desc.fr, o.desc.en,
          o.services.fr.join(" "), o.services.en.join(" "),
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
    const other = state.lang === "fr" ? "en" : "fr";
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
          <button class="lang-toggle" data-action="lang" data-lang="${other}"
                  aria-label="${other === "en" ? "Switch to English" : "Passer au français"}">
            ${other === "en" ? "EN" : "FR"}
          </button>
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

  function renderCrisisStrip() {
    return `
      <div class="crisis-strip" role="region" aria-label="${esc(t("crisisLabel"))}">
        <strong>${esc(t("crisisLabel"))}</strong>
        <span><a href="tel:911">${esc(t("crisisEmergency"))}</a></span>
        <span><a href="tel:988">${esc(t("crisisSuicide"))}</a></span>
        <span><a href="tel:811">${esc(t("crisisInfoSocial"))}</a></span>
      </div>
    `;
  }

  function renderWizard() {
    const w = state.wizard;
    if (w.step === 4) return renderResults();
    const steps = { 1: renderStep1, 2: renderStep2, 3: renderStep3 };
    return `
      <section class="wizard" aria-live="polite">
        <p class="step-indicator">${esc(t("stepOf")(w.step))}</p>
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
            <span>${esc(c[state.lang])}</span>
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
    const chips = [
      cat ? `${cat.icon} ${catLabel(cat.id)}` : null,
      w.who ? t("who" + w.who.charAt(0).toUpperCase() + w.who.slice(1)) : null,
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
              <option value="${c.id}" ${d.cat === c.id ? "selected" : ""}>${esc(c[state.lang])}</option>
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
    const L = state.lang;
    const servesText = o.serves.includes("all")
      ? t("servesAll")
      : o.serves.join(", ");
    const row = (label, valueHtml) => valueHtml
      ? `<div class="detail-row"><dt>${esc(label)}</dt><dd>${valueHtml}</dd></div>` : "";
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
        <p class="org-desc">${esc(o.desc[L])}</p>
        <p class="org-loc">📍 ${esc(t("basedIn"))} ${esc(o.basedIn)}</p>
        <details>
          <summary>${esc(t("cardDetails"))}</summary>
          <div class="org-details">
            <h3>${esc(t("cardServices"))}</h3>
            <ul>${o.services[L].map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
            <dl>
              ${row(t("cardAddress"), o.address ? esc(o.address) : "")}
              ${row(t("cardPhone"), o.phone ? `<a href="tel:${esc(o.phone.replace(/[^\d+]/g, ""))}">${esc(o.phone)}</a>` : "")}
              ${row(t("cardEmail"), o.email ? `<a href="mailto:${esc(o.email)}">${esc(o.email)}</a>` : "")}
              ${row(t("cardWebsite"), o.website ? `<a href="${esc(o.website)}" target="_blank" rel="noopener">${esc(o.website)}</a>` : "")}
              ${row(t("cardHours"), o.hours && o.hours[L] ? esc(o.hours[L]) : "")}
              ${row(t("cardCost"), o.cost && o.cost[L] ? esc(o.cost[L]) : "")}
              ${row(t("cardLangs"), o.languages.map((l) => l === "fr" ? t("langFr") : t("langEn")).join(" · "))}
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
      </section>
    `;
  }

  function renderFooter() {
    return `
      <footer class="site-footer">
        <div class="container">
          <p>${esc(t("footerDisclaimer"))}</p>
          <p>🧭 ${esc(t("appName"))} · ${esc(t("aboutCredit"))}</p>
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
