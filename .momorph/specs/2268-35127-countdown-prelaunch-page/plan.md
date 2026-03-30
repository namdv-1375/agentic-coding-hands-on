# Implementation Plan: Countdown Prelaunch Page

**Frame**: `2268:35127-countdown-prelaunch-page`
**Date**: 2026-03-17
**Spec**: `specs/2268-35127-countdown-prelaunch-page/spec.md`

---

## Summary

Build a fullscreen countdown prelaunch page that displays a realtime LED-style countdown timer (Days, Hours, Minutes) before the SAA 2025 event. The page is standalone (no header/footer/nav), uses glass-morphism digit cards with "Digital Numbers" font, and auto-redirects to the homepage when the countdown expires. The route `/countdown` will be public (no auth required), with middleware logic to redirect users there before the event starts.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15.x (App Router)
**Primary Dependencies**: React 19.x, Tailwind CSS 4.x, next/image, next/font
**Database**: N/A (no data persistence needed)
**Testing**: Vitest (unit/component), Playwright (E2E optional)
**State Management**: React useState + useEffect (local only)
**API Style**: N/A (client-side countdown calculation from env var)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (I. Clean Code)
- [x] Uses approved libraries and patterns (VI. Next.js + Cloudflare + Supabase)
- [x] Adheres to folder structure guidelines (II. Organized Source Structure)
- [x] Meets security requirements (V. OWASP — no user input, public page)
- [x] Follows testing standards (III. Test-First TDD)

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| New font "Digital Numbers" (local file) | Required by Figma design for LED 7-segment effect. Not available in next/font/google. | Using Montserrat for digits — rejected because it doesn't match the design intent |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based under `src/components/countdown/`
  - `CountdownTimer` — main client component with timer logic
  - `CountdownUnit` — displays one time unit (2 digit cards + label)
  - `DigitCard` — individual glass-morphism digit card
- **Styling Strategy**: Tailwind CSS utilities with mobile-first responsive classes. Design tokens from `design-style.md` applied via arbitrary values (`[77px]`, `[#FFEA9E]`, etc.)
- **Data Fetching**: None — countdown calculates from `NEXT_PUBLIC_EVENT_DATETIME` env var (already used by homepage)
- **Server vs Client split**:
  - `page.tsx` — Server Component (renders static layout: background, gradient, title)
  - `CountdownTimer` — Client Component (`"use client"` for setInterval)

### Routing & Middleware

- **Route**: `src/app/countdown/page.tsx` (top-level, not in route groups)
- **Middleware update**: Add `"/countdown"` to `PUBLIC_ROUTES` in `src/middleware.ts` so unauthenticated users can access
- **Prelaunch redirect logic** (detailed):

  **Execution order** — Prelaunch checks MUST run BEFORE the auth check in middleware. Otherwise, unauthenticated users visiting `/` get redirected to `/login` instead of `/countdown`, breaking the prelaunch experience.

  **Two-way redirect logic**:
  ```
  const eventDate = new Date(process.env.NEXT_PUBLIC_EVENT_DATETIME)
  const isPrelaunch = new Date() < eventDate

  // 1. Before event: "/" → "/countdown" (skip auth, show countdown)
  if (isPrelaunch && pathname === "/") → redirect to "/countdown"

  // 2. After event: "/countdown" → "/" (countdown page no longer relevant)
  if (!isPrelaunch && pathname === "/countdown") → redirect to "/"
  ```

  **Scope**: Only redirect the root path `/` to `/countdown`. Do NOT redirect `/login`, `/api/*`, or other routes. Users must still be able to log in during prelaunch (for admin access, etc.).

### Font Strategy

- **"Digital Numbers" font**: Load as local font file via `next/font/local` in the countdown layout or page
- **Fallback**: `monospace` (per spec TR-007)
- **Montserrat**: Already loaded in root layout as `--font-montserrat` — reuse via CSS variable

### Reuse from Existing Codebase

| Existing Asset | Path | Reuse? |
|---|---|---|
| Background image | `public/images/bg-keyvisual.webp` | Yes — same artwork |
| `NEXT_PUBLIC_EVENT_DATETIME` env var | `.env.development` | Yes — same target datetime |
| Error page pattern | `src/app/error.tsx` | Yes — copy and adapt styling |
| Loading page pattern | `src/app/loading.tsx` | Yes — simplified dark skeleton |
| Montserrat font | `src/app/layout.tsx` | Yes — already available as CSS var |
| Homepage `CountdownDigit` | `src/components/homepage/countdown-digit.tsx` | **No** — different dimensions and font |
| Homepage `Countdown` | `src/components/homepage/countdown.tsx` | **Partial** — reuse `calculateTimeLeft()` logic pattern |

### Integration Points

