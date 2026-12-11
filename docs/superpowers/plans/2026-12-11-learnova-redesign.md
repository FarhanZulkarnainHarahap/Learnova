# Learnova UI Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the visual system and UX of the seven existing routes with the "meja belajar editorial" direction while keeping every claim and control honest.

**Architecture:** Server Components by default. Small client islands only for state: currency preference, mobile drawers, auth form validation, local dataset filters/tabs, and the landing hero animation. Demo datasets are typed modules in `data/`. No backend calls (auth integration is gated by `SECURITY.md`).

**Tech Stack:** Next.js 16.5 App Router, React 19.2, TypeScript strict, Tailwind CSS 4 (`@theme` tokens), `next/font/google` (Plus Jakarta Sans, Newsreader), GSAP + `@gsap/react` (one hero timeline), one adapted React Bits component (SplitText), Playwright for tests and screenshots.

**Spec:** [DESIGN.md](../../../DESIGN.md), [PRODUCT.md](../../../PRODUCT.md), and the owner's brief of 2026-12-11 (decisions recorded below).

## Decisions from the conversation

- Direction "Editorial study desk" approved by the owner.
- Owner request: a currency setting for IDR, USD, EUR, JPY and CNY. Implemented as indicative display only (DESIGN.md §9).
- UI language: Bahasa Indonesia (owner delegated the choice; `lang="id"` kept).
- Auth stays unconnected: local validation plus an honest "not sent" notice. Instructor "expertise" field removed (backend schema is strict and has no such field).
- Approaches considered for currency persistence: (a) cookie read on the server, which makes every page dynamic; (b) `localStorage` + `useSyncExternalStore` with an IDR server snapshot (chosen: keeps pages static, no hydration error, at worst a one-frame swap for non-IDR users); (c) URL parameter, rejected because it is lost on navigation.

## Global Constraints

- Do not push, deploy, or modify `../api`.
- No fabricated statistics, testimonials, partner logos or outcome claims; demo data carries the `Data demo` badge.
- Every new control has real behaviour or a visible "belum tersedia" reason.
- Animate only `transform`/`opacity`; honour `prefers-reduced-motion`; no GSAP on dashboards.
- Contrast ≥ 4.5:1 for text, ≥ 3:1 for control borders (`control` token `#7E8BA0`).
- Gates: `npm run lint`, `npm run typecheck`, `npm run build`, `npm audit`, `npm test`.

## Review Focus

1. A visitor with JavaScript disabled or a failed GSAP load must still read the hero headline (CSS fail-safe ≤ 1.2s). Test: hero h1 visible with JS disabled.
2. A stored currency value that is not in the list (tampered `localStorage`) must fall back to IDR, not crash. Test in `currency.spec.ts`.
3. Password containing multibyte characters over 72 UTF-8 bytes must be rejected even if under 72 characters (mirrors backend). Test in `validation.spec.ts`.
4. Search with no matches must show an empty state with a working "Hapus filter" button, and the count must be announced. Test in `landing.spec.ts`.
5. Drawer closed by Escape returns focus to its trigger. Test in `navigation.spec.ts`.

---

### Task 1: Tooling, tokens, fonts and baseline screenshots

**Files:** Modify `package.json`, `app/globals.css`, `app/layout.tsx`; Create `playwright.config.ts`, `tests/visual/screenshots.spec.ts`.

- [ ] Install `@playwright/test` (dev) and `gsap`, `@gsap/react`. Add scripts `"test": "playwright test --project=unit --project=e2e"` and `"screenshots": "playwright test --project=visual"`.
- [ ] Capture "before" screenshots of all 7 routes at 375/768/1024/1440/1920 into `docs/screenshots/before/` (from the baseline commit build).
- [ ] Replace `globals.css` with the DESIGN.md tokens in `@theme`, base styles (selection, caret, focus-visible ring, `tabular-nums` utility, reduced-motion rules, hero fail-safe keyframes) and remove `.section-*` classes.
- [ ] `layout.tsx`: load Plus Jakarta Sans (`--font-sans`) and Newsreader (`--font-display`), keep `lang="id"`, add skip link target support and `metadata` in Indonesian.

### Task 2: Currency

**Files:** Create `lib/currency.ts`, `components/currency/currency-store.ts`, `components/currency/price.tsx`, `components/currency/currency-select.tsx`; Test `tests/unit/currency.spec.ts`.

**Interfaces (produces):**
- `type CurrencyCode = "IDR" | "USD" | "EUR" | "JPY" | "CNY"`; `CURRENCIES: readonly CurrencyCode[]`
- `IDR_PER_UNIT: Record<CurrencyCode, number>` (IDR 1, USD 16000, EUR 18500, JPY 105, CNY 2250)
- `isCurrencyCode(value: unknown): value is CurrencyCode`
- `formatPrice(idr: number, currency: CurrencyCode): string` — IDR exact via `Intl.NumberFormat("id-ID", {style:"currency", currency:"IDR", maximumFractionDigits:0})`; others `"≈ " + Intl(... "id-ID", currency, JPY 0 decimals, others 2)`
- `useCurrency(): [CurrencyCode, (c: CurrencyCode) => void]` (client; server snapshot `"IDR"`)
- `<Price idr={number} />`, `<CurrencySelect id={string} />`

