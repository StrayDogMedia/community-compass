# CLAUDE.md — Community Compass

## What this is

A trilingual (FR/EN/ES) installable PWA directory of community organisations,
public services and civic resources for the **Haut-Saint-Laurent**, Québec.
A **StrAI** product — deliberately separate from The Ormstown Observer.

Product definition, four pillars and the risk table live in Notion:
**🧭 Community Compass HSL — Product & Legal Tracker**. Content lives in the
Notion database **🧭 Community Compass — Organismes**
(`collection://4025667f-ec19-4ba3-bfb7-7ba6974c6c47`).

## ⛔ The five rules that must never be broken

**1. The crisis pages must work with no JS, no network, and no cached JSON.**
`/fr/urgence/` and `/en/emergency/` hardcode 911 · 988 · 811 · 1-866-APPELLE
directly in HTML. **Never add a `<script>` tag to those pages.** Never make a
number there depend on a build, a fetch, or a JSON file. Someone may open that
page in a crisis, offline, at 3 a.m. It is the one thing that must never break.

**2. Never publish a phone number you have not verified against the
organisation's own site.** Record the source URL and the date. The Notion
database still contains demonstration rows with fictional `(450) 555-01xx`
numbers — including a suicide-prevention centre and a women's shelter. The
build must **abort entirely** (not skip the row) if any published record
matches `/\b555[-.\s]?01\d{2}\b/` or carries a demo marker. That validator is
permanent; it costs nothing and it is the tripwire for the exact accident this
data is primed to cause.

**3. Directory only. Never assess eligibility.** We say a service exists and how
to reach it. We never summarise who qualifies, never interpret rules, never
give legal/medical/financial advice. This is the mitigation written into the
product's own risk table — a generative layer would do precisely the prohibited
act, which is why **there is no user-facing AI in v1**.

**4. Not official, and never implied to be.** Community Compass is not
affiliated with any municipality, CISSS or public body. This is the entire
reason the product is not named after a municipality (it replaced
"OrmstownGPT"). Do not adopt the Observer's visual identity either — that would
visually assert the affiliation the naming denies.

**5. Slugs are permanent.** A slug is the URL key (`/fr/organisme/?o=le-tournant`)
and ends up in bookmarks, printed posters and shared links. To rename an
organisation, change `Nom / Name` and **leave `Slug` alone**. The build receipt
must shout on any slug removal or rename.

## Design system

**`css/crisis.css` is the single source of truth for tokens.** Despite the
name it is the design system, not just the crisis page's stylesheet: it holds
`:root`, the dark-mode mechanism, the crisis-page rules and the `.prose` rules
the about pages use. It is self-contained so those pages never depend on the
app, and it is loaded **first** by `index.html`.

`css/styles.css` is the application skin (header, wizard, directory, org
cards) and declares **no `:root` tokens of its own** — it consumes the ones
above and adds only `#app`-scoped extras. Pages must not re-declare `:root`
(that drift bug already bit the Observer site, and it bit this repo too: the
July app skin and the August design system were two different palettes until
2026-08-03).

Two token traps worth knowing:

- **`--brand` inverts in dark mode** (deep teal → light cyan). Any surface
  painted with it needs a matching foreground, which is what the `#app`-scoped
  `--btn-fg` / `--on-danger` / `--header-bg` exist for. White-on-brand fails
  contrast in dark mode.
- **`style-src 'self'` blocks inline `style=""` attributes**, not just
  `<style>` blocks. Anything visual must be a class. The about pages carried
  14 inline styles each that never applied in production.

- **System fonts only, no webfonts.** Removes a third-party origin, a
  render-blocking dependency on rural 3G, a service-worker cache entry, and a
  Google request from a public-services app. It is also what allows the CSP to
  be `default-src 'none'` with no `font-src` at all.
