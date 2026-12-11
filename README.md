> Phase 1 security update: dependencies and CI are updated. The UI has been redesigned and login is connected to the API, but dashboard content is still demo data; authentication and LMS integration remain unfinished. Read [SECURITY.md](SECURITY.md) and the [Phase 1 roadmap](https://github.com/FarhanZulkarnainHarahap/Learnova-Api/blob/main/LEARNOVA_PRODUCTION_ROADMAP.md) before deployment.

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=180&color=0:2563EB,100:38BDF8&text=Learnova%20Web&fontColor=FFFFFF&fontSize=46&fontAlignY=35&desc=Learning%20Platform%20UI%20with%20Role-Based%20Dashboards&descAlignY=58&animation=fadeIn" alt="Learnova Web animated header" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Inter&weight=700&size=24&duration=2500&pause=900&color=2563EB&center=true&vCenter=true&width=720&lines=Modern+Course+Platform;Student+Dashboard+Experience;Instructor+Studio+Interface;Admin+Console+for+LMS+Management" alt="Animated typing preview" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.5.0-0F172A?style=for-the-badge&logo=nextdotjs" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.2.4-2563EB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=0F172A" alt="Tailwind CSS" />
</p>

## Overview

**Learnova Web** is the frontend for a learning platform: students follow courses, instructors manage course content, and admins handle reviews, payments and users.

**Status: preview.** Login, registration and logout are connected to Learnova-Api (session in an httpOnly cookie, see [SECURITY.md](SECURITY.md)). Dashboards require a signed-in user of the matching role, but their content is still labelled demo data. Enrollment, payments and the lesson player are not connected yet.

```txt
app/
  page.tsx                 landing page
  auth/[mode]/page.tsx     login, register, register-instructor
  dashboard/{student,lecture,admin}/page.tsx
  layout.tsx, globals.css  fonts, tokens, motion rules
components/
  auth/actions.ts          Server Actions: login, register, logout
  ui/                      button, badge, panel, notice, progress, drawer, segmented, tabs, data-table, empty-state
  landing/ auth/ dashboard/ currency/ motion/
data/                      demo courses and demo dashboard records
lib/                       currency formatting, form validation
lib/server/                API client and session (server-only)
```

## Design

The visual system ("meja belajar editorial") is documented in [DESIGN.md](DESIGN.md): colour tokens with measured contrast, type scale (Newsreader display, Plus Jakarta Sans UI), spacing, components, states, and motion rules. Product context is in [PRODUCT.md](PRODUCT.md).

- Public pages: editorial layout, a real lesson-outline preview, a searchable demo catalogue, a numbered learning flow.
- Dashboards: sidebar navigation (drawer under 1024px), one primary task per role, tables that become stacked lists on small screens.
- Currency: prices can be shown in IDR, USD, EUR, JPY or CNY. Non-IDR amounts are estimates from a fixed rate table in `lib/currency.ts`; payment is always processed in Rupiah.
- Motion: GSAP runs one hero entrance (headline words and lesson preview); everything else is CSS. `prefers-reduced-motion` is respected and content stays visible without JavaScript.

## What is demo or not yet connected

| Area | State |
| --- | --- |
| Login, registration, logout | **Connected** to the API through Server Actions |
| Course catalogue | Six demo courses; search and filters run locally |
| Dashboards | Require a session of the right role; content is demo records (example.com emails), `noindex` |
| Continue lesson, create course | Disabled, with the reason shown |
| Admin approve/reject | Not offered: the API has no moderation endpoint |
| Exchange rates | Static estimates, not market rates |

## Getting Started

```bash
npm ci
cp .env.example .env.local   # set LEARNOVA_API_URL (and LEARNOVA_WEB_KEY)
npm run dev
```

Login needs Learnova-Api running at `LEARNOVA_API_URL`.

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
npm run start
npm test             # Playwright unit + e2e (starts a stub API on 4199 and `next start` on 3100; run `npm run build` first)
npm run test:unit    # unit tests only, no server
npm run screenshots  # 7 routes x 5 widths into docs/screenshots/after
```

Playwright needs its Chromium (`npx playwright install chromium`) and the system libraries it depends on (`npx playwright install-deps`, requires sudo).

## Routes

| Route | Description |
| --- | --- |
| `/` | Landing page and demo catalogue |
| `/auth/login` | Login |
| `/auth/register` | Student registration (signs in on success) |
| `/auth/register-instructor` | Instructor registration (account waits for admin approval) |
| `/dashboard/student` | Student dashboard (students only; demo content) |
| `/dashboard/lecture` | Instructor dashboard (instructors only; demo content) |
| `/dashboard/admin` | Admin console (admins only; demo content) |

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=110&section=footer&color=0:38BDF8,100:2563EB" alt="Animated footer" />
</p>
