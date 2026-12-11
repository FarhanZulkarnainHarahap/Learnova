# Learnova design system

Implementation reference for the Learnova web app. It is an original system written for Learnova. Product facts live in [PRODUCT.md](PRODUCT.md), security boundaries in [SECURITY.md](SECURITY.md).

**Direction: "meja belajar editorial"** (editorial study desk). The public pages read like a well-set course guide: a quiet blue-white paper ground, a serif display voice, generous margins, and a real lesson preview instead of decoration. The dashboards keep the same ink and blue but switch to a quiet operating mode: one sans family, fixed sizes, controlled density, and every panel answering "what do I do next?".

Reference reading (not copied): the Mintlify DESIGN.md informed the long-form reading measure and the restraint of the content column. The Linear DESIGN.md informed dashboard density, the second neutral layer for the sidebar, and status vocabulary. Neither brand's colours, type or components are used.

## 1. Colour

Contrast ratios below were computed with the WCAG 2.x relative-luminance formula.

All colours are CSS custom properties in `app/globals.css`, exposed to Tailwind through `@theme`. Components use the semantic names (`bg-surface`, `text-ink-muted`, `border-line`), never raw hex.

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `paper` | `#F6F8FC` | Public and auth page ground. A faint blue tint, deliberately not cream: warmth comes from the copy and the serif, not a beige surface. | n/a |
| `desk` | `#F3F5F8` | Dashboard page ground (neutral) | n/a |
| `surface` | `#FFFFFF` | Panels, inputs, tables | n/a |
| `surface-sunken` | `#EEF1F5` | Sidebar, table headers, inactive segments | n/a |
| `ink` | `#0F172A` | Headings, body text | 17.8:1 on surface, 16.8:1 on paper |
| `ink-muted` | `#475569` | Secondary text, labels | 7.6:1 on surface, 6.9:1 on desk |
| `ink-subtle` | `#5B6779` | Meta text ≥ 13px | 5.7:1 on surface, 5.1:1 on surface-sunken |
| `line` | `#E2E8F0` | Dividers, card borders | decorative |
| `line-strong` | `#CBD5E1` | Separators that carry structure | decorative |
| `control` | `#7E8BA0` | Borders of inputs, selects, toggles (WCAG 1.4.11) | 3.5:1 on surface, 3.2:1 on desk |
| `primary` | `#2563EB` | Primary buttons, current nav item, selection | white on it 5.2:1 |
| `primary-strong` | `#1D4ED8` | Primary hover/press, link text | 6.7:1 on surface, 6.3:1 on paper |
| `primary-soft` | `#EAF1FF` | Selected chip/row background | `primary-ink` on it 9.1:1 |
| `primary-ink` | `#1E3A8A` | Text on `primary-soft` | |
| `accent` | `#0891B2` | Cyan, used sparingly: progress fill end, the hero preview's "current lesson" mark. **Never small text.** | 3.7:1 (graphics only) |
| `accent-ink` | `#0E7490` | Cyan text when needed | 5.4:1 on surface |
| `night` | `#0F172A` | The single dark band (instructor section, footer) | |
| `night-ink-muted` | `#CBD5E1` | Secondary text on night | 12.0:1 |
| `success` / `success-soft` | `#047857` / `#E7F7F0` | Completed, published, paid | 5.5:1 on surface, 5.0:1 on soft |
| `warning` / `warning-soft` | `#B45309` / `#FEF5E6` | Pending, demo label, needs review | 5.0:1 on surface, 4.6:1 on soft |
| `danger` / `danger-soft` | `#B91C1C` / `#FDEDED` | Errors, failed, suspended | 6.5:1 on surface, 5.7:1 on soft |
| `focus` | `#2563EB`; on night `#7DD3FC` | Focus ring | 4.7–5.2:1 on light grounds, 10.7:1 on night |