- **Middleware** (`src/middleware.ts`): Add `/countdown` to public routes + prelaunch redirect logic
- **Root layout** (`src/app/layout.tsx`): No changes needed — Montserrat already loaded
- **Environment**: Reuse `NEXT_PUBLIC_EVENT_DATETIME` — no new env vars needed

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/2268-35127-countdown-prelaunch-page/
├── spec.md              # Feature specification
├── design-style.md      # Design tokens & visual specs
├── plan.md              # This file
├── tasks.md             # Task breakdown (next step)
└── assets/
    └── frame.png        # Figma screenshot reference
```

### Source Code (affected areas)

```text
# New Files
src/
├── app/countdown/
│   ├── page.tsx              # Server Component — page layout (bg, gradient, title, timer)
│   ├── error.tsx             # Error boundary (dark theme)
│   └── loading.tsx           # Loading skeleton (dark theme)
├── components/countdown/
│   ├── countdown-timer.tsx   # Client Component — timer logic + unit composition
│   ├── countdown-unit.tsx    # Single time unit (digit pair + label)
│   └── digit-card.tsx        # Glass-morphism digit card
public/
└── fonts/
    └── DigitalNumbers-Regular.ttf  # Local font file (or .woff2)

# Modified Files
src/
├── middleware.ts              # Add /countdown to PUBLIC_ROUTES + prelaunch redirect

