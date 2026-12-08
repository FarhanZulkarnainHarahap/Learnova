> Phase 1 security update: dependencies and CI are updated. These pages still display public demo data; authentication and LMS integration remain unfinished. Read [SECURITY.md](SECURITY.md) and the [Phase 1 roadmap](https://github.com/FarhanZulkarnainHarahap/Learnova-Api/blob/main/LEARNOVA_PRODUCTION_ROADMAP.md) before deployment.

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

**Learnova Web** is the frontend for a modern learning platform where students can learn courses, instructors can manage course content, and admins can control platform operations.

The current web structure is intentionally focused:

```txt
app/
  auth/[mode]/page.tsx
  dashboard/admin/page.tsx
  dashboard/lecture/page.tsx
  dashboard/student/page.tsx
  page.tsx
  layout.tsx
  globals.css
components/
data/
```

## Animated Experience

```txt
Student Journey       Login -> Dashboard -> Continue Learning -> Quiz -> Certificate
Instructor Studio    Login -> Course Studio -> Lessons -> Students -> Revenue
Admin Console        Login -> Users -> Courses -> Approvals -> Payments -> Analytics
```

## Features

- Landing page with Learnova branding and course highlights
- Authentication pages for login, student registration, and instructor application
- Student dashboard with progress, learning cards, certificates, payments, and wishlist menu
- Lecture dashboard with course studio, curriculum, lessons, students, reviews, revenue, and coupon menu
- Admin dashboard with command center, users, instructors, approvals, categories, payments, analytics, and notifications
- Role-specific dashboard layouts and navigation
- Responsive UI using the Learnova color palette

## Color Palette

| Usage | Color |
| --- | --- |
| Navbar / Dark surface | `#0F172A` |
| Course card dark | `#1E293B` |
| Primary button | `#2563EB` |
| Success badge | `#10B981` |
| Progress gradient | `#2563EB -> #38BDF8` |
| Muted text | `#64748B` |
| Background | `#F8FAFC` |

## Getting Started

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
npm run start
```

## Routes

| Route | Description |
| --- | --- |
| `/` | Public landing page |
| `/auth/login` | Login page |
| `/auth/register` | Student registration |
| `/auth/register-instructor` | Instructor application |
| `/dashboard/student` | Student learning dashboard |
| `/dashboard/lecture` | Instructor dashboard |
| `/dashboard/admin` | Admin dashboard |

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=110&section=footer&color=0:38BDF8,100:2563EB" alt="Animated footer" />
</p>
