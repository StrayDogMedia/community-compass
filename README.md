# 🧭 Community Compass / Boussole communautaire

A bilingual (FR/EN) web app that helps people in the **MRC du Haut-Saint-Laurent** find the community organization (OBNL) or service that best fits their need — food assistance, mental health, addiction support, family services, housing, and more.

A civic project by [strAI.ca](https://strai.ca).

## How it works

- **Guided wizard** — three plain-language questions (what kind of help → who it's for → which municipality) filter the directory down to the most relevant organizations.
- **Directory** — full searchable/filterable list of all organizations.
- **Crisis strip** — 911 / 988 / 811 option 2 always visible; 211 suggested when no results match.
- **Fully bilingual** — FR/EN toggle in the header, defaults to browser language (FR otherwise), persisted in `localStorage`.

## Stack

Static site, no build step — same pattern as the Ormstown Observer:

```
Notion "Community Compass — Organismes" DB   (source of truth, human-edited)
        │
        ▼  n8n on seneca.strai.ca (workflow to build — Observer front-page pattern)
data/orgs.js                                  (generated file, DO NOT hand-edit once live)
        │
        ▼
index.html + js/app.js + css/styles.css       (vanilla JS SPA, GitHub Pages-ready)
```

Open `index.html` directly in a browser to run it — data is loaded as a plain `<script>` (no fetch), so it works from `file://`, GitHub Pages, or anywhere.

## Data model (`data/orgs.js`)

| Field | Type | Notes |
|---|---|---|
| `id` | slug | stable unique key |
| `name` | string | org's own name (usually stays in its original language) |
| `categories` | slug[] | see `CC_CATEGORIES` (12 categories) |
| `desc`, `hours`, `cost` | `{fr, en}` | bilingual strings |
| `services` | `{fr: [], en: []}` | bilingual bullet lists |
| `clientele` | `youth\|adult\|senior\|family\|all`[] | wizard "who" filter |
| `basedIn` | string | municipality (may be outside the MRC) |
| `serves` | `["all"]` or municipality[] | wizard "where" filter |
| `address`, `phone`, `email`, `website` | string | empty string hides the row |
| `languages` | `fr\|en`[] | |
| `crisis` | bool | shows the ☎ 24/7 badge |
| `verified` | bool | `false` shows the "coordonnées à valider" badge |

## ⚠️ Demo data warning

Every organization currently in `data/orgs.js` has `verified: false`. Names are based on real regional organizations where possible, but **all phone numbers (555-xxxx), emails, addresses and hours are placeholders**. Verify everything against the orgs directly (and/or 211qc.ca) before any public launch.

## Launch checklist

- [ ] Verify/replace all org data (contact each org or cross-check 211qc.ca)
- [ ] Build the n8n workflow on seneca: Notion DB → generate `data/orgs.js` → commit to repo (clone of Observer Front Page Builder pattern)
- [ ] Create GitHub repo + enable GitHub Pages
- [ ] Pick a domain (e.g. `boussole.strai.ca`)
- [ ] Ask orgs for permission + invite them to submit corrections (form?)
- [ ] Accessibility pass (screen reader, keyboard-only)
- [ ] Print poster/QR for waiting rooms, town halls, churches, dépanneurs