# Test Files
src/__tests__/
├── countdown/
│   ├── countdown-timer.test.tsx   # Timer logic, tick behavior, expiry redirect
│   ├── countdown-unit.test.tsx    # Digit display, label rendering
│   ├── digit-card.test.tsx        # Visual rendering, accessibility
│   └── countdown-page.test.tsx    # Full page integration
├── middleware-prelaunch.test.ts   # Prelaunch redirect logic (pre/post event, scope)
```

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| None | - | No new dependencies needed |

> **Note on font file**: "Digital Numbers" font must be sourced as a `.ttf` or `.woff2` file and placed in `public/fonts/`. This is a static asset (not an npm package). `next/font/local` will reference it via relative path from the calling file. A suitable open-source alternative: "Digital-7" or "DSEG" (LED segment fonts).

---

## Implementation Strategy

### Phase 0: Asset Preparation
- Source "Digital Numbers" (or equivalent LED 7-segment) font file → `public/fonts/DigitalNumbers-Regular.ttf`
- Verify `public/images/bg-keyvisual.webp` exists and is accessible
- Download any additional media from Figma frame using `get_media_files`

### Phase 1: Foundation (Types + Font + Route Setup)
1. Create font loader using `next/font/local` for Digital Numbers
2. Create route structure: `src/app/countdown/page.tsx`, `error.tsx`, `loading.tsx`
3. Update `src/middleware.ts`:
   - Add `"/countdown"` to `PUBLIC_ROUTES`
   - Add prelaunch two-way redirect BEFORE auth check (see Architecture > Routing & Middleware for full logic):
     - Pre-event: `/` → `/countdown`
     - Post-event: `/countdown` → `/`
   - Test: middleware redirect logic for pre-event, post-event, and non-root paths

### Phase 2: Core Components (US1 — P1)
4. **`DigitCard`** — Glass-morphism card with design tokens
   - Test: renders digit, applies correct styles, accessible
5. **`CountdownUnit`** — Composes 2 DigitCards + label
   - Test: splits value into tens/ones, displays label
6. **`CountdownTimer`** — Client component with countdown logic
   - Test: calculates time remaining, ticks every second, handles expiry → redirect
7. **`page.tsx`** — Server component assembling full page
   - Test: renders background, gradient, title, timer

### Phase 3: Responsive + Polish (US2 — P2)
8. Apply responsive Tailwind classes (mobile-first):
   - Base: mobile styles (48x77px cards, 20px title, 24px unit gap, 8px digit gap)
   - `md:` — tablet (60x96px cards, 28px title, 40px unit gap)
   - `lg:` — desktop (77x123px cards, 36px title, 60px unit gap, 21px digit gap)
9. Add animations:
   - Page fade-in on load (CSS `animate-fadeIn`)
   - Digit crossfade on value change (300ms transition)
10. Accessibility audit:
    - `role="timer"`, `aria-live="polite"` on timer
    - `aria-hidden="true"` on background image
    - `h1` for title

### Phase 4: Edge Cases + Error Handling
11. Handle expired countdown (redirect to `/`)
12. Handle missing/invalid `NEXT_PUBLIC_EVENT_DATETIME` (show zeros + error)
13. Font fallback (monospace if Digital Numbers fails)
14. `loading.tsx` — dark skeleton matching page layout
15. `error.tsx` — dark error card with retry

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| "Digital Numbers" font not freely available | Medium | High | Use open-source alternative (Digital-7, DSEG) or host the font locally |
| Cloudflare Workers doesn't support `next/font/local` | Low | High | Fallback: load font via CSS `@font-face` in globals.css |
| Middleware prelaunch redirect creates loop | Low | High | Two-way guard: pre-event only `/` → `/countdown`; post-event only `/countdown` → `/`; never self-redirect |
| Middleware ordering breaks auth flow | Medium | High | Prelaunch check MUST execute before auth check; test both orderings |
| `NEXT_PUBLIC_EVENT_DATETIME` not set | Low | Medium | Default to showing zeros; document env var requirement |

### Estimated Complexity

- **Frontend**: Medium (glass-morphism effects, responsive, font loading)
- **Backend**: Low (no API, just middleware update)
- **Testing**: Medium (timer mocking, responsive testing)

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: CountdownTimer → CountdownUnit → DigitCard composition
- [x] **External dependencies**: Environment variable (NEXT_PUBLIC_EVENT_DATETIME)
- [ ] **Data layer**: N/A
- [x] **User workflows**: Visit page → see countdown → timer ticks → countdown expires → redirect

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Timer tick updates digits; expiry triggers redirect |
| Service ↔ Service | No | N/A |
| App ↔ External API | No | N/A |
| App ↔ Data Layer | No | N/A |
| Cross-platform | Yes | Mobile/tablet/desktop responsive rendering |

### Test Environment

- **Environment type**: Local (Vitest + jsdom)
- **Test data strategy**: Mock `Date.now()` and `NEXT_PUBLIC_EVENT_DATETIME` env var
- **Isolation approach**: Fresh state per test; vi.useFakeTimers() for time control

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Date/Time | Mock (vi.useFakeTimers) | Control countdown values precisely |
| next/navigation (router.push) | Mock | Verify redirect on expiry |
| next/image | Default jest transform | Not critical to test |
| Environment variables | Direct assignment | `process.env.NEXT_PUBLIC_EVENT_DATETIME` |

### Test Scenarios Outline

1. **Happy Path**
   - [x] Page renders with correct background, gradient overlay, and title
   - [x] Countdown displays correct days/hours/minutes from target datetime
   - [x] Timer ticks: after 60 seconds, minutes value decreases by 1
   - [x] Two-digit zero-padded format (e.g., "05" not "5")

2. **Error Handling**
   - [x] Missing NEXT_PUBLIC_EVENT_DATETIME → shows 00:00:00
   - [x] Error boundary renders with retry button

3. **Edge Cases**
   - [x] Countdown already expired → immediate redirect to "/"
   - [x] Countdown reaches 0 during viewing → redirect triggers
   - [x] Hours rollover: 01:00 → 00:59 (minutes reset, hours decrement)
   - [x] Days rollover: 01:00:00 → 00:23:59

4. **Middleware (prelaunch redirect)**
   - [x] Pre-event: GET `/` → 302 redirect to `/countdown`
   - [x] Post-event: GET `/countdown` → 302 redirect to `/`
   - [x] Pre-event: GET `/login` → no redirect (auth routes unaffected)
   - [x] Pre-event: GET `/api/auth/callback` → no redirect (API routes unaffected)
   - [x] Prelaunch check runs BEFORE auth check (unauthenticated user sees countdown, not login)

### Tooling & Framework

- **Test framework**: Vitest + React Testing Library
- **Supporting tools**: `vi.useFakeTimers()`, `@testing-library/user-event`
- **CI integration**: `yarn test` in PR pipeline

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| Timer calculation logic | 95%+ | High |
| Component rendering | 85%+ | High |
| Responsive layouts | Manual QA | Medium |
| Animations | Manual QA | Low |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved
- [x] Codebase research completed (see above)
- [ ] "Digital Numbers" font file sourced and placed in `public/fonts/`
- [x] `NEXT_PUBLIC_EVENT_DATETIME` env var available (already used by homepage)

### External Dependencies

- LED font file: "Digital Numbers", "Digital-7", or "DSEG" (open-source) — must be sourced manually
- `public/images/bg-keyvisual.webp` — confirmed available

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Source** the Digital Numbers font file before starting Phase 2
4. **Begin** implementation following TDD: test → implement → refactor

---

## Notes

- This page does NOT require Supabase Auth. It is a public page shown to all visitors before the event. However, the middleware update must carefully handle the interaction with existing auth flows.
- The prelaunch redirect in middleware should be time-based: `if (new Date() < new Date(process.env.NEXT_PUBLIC_EVENT_DATETIME))` → redirect `/` to `/countdown`. After the event starts, `/countdown` itself should redirect to `/`.
- The existing homepage `Countdown` component uses different styling (Montserrat for digits, smaller cards) so we create new components. However, the `calculateTimeLeft()` logic pattern can be reused.
- Timer precision: spec says "at minimum every 60 seconds" but recommends setInterval at 1-second intervals for smoother UX when the minute changes. Plan uses 1-second interval.
- Content area uses `min-h-screen` + flex centering, NOT the Figma `position: absolute` approach, for better responsive behavior.
- Font file placed in `public/fonts/` (not `src/fonts/`) to comply with constitution II — no new top-level directories under `src/`. The `public/` directory is the standard Next.js location for static assets.
