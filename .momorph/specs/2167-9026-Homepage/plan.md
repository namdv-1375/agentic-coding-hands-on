# Implementation Plan: Homepage

**Frame**: `2167:9026-Homepage`
**Date**: 2026-03-12
**Spec**: `specs/2167-9026-Homepage/spec.md`

---

## Summary

Implement the Homepage for SAA 2025 — the main landing page after authentication. The page includes a hero section with countdown timer, "Root Further" content section, award categories grid (6 cards), Sun* Kudos promotional section, authenticated header with navigation, and a floating widget button. The page is a Server Component with client-side islands for countdown timer, header dropdowns, and locale management.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router)
**Primary Dependencies**: React 19, Tailwind CSS v4, next/image
**Database**: N/A (no DB queries — static data + Supabase auth session)
**Testing**: Vitest + @testing-library/react + jsdom
**State Management**: Local component state (useState) for countdown, dropdowns, locale
**API Style**: Server-side `supabase.auth.getUser()` for session; all other data is static

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (Clean Code, files < 300 lines, functions < 50 lines)
- [x] Uses approved libraries and patterns (Next.js App Router, Tailwind CSS v4, Supabase SSR)
- [x] Adheres to folder structure guidelines (`src/components/homepage/`, `src/app/(protected)/`)
- [x] Meets security requirements (middleware auth, Supabase cookies, no exposed secrets)
- [x] Follows testing standards (TDD: test-first with Vitest)
- [x] Server Components by default, `"use client"` only for interactive components
- [x] Responsive mobile-first design with 3 breakpoints
- [x] `NEXT_PUBLIC_EVENT_DATETIME` is non-sensitive → safe for `NEXT_PUBLIC_` prefix

**Violations**: None

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based under `src/components/homepage/`. Shared layout components extended from Login (Footer reused, new AuthenticatedHeader).
- **Styling Strategy**: Tailwind utility classes exclusively. Custom CSS only for gradient overlays that exceed Tailwind's capability (12deg gradient with specific RGBA stops).
- **Data Fetching**: Server Component reads user session via `supabase.auth.getUser()`. All other data (awards, event config, content text) is static constants — no API calls needed.
- **Client Component Boundaries**: Only 3 client components needed:
  1. `<Countdown>` — interval-based timer, reads `NEXT_PUBLIC_EVENT_DATETIME`
  2. `<AuthenticatedHeader>` — manages dropdown states (notification, profile), nav active state, locale
  3. `<WidgetButton>` — click handler (future: quick action menu)

### Server/Client Split Strategy

```
Server Component (page.tsx)
├── reads user session (supabase.auth.getUser())
├── reads locale from cookies
├── renders static sections:
│   ├── Background layers (keyvisual + gradient)
│   ├── ContentSection (B4 - static text)
│   ├── AwardsSection (C - static data)
│   └── KudosSection (D - static content)
└── renders client islands:
    ├── AuthenticatedHeader (navigation + dropdowns + locale + user role)
    ├── Countdown (timer + event info + CTA buttons)
    └── WidgetButton (floating action)
Note: HomepageFooter is a Server Component (no interactivity), receives locale as prop from page.tsx.
```

### Integration Points

- **Existing Components to Reuse**:
  - `<LanguageSelector>` from `src/components/layout/language-selector.tsx` — used inside AuthenticatedHeader
  - `<Footer>` from `src/components/layout/footer.tsx` — extended with additional nav links for homepage
  - Logo image from `public/images/logo-saa-2025.png`
  - `root-further.png` from `public/images/` — reused for hero decorative title
  - `bg-keyvisual.webp` from `public/images/` — may need homepage-specific variant
  - Font variables `--font-montserrat`, `--font-montserrat-alternates` already loaded
  - Icon pattern from `src/components/ui/icons.tsx` — extend with new icons

- **Existing Patterns to Follow**:
  - Login page client wrapper pattern (`LoginPageClient`) → replicate for Homepage locale management
  - Gradient overlay CSS classes in `globals.css` → add homepage-specific 12deg gradient
  - Cookie-based locale persistence from LanguageSelector

