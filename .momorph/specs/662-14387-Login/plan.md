# Implementation Plan: Login

**Frame**: `662:14387-Login`
**Date**: 2026-03-10
**Spec**: `specs/662-14387-Login/spec.md`

---

## Summary

Implement the Login screen for SAA 2025, providing Google OAuth authentication via Supabase Auth. The screen features a full-viewport hero layout with dark theme, "ROOT FURTHER" key visual, a single "LOGIN With Google" CTA button, a header with logo and language selector, and a copyright footer. The implementation uses existing Supabase client libraries (`src/libs/supabase/`) and adds a Next.js middleware for route protection, an OAuth callback Route Handler, and the Login page UI with responsive design.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router)
**Primary Dependencies**: React 19, Tailwind CSS 4, `@supabase/ssr`, `@supabase/supabase-js`
**Database**: Supabase (PostgreSQL) - no schema changes needed for auth
**Testing**: Vitest (unit/integration) + Playwright (E2E) - to be set up
**State Management**: Local component state only (no global state library)
**API Style**: Next.js Route Handlers + Supabase client-side SDK

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] **Follows project coding conventions** (Principle I: Clean Code)
- [x] **Uses approved libraries and patterns** (Principle VI: Supabase Auth, Server Components, `@supabase/ssr`)
- [x] **Adheres to folder structure guidelines** (Principle II: `src/app/(auth)/`, `src/components/`, `src/libs/`)
- [x] **Meets security requirements** (Principle V: Supabase Auth, cookie-based sessions, middleware protection)
- [x] **Follows testing standards** (Principle III: TDD - tests written before implementation)

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| `src/i18n/` directory not in constitution structure | Simple translation map for YAGNI compliance; only 1 file, no library. Will amend constitution if i18n grows beyond Login. | Placing in `src/utils/` (semantically wrong) or `src/libs/` (not a library wrapper) |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based. Login page is a Server Component; interactive elements (`LoginButton`, `LanguageSelector`) are Client Components
- **Styling Strategy**: Tailwind CSS utilities with custom CSS for gradient overlays (non-standard stops). Fonts loaded via `next/font/google` (Montserrat, Montserrat Alternates) alongside existing Geist fonts
- **Data Fetching**: Server Component checks session on page load (redirect if authenticated). Client Component calls `supabase.auth.signInWithOAuth()` directly

### Backend Approach

- **API Design**: Single Route Handler at `/api/auth/callback` to exchange OAuth code for session
- **Auth Flow**: Supabase PKCE flow - client initiates OAuth redirect, Google redirects to `/api/auth/callback`, handler exchanges code and sets session cookie, then redirects to home or `redirectTo` URL
- **Middleware**: Next.js middleware at project root refreshes session on every request and protects routes under `(protected)/`

### Integration Points

- **Existing Services**: `src/libs/supabase/client.ts` (browser), `src/libs/supabase/server.ts` (server), `src/libs/supabase/middleware.ts` (middleware helper)
- **Shared Components**: `<Header>` and `<Footer>` will be reusable across all pages
- **External Services**: Supabase Auth (Google OAuth provider - already enabled per commit `e6aa852`)

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/662-14387-Login/
├── spec.md              # Feature specification
├── design-style.md      # Design specifications
├── plan.md              # This file
└── tasks.md             # Task breakdown (next step)
```

### Source Code (affected areas)

```text
src/
├── app/
│   ├── (auth)/
│   │   └── login/
│   │       ├── page.tsx            # Login page (Server Component)
│   │       ├── error.tsx           # Error boundary
│   │       └── loading.tsx         # Loading state
│   ├── (protected)/
│   │   └── page.tsx                # Placeholder home page (redirect target after login)
│   ├── api/
│   │   └── auth/
│   │       └── callback/
│   │           └── route.ts        # OAuth callback handler
│   ├── layout.tsx                  # Update: add Montserrat fonts
│   └── globals.css                 # Update: add custom gradient styles
├── components/
│   ├── ui/
│   │   └── icons.tsx               # Icon components (Google, Chevron, Flag)
│   ├── login/
│   │   ├── login-button.tsx        # "LOGIN With Google" (Client Component)
│   │   ├── login-hero.tsx          # Hero section with key visual + content
│   │   └── error-message.tsx       # OAuth error display (Client Component)
│   └── layout/
│       ├── header.tsx              # Header with logo + language (reusable)
│       ├── footer.tsx              # Footer with copyright (reusable)
│       └── language-selector.tsx   # Language dropdown (Client Component)
├── libs/
│   └── supabase/                   # Already exists - no changes needed
│       ├── client.ts
│       ├── server.ts
│       └── middleware.ts
├── i18n/
│   └── translations.ts            # VN/EN translation strings (simple object map)
├── types/
│   └── auth.ts                     # Auth-related type definitions
└── middleware.ts                    # NEW: Root middleware for session refresh + route protection

