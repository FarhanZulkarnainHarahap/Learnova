# Animation audit — Learnova redesign

Method: `emil:improve-animations` (Emil Kowalski audit playbook), standard effort, on branch `redesign/learnova-ui`.

## Recon

- Stack: Next.js 16.5 App Router, React 19, Tailwind CSS 4, GSAP 3.15 + `@gsap/react` (`useGSAP`), SplitText plugin.
- Motion lives in: `app/globals.css` (tokens `--ease-out`, `--ease-in-out`, `--ease-drawer`, `--dur-fast` 120ms, `--dur-base` 180ms, `--dur-panel` 280ms; `press` utility; `dialog.drawer`; `[data-motion-pending]` fail-safe), `components/motion/split-heading.tsx`, `components/landing/hero-preview-motion.tsx`, `transition-colors` on controls.
- Personality: calm, professional study tool. Dashboards crisp; one entrance moment on the landing hero.
- Frequency: tabs, segmented filters, table rows, nav links (tens/day: colour only); drawers (occasional); hero entrance (once per visit).

## Findings

| # | Severity | Category | Location | Finding | Fix | Status |
|---|---|---|---|---|---|---|
| 1 | MEDIUM | Interruptibility | `components/motion/split-heading.tsx`, `components/landing/hero-preview-motion.tsx` | When fonts or hydration arrive after the 1.2s CSS fail-safe has revealed the content, GSAP hides it again and replays the entrance: a visible flash. | Before animating, if the element still has `data-motion-pending` but its computed `visibility` is already `visible`, the fail-safe has run: remove the attribute and skip the entrance. | Fixed |
| 2 | LOW | Easing & duration | `app/globals.css` `@utility press` | Press scale transition 180ms; budget for press feedback is 100–160ms. | Transform duration `var(--dur-fast)` (120ms) with `--ease-out`. | Fixed |
| 3 | LOW | Accessibility | `app/globals.css` reduced-motion block | Reduced motion removed every drawer transition. Reduced should be gentler, not zero. | Under reduce: no slide (`transform: none`), 150ms opacity fade on the panel, keep the backdrop colour fade. | Fixed |

Cleared: `power*` eases in the one-time hero sequence (documented in DESIGN.md §10); `hover:` motion (Tailwind 4 gates it to `(hover: hover)`); drawer asymmetry (close 200ms < open 280ms, correct); tabs/segmented/table rows animate colour only (correct for their frequency); no `transition: all`, no `scale(0)`, no `ease-in`.

Missed opportunities: none worth adding. Filtering results is high-frequency and should stay instant.

## Known trade-off (not a finding)

The hero `h1` is hidden until its entrance starts (at most 1.2s, then the CSS fail-safe shows it). This can delay Largest Contentful Paint by up to that window. No Lighthouse run was made to measure it.
