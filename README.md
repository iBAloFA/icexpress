# ICE XPRESS — cold room, ice supply & machine rental

A production storefront for **ICE XPRESS Cold Chain**: a 24-hour Lekki cold room selling clear, block and crushed ice by the bag, delivered across Lagos, plus commercial ice machines for rent — delivered, installed and serviced. The whole site — copy, ice lines, prices, machine rates, delivery zones and FAQs — is editable from a built-in admin panel that publishes straight to this repository. There is no server to run.

This repository is the standalone ice and cold-room site. The auto parts, workshop and shipped-vehicle business was split into its own project (`XPRESS-AUTO` folder, saved separately). Parts, services, vehicles and categories remain in the content schema as empty arrays so the admin JSON stays valid, but they have no storefront UI here.

## Stack

- Vite 8, React 19, TypeScript
- `HashRouter` (safe deep links on GitHub Pages)
- Static content published to `public/data/content.json`
- GitHub Contents API as the CMS — publishing = one commit, Pages rebuilds automatically

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Content model

`public/data/content.json` is the live content file. `src/data/defaultContent.json` is the bundled fallback used if the live file cannot be fetched. Both share the same shape (`src/lib/types.ts`):

- `brand`, `announcement`, `contact`, `currencies`
- `hero`, `stats`, `features`
- `coldRoom` (copy, ice lines, delivery zones, notes), `rentals[]`
- `markets[]`, `logistics` (steps, FAQs, handover and rental notes), `about`
- `categories[]`, `products[]`, `services[]`, `vehicles[]` — retained for schema compatibility, empty on this site

Naira is the base currency, so every ice price, machine rate and admin price field is entered in ₦. Display in GBP, USD and CAD is converted with the admin-editable `currencies.rates`, where each rate is the number of Naira one unit of that currency is worth (e.g. `GBP: 1764.41`). Visitors see Naira by default and can switch currency in the header.

## Admin panel

Open `/#/admin` and sign in with a **fine-grained GitHub token from your own account**. The token is kept in `sessionStorage` for that tab only and is sent only to `api.github.com`.

Token requirements:

- Repository access: **only select repositories → `iBAloFA/icexpress`**
- Permissions: **Contents — Read and write**
- A short expiry is fine; generate a new one when it lapses

What the admin can do:

- Edit brand, announcement, contact details, currency rates, hero, stats, features and about copy
- Manage cold-room copy, ice lines, prices and delivery zones
- Manage machine specs, daily/weekly/monthly rates, deposits and inclusions
- Edit logistics steps, delivery markets, FAQs, handover and rental terms
- Paste raw JSON in **Advanced JSON** and validate before applying

Publishing:

1. Edits save to a local draft in this browser automatically.
2. **Publish** commits `public/data/content.json` to `main`.
3. GitHub Pages redeploys in about a minute.
4. Uploaded images are committed immediately to `public/images/uploads/` (separate from content publish).

If two people publish at once, GitHub returns a conflict; the panel asks you to reload the published content and re-apply your changes.

## Contact details

No phone/email/WhatsApp is hard-coded. Until they are set in **Admin → Site & contact**:

- "WhatsApp" CTAs fall back to `https://wa.me/?text=…` (the share picker)
- Email buttons are hidden
- The admin overview flags the missing contact details as storefront-health warnings

## Deployment

`.github/workflows/deploy.yml` builds the site on every push to `main` and publishes `dist/` with GitHub Pages.

One-time setup after the repository exists:

1. **Settings → Pages → Build and deployment → Source: GitHub Actions**
2. Push to `main` (or run the workflow manually). The site publishes at
   `https://ibalofa.github.io/icexpress/`

`vite.config.ts` uses `base: './'`, so the build also works from a project sub-path or a custom domain without changes. To point the admin at a different repository, set `VITE_GITHUB_OWNER`, `VITE_GITHUB_REPO` and `VITE_GITHUB_BRANCH` at build time (defaults: `iBAloFA/icexpress/main`). Users can also override the repo under **Repository settings** on the login screen.

## Routes

| Route | Page |
| --- | --- |
| `/` | Ice & cold room landing |
| `/cold-room` | Full ice list, order builder, delivery zones, machine rentals |
| `/delivery` | Ice delivery routes, handover and rental terms |
| `/contact` | Contact and standing-order enquiries |
| `/admin` | Content admin (unlisted) |

Old links from the combined site redirect: `/parts`, `/vehicles`, `/services`, `/pantry` → `/`; `/rentals` → `/cold-room#rentals`; `/ice` → `/cold-room`; `/shipping` → `/delivery`; `/faq`, `/about` keep their anchors.

## Repository map

```
public/data/content.json      live content (edited by the admin)
public/images/                site imagery (WebP) + uploads/
public/favicon.svg
src/components/               layout, UI primitives, icons
src/pages/                    Home, ColdRoom, Delivery, Contact, Admin
src/admin/                    admin shell tabs, field components, context
src/lib/                      content store, GitHub client, formatting, message builders
src/styles/global.css         design system (storefront + admin)
src/data/defaultContent.json  bundled fallback content
.github/workflows/deploy.yml  GitHub Pages build & deploy
```