public/
├── images/
│   ├── logo-saa-2025.png           # Header logo (52x48)
│   ├── root-further.png            # Key visual (451x200)
│   └── bg-keyvisual.webp           # Background artwork (optimized)
└── icons/
    ├── google.svg                  # Google icon
    ├── flag-vn.svg                 # Vietnam flag
    ├── flag-en.svg                 # English flag
    └── chevron-down.svg            # Chevron icon
```

### Media Files to Download

| Asset | Figma Node ID | Target Path | Format |
|-------|---------------|-------------|--------|
| SAA 2025 Logo | `I662:14391;178:1033;178:1030` | `public/images/logo-saa-2025.png` | PNG |
| ROOT FURTHER | `2939:9548` | `public/images/root-further.png` | PNG |
| Vietnam Flag | `I662:14391;186:1696;186:1821;186:1709` | `public/icons/flag-vn.svg` | SVG |
| Chevron Down | `I662:14391;186:1696;186:1821;186:1441` | `public/icons/chevron-down.svg` | SVG |
| Google Icon | `I662:14426;186:1766` | `public/icons/google.svg` | SVG |
| English Flag | (from Figma language dropdown or generic asset) | `public/icons/flag-en.svg` | SVG |
| Background artwork | (from Figma frame background) | `public/images/bg-keyvisual.webp` | WebP (optimized) |

### Modified Files

| File | Changes |
|------|---------|
| `src/app/layout.tsx` | Add Montserrat + Montserrat Alternates fonts via `next/font/google` |
| `src/app/globals.css` | Add custom gradient CSS classes and Login-specific design tokens |
| `src/app/page.tsx` | Replace boilerplate with redirect to `/login` (temporary until protected home page is built) |

### New Files

| File | Purpose |
|------|---------|
| `src/middleware.ts` | Root middleware for session refresh + route protection |
| `src/app/api/auth/callback/route.ts` | OAuth callback handler (code → session → redirect) |
| `src/app/(auth)/login/page.tsx` | Login page (Server Component) |
| `src/app/(auth)/login/error.tsx` | Error boundary for login route |
| `src/app/(auth)/login/loading.tsx` | Loading state for login route |
| `src/app/(protected)/page.tsx` | Placeholder protected home page (redirect target) |
| `src/components/ui/icons.tsx` | SVG icon components (Google, Chevron, Flag) |
| `src/components/login/login-button.tsx` | "LOGIN With Google" Client Component |
| `src/components/login/login-hero.tsx` | Hero section (key visual + content + error + button) |
| `src/components/login/error-message.tsx` | OAuth error display Client Component |
| `src/components/layout/header.tsx` | Reusable header with logo + language selector slot |
| `src/components/layout/footer.tsx` | Reusable footer with copyright |
| `src/components/layout/language-selector.tsx` | Language dropdown Client Component |
| `src/i18n/translations.ts` | VN/EN translation strings (simple object map) |
| `src/types/auth.ts` | Auth-related TypeScript type definitions |
| `vitest.config.ts` | Vitest configuration (jsdom, path aliases, setup) |
| `vitest.setup.ts` | Test setup file (@testing-library/jest-dom matchers) |

### New Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `vitest` | latest | Unit/integration test runner (dev) |
| `@vitejs/plugin-react` | latest | React support for Vitest (dev) |
| `jsdom` | latest | DOM environment for component tests (dev) |
| `@testing-library/react` | latest | React component testing utilities (dev) |
| `@testing-library/jest-dom` | latest | Custom DOM matchers (dev) |

---

## Implementation Strategy

> **TDD Mandate (Constitution Principle III)**: Every phase follows the Red-Green-Refactor cycle. Tests are written BEFORE implementation code. Each step below implies: (1) write failing test, (2) implement to pass, (3) refactor.

### Phase 0: Setup & Asset Preparation

**0.1 Test Framework Setup** (required before TDD can begin):
- Install Vitest + jsdom + `@testing-library/react` + `@testing-library/jest-dom`
- Create `vitest.config.ts` with jsdom environment, path alias `@/*` → `./src/*`, and setup file
- Create `vitest.setup.ts` with `@testing-library/jest-dom` matchers
- Add `"test"` script to `package.json`: `vitest run`
- Add `"test:watch"` script: `vitest`
- Verify setup: write a trivial passing test and run `yarn test`

**0.2 Asset Download**:
- Download all media files from Figma using `get_media_files` tool with Node IDs listed in Media Files table
- For EN flag: source from Figma dropdown frame `721:4942` or use a standard EN/US flag SVG
- Optimize background artwork to WebP format (~200KB target) for LCP < 2s
- Place assets in `public/images/` and `public/icons/`
- Verify all assets render correctly at expected dimensions

### Phase 1: Foundation (Auth Infrastructure)

**Purpose**: Set up auth plumbing - the skeleton that makes login work before any UI

**Tests first**:
- Middleware: unauthenticated request to `/(protected)/` redirects to `/login?redirectTo=<original_url>`
- Middleware: authenticated request passes through
- Middleware: public routes (`/login`, `/api/auth/callback`, `/_next/`) skip auth check
- Callback: valid `code` param exchanges for session via `exchangeCodeForSession()` and redirects to `/` (default home)
- Callback: valid `code` + `redirectTo` param redirects to the specified URL
- Callback: missing `code` param redirects to `/login?error=missing_code`

**Implementation**:
1. Create `src/types/auth.ts` - type definitions:
   - `AuthCallbackSearchParams`: `{ code?: string; redirectTo?: string }`
   - `LoginSearchParams`: `{ error?: string; redirectTo?: string }`
2. Create root `src/middleware.ts` - integrate with existing `src/libs/supabase/middleware.ts` helper to:
   - Refresh Supabase session on every request
   - Protect routes under `/(protected)/` by redirecting to `/login` with `redirectTo` param
   - Skip auth check for public routes (`/login`, `/api/auth/callback`, static assets)
   - Export `config.matcher` to exclude static assets: `['/((?!_next/static|_next/image|favicon.ico|images/|icons/).*)']`
3. Create `/api/auth/callback/route.ts` - exchange OAuth code for session, redirect to `/` or `redirectTo`
4. Create `src/app/(protected)/page.tsx` - minimal placeholder protected home page (redirect target after login; displays "Welcome" + user email)

### Phase 2: Core UI - User Story 1 (P1) - Google Login

**Purpose**: Build the Login page with working Google OAuth

**Tests first** (per component):
- LoginButton: renders with Google icon and "LOGIN With Google" text
- LoginButton: calls `signInWithOAuth` with `{ provider: 'google', options: { redirectTo } }` on click
- LoginButton: shows loading spinner and `aria-busy="true"` during OAuth redirect
- LoginButton: has visible focus indicator (`outline: 2px solid #FFEA9E`)
- LoginButton: applies disabled styles when `disabled` prop is true
- ErrorMessage: renders error text with ErrorIcon when `error` prop is provided, with `role="alert"`
- ErrorMessage: auto-dismisses after 10 seconds
- ErrorMessage: hidden when `error` prop is null/undefined
- LoginHero: renders key visual image with correct alt text
- LoginHero: renders descriptive content text
- Header: renders logo with alt text "Sun Annual Awards 2025"
- Footer: renders copyright text
- Login page: redirects to `/` if user is authenticated

**Implementation**:
1. Update `src/app/layout.tsx` - add Montserrat + Montserrat Alternates fonts via `next/font/google`
2. Update `src/app/globals.css` - add custom gradient CSS classes (non-standard stops require CSS, not Tailwind):
   - `.gradient-hero-overlay`: linear gradient from `#00101A` at 25.41%
   - `.gradient-bottom-overlay`: linear gradient from `#00101A` at 22.48%
3. Create `src/components/ui/icons.tsx` - Google, Chevron, Flag, Error SVG icon components (inline SVG, not image imports per design-style note)
4. Create `src/components/login/login-button.tsx` - Client Component with:
   - `signInWithOAuth({ provider: 'google', options: { redirectTo: \`${origin}/api/auth/callback\` } })` on click
   - Loading state: 24x24px spinner with `animate-spin` replacing Google icon
   - `aria-label="Login with Google"`, `aria-busy` during loading
   - Hover/Focus/Active/Disabled CSS states per design-style.md (transitions: 150ms ease-in-out)
5. Create `src/components/login/error-message.tsx` - Client Component with:
   - Receives `error` prop from Server Component (NOT `useSearchParams()` — simpler, avoids Suspense boundary)
   - Displays inline error with ErrorIcon (16x16px, #EF4444) + text, `role="alert"` and `aria-live="assertive"`
   - Auto-dismisses after 10 seconds via `setTimeout` + local `useState`
   - Dismissible on click
   - Disappears when user clicks Login button again (parent resets error prop or client state)
6. Create `src/components/login/login-hero.tsx` - hero section (key visual + content text + error + button)
7. Create `src/components/layout/header.tsx` - header with logo, `backdrop-filter: blur(12px)`, semi-transparent bg (`#0B0F12/80%`). Language selector slot left as placeholder `<div>` for Phase 3
8. Create `src/components/layout/footer.tsx` - copyright footer with Montserrat Alternates font
9. Create `src/app/(auth)/login/page.tsx` - Server Component that:
   - Checks session via `createServerClient` - redirects to `/` if authenticated
   - Renders full Login page layout (background image, gradient overlays, header, hero, footer)
   - Passes `searchParams.error` to hero section
10. Create `src/app/(auth)/login/error.tsx` and `loading.tsx` - error boundary and loading state
11. Update `src/app/page.tsx` - redirect to `/login` (temporary until home page is built)
12. Responsive styles built-in from step 1 (mobile-first per constitution IV):
    - Mobile: hero text 16px, button 18px, reduced padding
    - Tablet: intermediate sizing
    - Desktop: full spec sizes per design-style.md

### Phase 3: Extended Features - User Story 2 (P2) - Language Switching

**Purpose**: Add i18n support to the Login page

**Tests first**:
- LanguageSelector: renders with current language label + flag + chevron
- LanguageSelector: opens dropdown on click with `aria-expanded="true"`
- LanguageSelector: closes dropdown on Escape key or outside click
- LanguageSelector: selecting a language updates label, closes dropdown, persists to cookie
- Translations: all text elements update when locale changes (VN ↔ EN)

**Implementation**:
1. Create `src/i18n/translations.ts` - simple object map with VN/EN strings:
   - Keys: `hero.title`, `hero.description`, `login.button`, `footer.copyright`, `error.loginFailed`
   - No i18n library (YAGNI, Principle VII)
2. Create `src/components/layout/language-selector.tsx` - Client Component with:
   - Dropdown toggle with flag + label + chevron
   - Language options: Vietnamese (VN), English (EN)
   - Cookie-based persistence (`locale` cookie)
   - Keyboard accessibility: Escape to close, arrow keys for navigation
   - ARIA: `aria-haspopup="listbox"`, `aria-expanded`, `role="listbox"`, `role="option"`, `aria-selected`
3. Update `src/components/layout/header.tsx` - replace placeholder with `<LanguageSelector />`
4. Update text components (login-hero, login-button, error-message, footer) to accept and use translations

### Phase 4: Polish & Cross-Cutting Concerns

1. Accessibility final audit - verify all ARIA attributes match spec requirements table
2. Keyboard navigation end-to-end: Tab order (Logo skip → Language Selector → Login Button), Enter/Space activates
3. Performance optimization - background image `priority` prop, key visual lazy-load, verify LCP < 2s
4. Error handling edge cases (cookies disabled, network failures during OAuth)
5. Responsive QA across all 3 breakpoints (mobile < 768px, tablet 768-1024px, desktop > 1024px)

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Cloudflare Workers runtime incompatibility with Supabase SSR | Low | High | `@supabase/ssr` is designed for edge runtimes; test early with `yarn preview` |
| Background image LCP performance on 3G | Medium | Medium | Optimize to WebP, use `priority` on `<Image>`, consider CSS background fallback |
| Google OAuth callback URL mismatch | Low | High | Verify Supabase dashboard OAuth redirect URL matches deployment URL |
| Montserrat font loading delay (FOUT) | Low | Low | Use `next/font` with `display: swap`; fonts are loaded from Google edge CDN |

### Estimated Complexity

- **Frontend**: Medium (layered layout with gradients, responsive, multiple client components)
- **Backend**: Low (single Route Handler, middleware setup)
- **Testing**: Medium (OAuth flow mocking, middleware testing)

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: LoginButton -> Supabase OAuth -> Callback -> Redirect
- [x] **External dependencies**: Supabase Auth (Google OAuth)
- [ ] **Data layer**: No database changes for auth
- [x] **User workflows**: Full login flow, error recovery, redirect preservation

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | LoginButton click triggers OAuth, error display from URL params |
| App ↔ External API | Yes | Supabase signInWithOAuth, callback code exchange |
| Middleware ↔ Routes | Yes | Protected route redirect, session refresh |
| Cross-platform | Yes | Responsive layout at 3 breakpoints |

### Test Environment

- **Environment type**: Local (Vitest for unit/integration), Local browser (Playwright for E2E)
- **Test data strategy**: Mocked Supabase responses for unit tests; Supabase test project for E2E
- **Isolation approach**: Fresh state per test; mock Supabase client in unit tests

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Supabase Auth | Mock | Cannot trigger real Google OAuth in automated tests |
| Next.js Router | Mock | Test navigation behavior without full server |
| Middleware | Integration test | Test with real Next.js test server |
| Cookies | Mock | Control session state in tests |

### Test Scenarios Outline

1. **Happy Path**
   - [x] Click "LOGIN With Google" calls `signInWithOAuth` with correct params
   - [x] Callback handler exchanges code and redirects to home
   - [x] Callback handler respects `redirectTo` param
   - [x] Authenticated user on `/login` is redirected to home

2. **Error Handling**
   - [x] OAuth error in URL displays error message
   - [x] Missing code in callback returns error
   - [x] Error message auto-dismisses after 10s

3. **Edge Cases**
   - [x] Middleware redirects unauthenticated user to `/login?redirectTo=`
   - [x] Button shows loading state during OAuth redirect
   - [x] Language selector opens/closes correctly

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| Auth flow (login/callback/middleware) | 90%+ | High |
| UI components (LoginButton, Header, Footer) | 80%+ | High |
| Language switching | 70%+ | Medium |
| Error scenarios | 85%+ | High |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved
- [x] Codebase research completed (existing Supabase client setup confirmed)
- [x] Supabase Google OAuth provider enabled (commit `e6aa852`)
- [ ] Background artwork asset exported and optimized

### External Dependencies

- Supabase project with Google OAuth provider configured
- Google Cloud OAuth credentials (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`) in `.env`
- Supabase environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`)
- OAuth redirect URL configured in Supabase dashboard (e.g., `https://<domain>/api/auth/callback`)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order (Phase 0 -> 1 -> 2 -> 3 -> 4)

---

## Notes

- The existing Supabase client setup at `src/libs/supabase/` is well-structured and ready to use. No modifications needed.
- The existing `layout.tsx` uses Geist fonts; we'll ADD Montserrat alongside (not replace) for the Login page and potentially other pages.
- Google OAuth uses PKCE flow by default with `@supabase/ssr` - no need for server-side secret during the OAuth initiation.
- The background artwork image is the heaviest asset - must be optimized aggressively (WebP, ~200KB target) for the LCP < 2s requirement.
- Language switching implementation is intentionally simple (object map + cookie) per Principle VII (YAGNI). If i18n needs grow, we can adopt `next-intl` later.
- No new npm dependencies are required - this is a positive signal that the existing stack covers all needs.