Rules:
- Blue marks action and selection only, never decoration. One primary button per view.
- Status is never colour alone. Every badge carries a word, and status badges carry a dot glyph as well.
- No gradients on text, no glow, no glassmorphism. The only gradient is the progress fill (`primary` → `accent`), because it shows direction of progress.
- Secondary text on a coloured surface takes that surface's ink (`primary-ink`, `night-ink-muted`), never generic grey.

## 2. Typography

Two families, loaded with `next/font/google` (self-hosted at build, `display: swap`):

- **Plus Jakarta Sans**: UI, body and all dashboard text. A typeface drawn for Jakarta, so it fits the product's home market and reads well in Indonesian at small sizes. Impeccable flags it as a commonly used face; it stays because the local origin is a real reason, and the Newsreader display voice carries the distinctive character on public pages.
- **Newsreader**: display serif for public and auth headings, plus course titles in editorial lists. It is designed for long-form reading and gives the public pages their study-guide voice. Not used in dashboards (Operate surfaces stay one family).

| Role | Family / weight | Size / line-height | Tracking | Where |
| --- | --- | --- | --- | --- |
| `display` | Newsreader 500 | `clamp(2.5rem, 1.4rem + 3vw, 3.75rem)` / 1.05, max 15ch | -0.02em | Landing h1 only |
| `title-xl` | Newsreader 500 | `clamp(2rem, 1.5rem + 2vw, 2.75rem)` / 1.1 | -0.015em | Public h2, auth h1 |
| `title-lg` | Newsreader 500 | 1.5rem / 1.25 | -0.01em | Course titles in the catalogue |
| `page-title` | Jakarta 700 | 1.625rem / 1.25 | -0.02em | Dashboard h1 |
| `heading` | Jakarta 650 | 1.125rem / 1.4 | -0.01em | Panel headings |
| `subheading` | Jakarta 600 | 1rem / 1.45 | 0 | Row titles, h3 |
| `body-lg` | Jakarta 400 | 1.125rem / 1.7 | 0 | Hero and section lede |
| `body` | Jakarta 400 | 1rem / 1.65 | 0 | Default, all inputs (prevents iOS zoom) |
| `small` | Jakarta 500 | 0.875rem / 1.5 | 0 | Table cells, helper text, buttons |
| `caption` | Jakarta 600 | 0.8125rem / 1.4 | 0.01em | Badges, meta. Minimum size anywhere. |

- Prose measure: max 65ch (`max-w-prose-learn` = 40rem).
- Prices, counts, percentages and table numbers use `tabular-nums`.
- Headings use `text-wrap: balance`, body `text-wrap: pretty`.
- No kicker/eyebrow labels above headings. The heading itself says what the section is.
- Uppercase only for the `Demo` badge's dataset label. Nowhere else.

## 3. Space and layout

- Base unit 4px; use Tailwind's scale: 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24.
- More space above a heading than below it. Related items are grouped at 8–12px, groups separated by 24–32px, sections by 80–96px (public) or 24–32px (dashboard).
- Public container: `max-w-[76rem]` with `px-5 sm:px-8`. Left and right content edges are always equal.
- Dashboard content: `max-w-[80rem]`, sidebar 16rem on ≥ 1024px.
- Breakpoints checked: 375, 768, 1024, 1440, 1920. Layout changes structurally (sidebar collapses to a drawer, tables become stacked rows); type does not shrink in dashboards.
- z-index scale: header 30, drawer backdrop 40, drawer 50.

## 4. Shape and elevation

