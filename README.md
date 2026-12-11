# Arab Inks V1 — Storefront Prototype

Frontend React JSX e-commerce storefront prototype for **Arab Inks**, covering enterprise printing solutions, original & certified compatible ink/toner supplies, business computing hardware, scanners, lab-refurbished units, office stationery, and managed printing services (MPS).

## Architecture Overview

- **Stack:** Vite + React (`.jsx` / `.js` only), Tailwind CSS v4 with CSS Custom Properties and CSS Logical Properties, `lucide-react` (`strokeWidth={1.5}`).
- **Three-Theme System (`src/styles/themes.css`):** Instant `data-theme` switching persisted in `localStorage`:
  - `light-1` — Editorial Rose & Graphite (Default)
  - `light-2` — Architectural Ink
  - `dark` — Graphite Dark
- **Bilingual & Multi-Currency:** Complete English (`LTR`) and Modern Standard Arabic (`RTL`) dictionaries in `src/i18n/`, plus dynamic `SAR` / `USD` / `AED` conversion (`src/utils/currency.js`).
- **DRF-Ready Service Layer (`src/api/`):** All catalog, product, search, compatible-supplies, and order endpoints simulate Django REST Framework paginated payloads (`{ count, next, previous, results }`) so swapping to live Axios/Fetch endpoints requires zero component refactoring.
- **Centralized Product Media (`src/data/mediaConfig.js`):** Keyed by product `sku` (`primaryImage` and `gallery`). SKUs with empty `primaryImage` render a minimalist architectural SKU specification frame (`MediaFrame`).

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```