---

## Project Structure

### Documentation

```text
.momorph/specs/2167-9026-Homepage/
├── spec.md              # Feature specification ✅
├── design-style.md      # Design style document ✅
├── plan.md              # This file
├── tasks.md             # Task breakdown (next step)
└── assets/
    └── frame.png        # Figma screenshot ✅
```

### New Files

| File | Purpose |
|------|---------|
| `src/components/homepage/authenticated-header.tsx` | Client Component: nav links, notification bell, user menu, language selector |
| `src/components/homepage/nav-link.tsx` | Nav link component with normal/hover/selected states |
| `src/components/homepage/countdown.tsx` | Client Component: real-time countdown timer with digit boxes |
| `src/components/homepage/countdown-digit.tsx` | Single digit box with glass effect styling |
| `src/components/homepage/event-info.tsx` | Event time, location, livestream note display |
| `src/components/homepage/cta-buttons.tsx` | "ABOUT AWARDS" and "ABOUT KUDOS" button pair |
| `src/components/homepage/content-section.tsx` | "Root Further" description paragraphs + quote |
| `src/components/homepage/awards-section.tsx` | Awards header + 6-card grid |
| `src/components/homepage/award-card.tsx` | Single award card: image, title, description, link |
| `src/components/homepage/kudos-section.tsx` | Sun* Kudos promotional section |
| `src/components/homepage/widget-button.tsx` | Client Component: floating action button |
| `src/components/homepage/homepage-footer.tsx` | Extended footer with additional nav links |
| `src/components/homepage/homepage-client.tsx` | Client wrapper managing locale state (like LoginPageClient) |
| `src/components/homepage/__tests__/countdown.test.tsx` | Countdown timer tests |
| `src/components/homepage/__tests__/authenticated-header.test.tsx` | Header navigation tests |
| `src/components/homepage/__tests__/award-card.test.tsx` | Award card tests |
| `src/components/homepage/__tests__/awards-section.test.tsx` | Awards grid tests |
| `src/components/homepage/__tests__/kudos-section.test.tsx` | Kudos section tests |
| `src/components/homepage/__tests__/widget-button.test.tsx` | Widget button tests |
| `src/components/homepage/__tests__/cta-buttons.test.tsx` | CTA buttons tests |
| `src/components/homepage/__tests__/nav-link.test.tsx` | Nav link states (normal/hover/selected) tests |
| `src/components/homepage/__tests__/homepage-footer.test.tsx` | Footer extension tests |
| `src/types/homepage.ts` | TypeScript types: AwardCategory, EventConfig, NavItem |
| `src/components/homepage/awards-data.ts` | Static award categories data (6 awards) |
| `src/components/homepage/content-data.ts` | Static content text for B4 section (vi/en) |

### Modified Files

| File | Changes |
|------|---------|
| `src/app/(protected)/page.tsx` | Replace placeholder with full Homepage implementation |
| `src/app/(protected)/loading.tsx` | Add loading skeleton for Homepage |
| `src/app/(protected)/error.tsx` | Add error boundary for Homepage |
| `src/components/ui/icons.tsx` | Add new icons: BellIcon, ArrowUpRightIcon, PencilIcon, SAAMiniIcon, UserAvatarIcon |
| `src/i18n/translations.ts` | Add homepage translation keys (nav links, countdown labels, award names, footer links, content text) |
| `src/app/globals.css` | Add `.gradient-homepage-overlay` for 12deg gradient |
| `.env.development` | Add `NEXT_PUBLIC_EVENT_DATETIME=2025-12-26T18:00:00+07:00` |

### Dependencies

No new dependencies required. All features implementable with existing stack.

---

## Implementation Strategy

### Phase 0: Asset Preparation
- Download required UI assets from Figma: award category images (6), KUDOS illustration, homepage keyvisual background (if different from login)
- Add new icon components to `icons.tsx`: BellIcon, ArrowUpRightIcon, PencilIcon, SAAMiniIcon, UserAvatarIcon
- Verify `bg-keyvisual.webp` works for homepage or download homepage-specific variant
- Add `NEXT_PUBLIC_EVENT_DATETIME` to `.env.development`