- **Brand is deep teal `#0f5f6b`. Red is reserved exclusively for emergency.**
  Never use `--danger` for branding, links or emphasis. In a crisis directory
  red must mean one thing.
- Body text is **18px**, tap targets **56px**. The readers are seniors,
  newcomers reading a second language, and people in distress.
- Dark mode follows `prefers-color-scheme` with a `data-theme` override and a
  pre-paint script, same mechanism as the Observer site.

## Rendering discipline

`js/app.js` renders third-party-authored text. It builds HTML strings and
assigns them with `innerHTML`, so **every interpolated value must go through
`esc()`** — there are no exceptions in the file today and there must not be
one added. Phone numbers become `tel:` links from a sanitised digit string.
Website links are whitelisted to `http(s)` before they are rendered, so a
`javascript:` URL arriving from a Notion text field cannot become a live link.
Every failure path leaves the static HTML fallback standing — a blank category
grid is fine, a broken crisis page is not.

## Hosting

**Cloudflare Pages, not GitHub Pages.** GitHub Pages hard-codes
`Cache-Control: max-age=600` on everything (so `sw.js` cannot be `no-cache`) and
cannot send a real `Content-Security-Policy` header. For an app rendering
third-party text, a genuine CSP decides it. `_headers` and `_redirects` are
Cloudflare Pages files. The repo stays on GitHub.

`sw.js` uses a **per-route strategy**: cache-first for crisis pages and the
shell, stale-while-revalidate for `/data/*`, network-first for navigations.
Bump `CACHE_VERSION` on any deploy that changes a precached file.

## Data pipeline (Phase 2, not yet built)

n8n workflow **"🧭 Compass — Data Builder"** on `https://seneca.strai.ca`,
mirroring the proven Front Page Builder topology: Notion → build → diff against
the live file → commit only on change → Telegram receipt.

Constraints learned the hard way on that instance:
- A single `runOnceForAllItems` Code node is the **structural collapse point** —
  every node after it gets exactly one item, so nothing can fan out per-item.
  (Per-item fan-out OOM-crashed the instance twice.) `executeOnce: true` on the
  GitHub nodes as belt-and-braces.
- A Code node is hard-killed at **300s**. Keep it to in-memory transformation.
- The instance has a draft/publish model: **deactivate + activate** to publish
  after any API edit.
- **Allowlist, never denylist** the fields that reach the public JSON.
  `Notes internes` and `Vérifié par` must never ship. CI should grep the
  committed file, not just trust the allowlist.

Staleness is computed at build time: 90d public-health / 180d organisations and
civic / 365d private, **30d for crisis organisations, and `crisis: true` is
revoked at 120d** — the org drops into the normal directory rather than being
hidden, because hiding a real service is also a harm.

## Before the first public link is shared

1. Poison-pill validator live and passing — zero fictional numbers.
2. Every published org has `Vérifié le`, `Confiance`, and ≥1 `Source` URL.
3. Universal crisis numbers hand-verified against each operator's own site.
4. Disclaimers + about page live in FR and EN.
5. Terms of use page exists (placeholder acceptable, must say so).
6. "Report an error" path reaches a monitored inbox.
7. FR ≥ EN in completeness and prominence.
8. CI greps the committed JSON for `Notes internes` leakage.
9. Lawyer engaged, **or** the launch is explicitly scoped as a limited
   soft-launch to a known group. Ask the lawyer specifically whether listing a
   24/7 crisis line creates a duty of care as to accuracy — a standard directory
   disclaimer likely does not contemplate it.

## Open decisions

- **Domain** — `communitycompasshsl.ca` or a French equivalent. Must not be
  municipality-named.
- **French brand form** — currently "Community Compass" untranslated in both
  languages. Alternatives: "Boussole communautaire" on FR pages, or
  French-first. Decide with the domain.
- **Spanish** — schema supports it, no content yet. Hand-translate the crisis
  page first; org content can be Gemini-drafted then human-reviewed.
