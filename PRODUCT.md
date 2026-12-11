# Product

<!-- impeccable:product-schema 1 -->

Facts below come from the redesign brief (2026-12-11), the code in this repository, `SECURITY.md`, the backend contract in Learnova-Api, and the production roadmap. Items marked *(inferred)* were derived from those sources rather than stated by the owner.

## Platform

web

## Users

- **Students** who buy and follow online courses, often in long study sessions, on phones and laptops. Their main job: resume the course they are taking and see how far they have come.
- **Instructors** who create and manage their own courses. Their main job: keep course content, status and students in order.
- **Administrators** who operate the platform. Their main job: review queues (course and instructor approvals), check users and payments, and act on what needs attention.
- **Visitors** evaluating Learnova before registering. Their main job: understand what they can learn and how it works, then create an account.

Primary market: Indonesia *(inferred: IDR prices, Midtrans payments, `lang="id"`)*. Interface copy is Bahasa Indonesia (owner delegated; chosen 2026-12-11).

## Product Purpose

Learnova is an online course platform (LMS) where students learn from instructor-made courses, instructors publish and manage courses, and admins run the marketplace. Success: learners return and finish courses; instructors can manage their teaching without friction.

## Positioning

Professional, practical skill courses (development, design, data, business, marketing) for Indonesian learners, with a calm, credible learning experience built for long sessions. No unique proprietary mechanism has been confirmed yet; do not invent one.

## Operating Context

- Students learn in sessions: pick up the next lesson, watch/read, mark progress.
- Instructors work on course lists, curricula, lessons and course status (DRAFT / PENDING / PUBLISHED).
- Admins review pending instructors (accounts start PENDING) and pending courses; payments are reconciled against Midtrans.

## Capabilities and Constraints

- Backend (Express + Prisma + PostgreSQL) provides: register (STUDENT or INSTRUCTOR; name 2–100 chars, email, password 8–72 UTF-8 bytes), login, forgot-password request, `/auth/me`, public course list/detail, scoped lesson access, instructor course creation, student checkout and a verified Midtrans webhook.
- Instructor registrations are created with status PENDING and cannot log in until an admin approves them.
- Payment is charged in IDR only, in whole rupiah, priced by the server. Other currencies may only be shown as indicative estimates.
- **Authentication is connected; data is not.** Login, registration and logout go through Server Actions, with the API token in an httpOnly cookie (`SECURITY.md`). Dashboards require the matching role, but their content is still labelled demo data and must never contain private records until real endpoints exist.
- Not available yet: course editing, uploads, quizzes, certificates, reviews, coupons, notifications, analytics, refund initiation, logout/refresh/email verification UI. Do not present them as working.

## Brand Commitments

- Name: **Learnova**. Keep the existing book mark and the blue/slate identity with restrained cyan.
- Voice: clear, warm, credible, plain Indonesian; no hype.

## Evidence on Hand

- `data/courses.ts`: six sample courses (titles, instructors, prices, ratings, student counts) — **demo content, not real records**.
- No real statistics, testimonials, partner logos, learner outcomes or photography exist. Do not fabricate them; sample data must be labeled as demo.

## Product Principles

1. Honesty over impression: show demo data as demo, unavailable features as unavailable, and never fake success.
2. The next learning step comes first: every student surface leads with "continue learning".
3. Calm density: dashboards show what an operator must act on, not decoration.
4. Security boundaries live in the backend; the UI never implies an authorization it cannot enforce.

## Accessibility & Inclusion

Target WCAG 2.1 AA (roadmap phase 24): visible focus, keyboard-operable navigation and dialogs, labelled forms with connected errors, 4.5:1 text contrast, reduced-motion support, usable at 375–1920px.