### Phase 1: Foundation (Setup + Types + Data)
- Create `src/types/homepage.ts` with TypeScript interfaces
- Create `src/components/homepage/awards-data.ts` with static award data
- Create `src/components/homepage/content-data.ts` with i18n content
- Extend `src/i18n/translations.ts` with homepage keys
- Add homepage gradient CSS to `globals.css`
- Add new icons to `icons.tsx`
- Create `loading.tsx` and `error.tsx` for protected route

### Phase 2: Core Features — US1 (Hero + Countdown) + US4 (Header Navigation)
- **AuthenticatedHeader**: Fixed header with logo, nav links (with active state), notification bell (UI only), language selector (reuse), user avatar with profile dropdown (UI only — includes "Admin Dashboard" option conditionally based on user role prop passed from server)
- **Countdown**: Client component with `useEffect` interval, digit boxes, event info display, "Comming soon" label with expiry logic
- **CTAButtons**: Primary (ABOUT AWARDS) and outline (ABOUT KUDOS) buttons
- **HomepageClient**: Client wrapper managing locale state
- **page.tsx**: Server Component composing all sections with background layers
- Wire together: background image → gradient overlay → header → hero section

### Phase 3: Extended Features — US2 (Awards) + US3 (Kudos)
- **AwardsSection**: Section header with caption + divider + title
- **AwardCard**: Card with image, title, description (2-line clamp), "Chi tiết" link
- **Awards Grid**: CSS Grid 3→2→1 columns responsive
- **KudosSection**: Split layout with text left (label + "ĐIỂM MỚI CỦA SAA 2025" subtitle + title + description + CTA), illustration right
- **ContentSection**: "Root Further" paragraphs + quote + watermark

### Phase 4: Polish — US5 (Widget) + Responsive + Accessibility
- **WidgetButton**: Fixed floating button with pill shape
- **HomepageFooter**: Footer with extra "Tiêu chuẩn chung" link
- Responsive refinements across all breakpoints
- Accessibility audit: ARIA roles, keyboard navigation, focus indicators
- Loading/error states for images (skeleton, fallbacks)

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Hero background image LCP performance | Medium | High | Use `priority` prop on next/image, WebP format, preload in `<head>` |
| Countdown accuracy across timezones | Low | Medium | Use UTC-based calculation in client, read env var as ISO-8601 |
| Mobile hamburger menu not in Figma | Low | Medium | Spec says "nav links hidden (hamburger menu)" but no Figma design — implement as simple hidden nav for mobile, enhance later |
| Large number of new icon components | Low | Low | Keep in single `icons.tsx` file; only add what's needed |
| Content section text not in spec | Medium | Medium | Extract text from Figma frame or use placeholder until confirmed |

### Estimated Complexity

- **Frontend**: Medium-High (many new components, responsive grid, countdown logic, header states)
- **Backend**: None (no API endpoints, only Supabase auth session read)
- **Testing**: Medium (countdown interval mocking, responsive rendering, nav state logic)

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: AuthenticatedHeader ↔ LanguageSelector, AwardsSection ↔ AwardCard grid
- [x] **External dependencies**: Supabase auth session for user info display
- [ ] **Data layer**: N/A (no database queries)
- [x] **User workflows**: Auth check → render homepage, click award card → navigate, countdown expiry behavior

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Countdown calculation, nav active state, locale switch |
| Service ↔ Service | No | N/A |
| App ↔ External API | Yes | Supabase auth.getUser() for user session |
| App ↔ Data Layer | No | N/A |
| Cross-platform | Yes | Responsive grid 3→2 cols, mobile header behavior |

### Test Environment

- **Environment type**: Local (Vitest + jsdom)
- **Test data strategy**: Static fixtures for awards data, mock for Supabase auth
- **Isolation approach**: Fresh state per test, vi.useFakeTimers() for countdown

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Supabase auth | Mock | Same pattern as existing middleware.test.ts |
| `NEXT_PUBLIC_EVENT_DATETIME` | Env override | Use `vi.stubEnv()` for different test scenarios |
| next/navigation | Mock | Mock `usePathname()` for nav active state |
| Timers | Fake timers | `vi.useFakeTimers()` for countdown interval testing |
| next/image | Mock | Avoid actual image loading in tests |

