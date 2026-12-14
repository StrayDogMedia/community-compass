# 🧭 Community Compass / Boussole communautaire

A trilingual (FR/EN/ES) installable web app that helps people in the **MRC du Haut-Saint-Laurent** find the community organization (OBNL) or public service that fits their need: food assistance, mental health, addiction support, family services, housing and more.

A civic project by [strAI.ca](https://strai.ca). Not affiliated with any municipality or public body.

## How it works

- **Guided wizard:** three plain-language questions (what kind of help, who it's for, which municipality) narrow the directory to the most relevant organizations.
- **Directory:** searchable, filterable list of every organization.
- **Crisis strip:** 911 / 988 / 811 option 2 always visible; static crisis pages at `/fr/urgence/` and `/en/emergency/` work with no JavaScript.
- **Three languages:** FR / EN / ES toggle in the header. Defaults to the browser language (FR otherwise) and is saved in `localStorage`. Spanish org text falls back to French, then English, when a translation is missing.
- **Installable PWA:** service worker (`sw.js`) for offline use of the shell and crisis pages.

## Stack

Static site, no build step for the app itself.

```
Notion "🧭 Community Compass — Organismes" DB   (source of truth, human-edited)
        │
        ▼  GitHub Actions: build + validator (planned, not built yet)
data/orgs.js                                     (generated file, do not hand-edit once the pipeline is live)
        │
        ▼
index.html + js/app.js + css/                    (vanilla JS SPA)
        │
        ▼  Cloudflare Pages (target host; _headers and _redirects are Cloudflare files)
```

n8n stays for internal automation only. There is no user-facing AI in v1. See `CLAUDE.md` for the rules that must never be broken.

## Current demo

The demo is deployed from `main` with GitHub Pages (last deployment: commit `039fb55`, Sept. 17, 2026). The app links its CSS, manifest and crisis pages with root paths (`/css/...`), which assume the site is served at a domain root, as it will be on Cloudflare Pages.

To run it locally, serve the repository folder at the root of a local web server (for example `python3 -m http.server` from the repo folder) and open `http://localhost:8000/`. Opening `index.html` directly from disk will not load the styles.

## Data model (`data/orgs.js`)

| Field | Type | Notes |
|---|---|---|
| `id` | slug | stable unique key; never rename (it ends up in bookmarks and posters) |
| `name` | string | org's own name (usually stays in its original language) |
| `categories` | slug[] | see `CC_CATEGORIES` (13 categories) |
| `desc`, `hours`, `cost` | `{fr, en, es}` | translated strings |
| `services` | `{fr: [], en: [], es: []}` | translated bullet lists |
| `clientele` | `youth\|adult\|senior\|family\|all`[] | wizard "who" filter |
| `basedIn` | string | municipality (may be outside the MRC) |
| `serves` | `["all"]` or municipality[] | wizard "where" filter |
| `address`, `phone`, `email`, `website` | string | empty string hides the row; `website` must be http(s) |
| `languages` | `fr\|en`[] | languages the org serves in |
| `crisis` | bool | shows the ☎ 24/7 badge |
| `verified` | bool | `false` shows the "coordonnées à valider" badge |
| `confidence` | `high\|medium` | how much the public sources agree |
| `source` | string | source URLs, separated by ` ; ` |

## ⚠️ Demo data warning

The file holds **42 organizations, all `verified: false`**. Their contact details were researched in July 2026 from public sources (org websites, santemonteregie.qc.ca, 211qc.ca, the MSSS directory, CDC du Haut-Saint-Laurent). They are real-looking but **not confirmed with the organizations**, and some may be out of date. Nothing in this file is ready for a public launch.

Cards are corrected one at a time against the provider's own pages. Popote Mobile Huntingdon was updated on Dec. 14, 2026 from its own site: its schedule changes month to month, so the card links the live monthly menu rather than hard-coding days. Its coverage area, rates and holiday exceptions are still unverified.

## Launch checklist

- [ ] Verify each listing with the organization and record the source URL and date
- [ ] Build the GitHub Actions pipeline: Notion DB → generate `data/orgs.js` → validator (aborts on any fictional `555-01xx` number) → commit
- [ ] Move hosting to Cloudflare Pages
- [ ] Choose the product name, then the domain (on hold until the name is decided)
- [ ] Ask orgs for permission and give them a way to submit corrections
- [ ] Accessibility pass (screen reader, keyboard-only)
- [ ] Legal pages: terms of use, disclaimer, Law 25
- [ ] Print poster/QR for waiting rooms, town halls, churches, dépanneurs