| Token | Value | Use |
| --- | --- | --- |
| `radius-sm` | 6px | Badges, progress bars, small chips |
| `radius-md` | 10px | Buttons, inputs, segmented controls |
| `radius-lg` | 14px | Panels and cards (tables take the panel's bottom corners) |
| `radius-xl` | 20px | The hero lesson-preview frame only |
| `radius-full` | 9999px | Avatars, filter chips, status dots |

| Elevation | Shadow | Use |
| --- | --- | --- |
| 0 | none, 1px `line` border | Default panels. Most surfaces. |
| 1 | `0 1px 2px rgb(15 23 42 / .05), 0 1px 1px rgb(15 23 42 / .03)` | Panels on `desk` that need separation |
| 2 | `0 12px 32px -12px rgb(15 23 42 / .22), 0 2px 6px rgb(15 23 42 / .06)` | Hero preview frame, drawer |

Shadows always have an offset and soft blur. No coloured halos and no one-sided accent bars on boxes.

## 5. Navigation

**Public header** (sticky, `paper` at 92% with a 1px bottom line once scrolled past 0; no blur):
logo · Kursus (`/#kursus`) · Cara belajar (`/#cara-belajar`) · Mengajar (`/#mengajar`) · currency select · Masuk · **Buat akun** (primary).
Below 768px: logo, **Buat akun**, and a menu button (`aria-expanded`, `aria-controls`) that opens the navigation drawer.

**Dashboard shell**: sidebar on ≥ 1024px (`surface-sunken`), drawer below. The sidebar lists only the sections that exist on the current page (anchor links), "Kembali ke beranda" and "Keluar" (a POST form to the logout Server Action). Each user sees only their own role's dashboard, so there is no role switcher. Features that do not exist are not in navigation; they appear once in an "Sedang disiapkan" note. The top bar shows the page title, the `Data demo` badge (content is still demo) and the signed-in user's name, role and email.

**Drawer** (shared `Drawer` component, used by both): native `<dialog>` opened with `showModal()`, so focus is trapped and the rest of the page is inert. Escape and the backdrop close it, focus returns to the trigger, and the first link receives focus on open. Slides in from the leading edge.

## 6. Components

All components live in `components/ui/` unless noted. Server Components by default; the ones marked *client* hold state.

- **Button** (`button.tsx`): variants `primary`, `secondary` (surface + `line-strong` border), `ghost`, `on-night`; sizes `md` (40px) and `lg` (48px). Renders `<Link>` when given `href`, otherwise `<button type="button">` unless `type` is passed. Hover changes colour in 120ms; press scales to 0.97 in 160ms. `disabled` buttons use `aria-disabled` styling at 55% opacity with `cursor: not-allowed` and are always paired with a visible reason (`UnavailableNote`).
- **Field** / **PasswordField** (`components/auth/`, client): visible `<label>`, optional hint, error text with `id` wired through `aria-describedby`, `aria-invalid` when invalid. 48px tall, 16px text, `control` border, focus = 2px `primary` ring. PasswordField adds a show/hide toggle button with an accessible name that changes ("Tampilkan kata sandi" / "Sembunyikan kata sandi") and `aria-pressed`.
- **Badge** (`badge.tsx`): tones `neutral`, `info`, `success`, `warning`, `danger`, `demo`. Caption type, `radius-sm`, soft background + ink colour, optional leading dot.
- **Panel** (`panel.tsx`): `surface`, 1px `line`, `radius-lg`, padding 20/24px, optional header row (heading + action). Panels never nest inside panels.
- **Segmented filter** (`segmented.tsx`, client): a radio group styled as a segmented control for local filters (status, category). Arrow keys move selection; it filters in place and announces the result count through a polite live region.
- **Tabs** (`tabs.tsx`, client): ARIA tabs pattern (roving tabindex, arrow keys, Home/End). Used only where panels are truly alternative views (admin review queue).
- **Data table** (`data-table.tsx`): a real `<table>` with `<caption>` from 768px; below 768px the same rows render as a stacked list with label/value pairs. Header row on `surface-sunken`, 14px cells, row dividers, numbers right-aligned and tabular. The table sits flush inside its Panel (bleeds to the panel edges with a top rule only) and is always the panel's last child, so there is never a box inside a box.
- **Progress** (`progress.tsx`): 6px bar, `surface-sunken` track, `primary → accent` fill, `role="progressbar"` with `aria-valuenow`/`aria-valuetext`, plus the percentage as visible text.
- **Notice** (`notice.tsx`): inline message box with icon, tone and optional title. `role="status"` for informational results, `role="alert"` for blocking errors.
- **EmptyState**: short sentence of what happened and one action that recovers ("Hapus filter").
- **UnavailableNote**: small `ink-subtle` line with an info icon: "Belum tersedia di versi pratinjau: …".
- **Price** (`components/currency/price.tsx`, client): formats an integer IDR amount in the selected currency (see §9).

## 7. States

| State | Treatment |
| --- | --- |
| Empty | EmptyState inside the panel; the filter controls stay visible. |
| Loading | Not used yet (no network data). When API integration lands, use skeleton rows with the final row height, never a centred spinner. |
| Disabled / unavailable | Muted control plus a visible reason. Never a silent dead button. |
| Error (form) | Field text in `danger` under the input, `aria-invalid`, focus moves to the first invalid field on submit. |
| Submitting | Auth forms validate locally first (no request when invalid), then the submit button is disabled with "Memproses…" and the form is `aria-busy`. |
| Server answer | API errors appear as a `danger` Notice under the button (focus moves to it) or, for a taken email, on the email field. The email and name are kept; the password is cleared. Instructor sign-up ends on a `success` Notice saying the account waits for admin approval. Success for login and student sign-up is the redirect to the dashboard. |
| Unavailable | If the API cannot be reached, dashboards show an error page with "Coba lagi" instead of any content. |
| Success | Only for things that truly happened locally (e.g. preference saved). |
| Demo data | `Data demo` badge (warning tone) at the top of every surface that shows sample data, plus a sentence explaining it. |

## 8. Icons, illustration and imagery

- One authored icon set (`components/ui-icon.tsx`), 24px grid, 1.8px stroke, round caps. Decorative icons are `aria-hidden`; icon-only buttons get an `aria-label`.
- No stock photography, no avatars of real people, no partner logos. Course "covers" are typographic: a category glyph on a tinted block.
- The hero visual is live HTML: a lesson-outline preview labelled "Contoh tampilan". It shows what the product does, not a mood.

## 9. Currency display

- The backend prices courses in whole rupiah and charges in IDR only.
- Users can choose IDR, USD, EUR, JPY or CNY (header select; saved in `localStorage` under `learnova.currency`). The server always renders IDR. After hydration the stored choice is applied.
- Non-IDR amounts are prefixed with `≈` and come from a static indicative rate table in `lib/currency.ts`. A note near prices states: "Kurs perkiraan statis, bukan kurs pasar. Pembayaran diproses dalam Rupiah."

## 10. Motion

| Token | Value | Use |
| --- | --- | --- |
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | Things arriving: drawer, hero items |
| `--ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | Things moving on screen |
| `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | Drawer slide |
| `--dur-fast` | 120ms | Colour/border hover |
| `--dur-base` | 180ms | Press, toggles, chip selection |
| `--dur-panel` | 280ms | Drawer in; out is 200ms |

- CSS handles hover, focus, press and the drawer. GSAP runs only in the landing hero, as one entrance sequence: the headline words (React Bits SplitText adaptation) and, 0.2s later, the lesson-preview timeline (frame, rows, progress fill). They animate different elements. Total ≤ 1.1s, starts immediately, never blocks input, never repeats.
- Only `transform` and `opacity` animate (the progress fill uses `scaleX`). CSS and GSAP never animate the same property on the same element.
- Dashboards have no entrance choreography. They load straight into the task.
- No scroll-triggered reveals, no scroll hijacking, no WebGL.
- `prefers-reduced-motion: reduce`: GSAP's `matchMedia` skips the timeline and shows the final state; CSS transitions on transform are removed, and colour changes stay instant. Content is fully visible without JavaScript. The hero headline is hidden for at most 1.2s while waiting for the split, and a CSS fail-safe reveals it if scripts never run.

## 11. Copy

- Bahasa Indonesia, plain and warm. Use "Anda". Buttons are verb + object ("Buat akun", "Hapus filter").
- Never claim outcomes, ratings, student totals or partners on public pages. Sample numbers live only in demo-labelled dashboards.
- Errors say what is wrong and how to fix it ("Kata sandi minimal 8 karakter.").