### Test Scenarios Outline

1. **Happy Path**
   - [x] Countdown displays correct days/hours/minutes for future event
   - [x] Countdown shows "00" for all values when event has passed
   - [x] "Comming soon" label hidden when expired
   - [x] Nav link shows selected state for current page
   - [x] 6 award cards render in grid with correct data
   - [x] Award card links to `/awards-information#[slug]`
   - [x] CTA buttons render with correct labels and navigation targets

2. **Error Handling**
   - [x] Countdown gracefully handles missing/invalid env var
   - [x] Page redirects to login if session expired

3. **Edge Cases**
   - [x] Countdown at exactly event time shows 00:00:00
   - [x] Award description truncation at 2 lines
   - [x] Locale switch updates all visible text

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| Countdown logic | 90%+ | High |
| AuthenticatedHeader navigation | 85%+ | High |
| Award card rendering | 80%+ | Medium |
| Sections (Content, Kudos) | 70%+ | Low |
| Widget button | 70%+ | Low |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved
- [x] `design-style.md` complete
- [ ] Homepage-specific assets downloaded from Figma (award images, kudos illustration, icons)
- [x] Login screen implemented (shared components available)

### External Dependencies

- `NEXT_PUBLIC_EVENT_DATETIME` environment variable must be set
- Award category images (6 WebP files) — download from Figma
- KUDOS illustration image — download from Figma
- Homepage keyvisual background — verify if different from login's `bg-keyvisual.webp`

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order (Phase 0 → 1 → 2 → 3 → 4)

---

## Notes

- The Login page uses a client wrapper pattern (`LoginPageClient`) for locale state management. The Homepage should follow the same pattern with `HomepageClient`.
- Existing `<Header>` from Login is too simple to extend for homepage — the authenticated header is fundamentally different (nav links, notification, user profile). Create `<AuthenticatedHeader>` as a new component rather than trying to extend the Login header.
- The `<Footer>` from Login doesn't accept extra nav links. Create `<HomepageFooter>` as a Server Component that replicates the Footer pattern with the additional "Tiêu chuẩn chung" link. If Footer is later refactored to accept a `navLinks` prop, HomepageFooter can be simplified to wrap it.
- Award data is static in the design. Use a constant array in `src/components/homepage/awards-data.ts`. If CMS is needed later, swap the import for a Supabase query — the component interface stays the same.
- The B4 Content section text is long Vietnamese content. Store it in `src/components/homepage/content-data.ts` as i18n strings rather than inline in the component.
- Countdown uses `NEXT_PUBLIC_EVENT_DATETIME` which is a client-side env var (safe for `NEXT_PUBLIC_` per constitution — it's a date, not a secret).
- The 12deg gradient for the homepage hero overlay differs from Login's 90deg. Add a new CSS class in `globals.css` rather than modifying the existing one.
- Mobile hamburger menu is mentioned in responsive spec but no Figma design exists. Implement basic hidden-nav behavior; the menu content is out of scope per spec's "Out of Scope" section.
- **Cloudflare Workers compatibility (TR-004)**: All server-side code (page.tsx, loading.tsx, error.tsx) uses only standard APIs and Supabase SSR — no Node.js-only APIs. Verified compatible with Workers runtime.
- **User role for admin dropdown (US4 Scenario 6)**: Server Component reads `user` from `supabase.auth.getUser()`. Pass `user.role` (or `user.app_metadata.role`) as a prop to `<AuthenticatedHeader>` so the profile dropdown can conditionally show "Admin Dashboard". Role detection logic depends on Supabase user metadata structure — implement as a simple prop check for now.
- **Data files location**: Static data files (`awards-data.ts`, `content-data.ts`) are placed under `src/components/homepage/` rather than a new `src/data/` directory, to comply with Principle II (Organized Source Structure) which does not allow new top-level directories without a constitution amendment.