- [ ] Tests: `formatPrice(299000,"IDR")` contains `Rp` and `299.000`; `formatPrice(160000,"USD")` starts with `≈` and contains `10,00`; JPY has no decimals; `isCurrencyCode("XYZ") === false`.
- [ ] Implement, run, pass.

### Task 3: UI primitives

**Files:** Create `components/ui/{button,badge,panel,notice,progress,drawer,segmented,tabs,data-table,unavailable-note}.tsx`; Modify `components/ui-icon.tsx` (add `info`, `alert`, `x`, `eye`, `eye-off`, `filter`, `external`, `logout`, `circle-check`).

**Interfaces:** `Button({variant?, size?, href?, ...})`, `Badge({tone, dot?, children})`, `Panel({title?, action?, children, id?})`, `Notice({tone, title?, children, live?: "status"|"alert"})`, `Progress({value, label})`, `Drawer({open, onClose, labelledBy, side?, children})` (client, `<dialog>`), `Segmented<T extends string>({label, options: {value:T,label:string,count?:number}[], value, onChange})`, `Tabs({label, tabs: {id,label,panel:ReactNode}[]})`, `DataTable<Row>({caption, columns: {key, header, cell:(r)=>ReactNode, align?}[], rows, rowKey, empty})`.

### Task 4: Public header, mobile navigation, footer

**Files:** Rewrite `components/site-header.tsx` (server, exports `Logo`, `SiteHeader`), create `components/site-nav-drawer.tsx` (client), rewrite `components/site-footer.tsx`; Test `tests/e2e/navigation.spec.ts`.

- [ ] Tests at 375px: menu button has `aria-expanded="false"`; click opens dialog with links; Escape closes and focus returns to the button. At 1440px the desktop nav links are visible. Footer contains no `href="#"`.

### Task 5: Landing page

**Files:** Rewrite `app/page.tsx`, `data/courses.ts` (prices as integers, no fake badges/ratings on public view); Create `components/landing/{hero,hero-preview,hero-motion,course-catalog,learning-flow,teach-band}.tsx`, `components/motion/split-heading.tsx` (adapted React Bits SplitText, MIT + Commons Clause notice kept); Test `tests/e2e/landing.spec.ts`.

- [ ] Tests: search "python" shows 1 course and the live count says "1 kursus"; category "Desain" filters; nonsense query shows empty state and "Hapus filter" restores 6; currency select to USD changes catalogue prices to start with "≈"; hero h1 visible with JS disabled (separate context `javaScriptEnabled: false`).

### Task 6: Authentication pages

**Files:** Rewrite `app/auth/[mode]/page.tsx` (server; unknown mode → `notFound()`; `generateStaticParams` for the three modes); Create `lib/auth-validation.ts`, `components/auth/{auth-form,field,password-field}.tsx`; Test `tests/unit/validation.spec.ts`, `tests/e2e/auth.spec.ts`.

**Interfaces:** `validateAuth(mode: "login"|"register"|"register-instructor", values: {name?:string;email:string;password:string}): Partial<Record<"name"|"email"|"password", string>>` with messages in Indonesian; rules mirror `api/src/controllers/auth.controller.ts`.

- [ ] Tests: empty submit shows errors linked by `aria-describedby` and focuses email (login) / name (register); toggle switches input type and button name; valid submit shows the "tidak dikirim" status and the URL has no query string; `"é".repeat(37)` (74 bytes) fails password rule.

### Task 7–9: Dashboard shell and three dashboards

**Files:** Rewrite `components/dashboard-shell.tsx`, create `components/dashboard/{dashboard-nav-drawer,student-courses,lecture-courses,admin-queue,admin-payments}.tsx`, `data/demo-dashboard.ts`; rewrite `components/dashboard-views.tsx` (server, composes sections); pages under `app/dashboard/*` keep their routes and add `metadata` with `robots: { index: false }`.

- [ ] Student: continue-learning panel first, course list with Segmented filter (Semua / Berjalan / Selesai), short summary, "Sedang disiapkan" note. Test: filter "Selesai" shows only completed rows.
- [ ] Instructor: course table with search + status filter (Terbit / Draf / Menunggu tinjauan), teaching to-dos. Test: status "Draf" filter.
- [ ] Admin: "Perlu tindakan" counts, Tabs (Instruktur / Kursus) review queue, payments table with status filter mirroring backend states, users table. Test: arrow keys move between tabs; payment filter "Gagal".
- [ ] All: `Data demo` badge visible; 375px has no horizontal overflow (test `document.documentElement.scrollWidth <= innerWidth`).

### Task 10: Review, hardening, verification, docs

- [ ] Impeccable critique + audit (read playbooks; run its `detect` if available), Emil animation review; fix findings.
- [ ] Run all gates, after-screenshots, reduced-motion screenshot, console/hydration check in Playwright.
- [ ] Update `README.md`, `SECURITY.md` scope sentence; commit on `redesign/learnova-ui` (no push).
