# Tasks: Login

**Frame**: `662:14387-Login`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2)
- **|**: File path affected by this task
- **TDD**: Constitution Principle III mandates tests BEFORE implementation (Red-Green-Refactor)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Test framework installation, asset preparation, and font/style foundations

- [x] T001 Install dev dependencies: `vitest`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom` via `yarn add -D`
- [x] T002 Create Vitest configuration with jsdom environment, path alias `@/*` → `./src/*`, and setup file reference | `vitest.config.ts`
- [x] T003 Create Vitest setup file importing `@testing-library/jest-dom` matchers | `vitest.setup.ts`
- [x] T004 Add `"test": "vitest run"` and `"test:watch": "vitest"` scripts | `package.json`
- [x] T005 Verify test setup: write and run a trivial passing test, then remove it
- [x] T006 Download media files from Figma using `get_media_files` tool with Node IDs from plan.md Media Files table: SAA 2025 Logo (`I662:14391;178:1033;178:1030` → `public/images/logo-saa-2025.png`), ROOT FURTHER (`2939:9548` → `public/images/root-further.png`), Vietnam Flag (`I662:14391;186:1696;186:1821;186:1709` → `public/icons/flag-vn.svg`), Chevron Down (`I662:14391;186:1696;186:1821;186:1441` → `public/icons/chevron-down.svg`), Google Icon (`I662:14426;186:1766` → `public/icons/google.svg`), EN flag (from Figma dropdown `721:4942` or standard asset → `public/icons/flag-en.svg`), Background artwork (from frame bg → `public/images/bg-keyvisual.webp`, optimize to WebP ~200KB)
- [x] T007 [P] Add Montserrat and Montserrat Alternates fonts via `next/font/google` alongside existing Geist fonts; export font CSS variables for use in components | `src/app/layout.tsx`
- [x] T008 [P] Add custom gradient CSS classes (`.gradient-hero-overlay`: `linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%)`; `.gradient-bottom-overlay`: `linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%)`) and Login design tokens as CSS custom properties | `src/app/globals.css`

**Checkpoint**: Test framework operational, assets downloaded, fonts and gradients ready

---

## Phase 2: Foundation (Auth Infrastructure)

**Purpose**: Auth plumbing — middleware, callback handler, types. BLOCKS all UI work.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

### Tests First

- [x] T009 Write failing tests for auth callback Route Handler: (1) valid `code` param exchanges session via `exchangeCodeForSession()` and redirects to `/`; (2) valid `code` + `redirectTo` param redirects to specified URL; (3) missing `code` redirects to `/login?error=missing_code`. Mock `createServerClient` from `@supabase/ssr` | `src/app/api/auth/callback/__tests__/route.test.ts`
- [x] T010 [P] Write failing tests for root middleware: (1) unauthenticated request to `/(protected)/` redirects to `/login?redirectTo=<original_url>`; (2) authenticated request passes through; (3) public routes (`/login`, `/api/auth/callback`, `/_next/`) skip auth check. Mock `updateSession` from `src/libs/supabase/middleware.ts` | `src/__tests__/middleware.test.ts`

### Implementation

- [x] T011 Create auth type definitions: `AuthCallbackSearchParams` (`{ code?: string; redirectTo?: string }`), `LoginSearchParams` (`{ error?: string; redirectTo?: string }`) | `src/types/auth.ts`
- [x] T012 Implement root middleware integrating with existing `src/libs/supabase/middleware.ts` helper: refresh Supabase session on every request, protect `/(protected)/` routes by redirecting to `/login?redirectTo=`, skip public routes. Export `config.matcher`: `['/((?!_next/static|_next/image|favicon.ico|images/|icons/).*)']` | `src/middleware.ts`
- [x] T013 Implement OAuth callback Route Handler (GET): read `code` and `redirectTo` from `searchParams`, call `supabase.auth.exchangeCodeForSession(code)`, redirect to `redirectTo` or `/` on success, redirect to `/login?error=missing_code` on missing code | `src/app/api/auth/callback/route.ts`
- [x] T014 Create placeholder protected home page (Server Component): fetch user via `createServerClient`, display "Welcome" + user email. This is the redirect target after login | `src/app/(protected)/page.tsx`
- [x] T015 Run `yarn test` — all Phase 2 tests must pass (green)

**Checkpoint**: Auth infrastructure complete. Middleware protects routes, callback exchanges code for session, types defined.

---

## Phase 3: User Story 1 — Google Login (Priority: P1) 🎯 MVP

**Goal**: User can click "LOGIN With Google", complete Google OAuth, and land on protected home page. Error states handled.

**Independent Test**: Navigate to `/login` → click "LOGIN With Google" → complete Google OAuth → verify redirect to authenticated home page.

**Acceptance Scenarios** (from spec.md):
1. Click "LOGIN With Google" → initiates Google OAuth via Supabase Auth
2. OAuth success → redirect to protected home with session cookie
3. OAuth failure → error message displayed, user can retry
4. Already authenticated → auto-redirect to home

### Tests First (US1)

- [x] T016 [P] [US1] Write failing tests for LoginButton: (1) renders with Google icon and "LOGIN With Google" text; (2) calls `signInWithOAuth` with `{ provider: 'google', options: { redirectTo } }` on click; (3) shows loading spinner + `aria-busy="true"` during redirect; (4) has visible focus indicator (`outline: 2px solid #FFEA9E`); (5) applies disabled styles when `disabled` prop is true. Mock `createBrowserClient` | `src/components/login/__tests__/login-button.test.tsx`
- [x] T017 [P] [US1] Write failing tests for ErrorMessage: (1) renders error text with ErrorIcon when `error` prop provided, with `role="alert"` + `aria-live="assertive"`; (2) auto-dismisses after 10 seconds (use `vi.useFakeTimers()`); (3) hidden when `error` prop is null/undefined; (4) dismissible on click | `src/components/login/__tests__/error-message.test.tsx`
- [x] T018 [P] [US1] Write failing tests for LoginHero: (1) renders key visual `<Image>` with `alt="ROOT FURTHER - Sun Annual Awards 2025"`; (2) renders descriptive content text; (3) renders LoginButton; (4) renders ErrorMessage when error prop passed | `src/components/login/__tests__/login-hero.test.tsx`
- [x] T019 [P] [US1] Write failing tests for Header: (1) renders logo `<Image>` with `alt="Sun Annual Awards 2025"`, 52x48px; (2) has `backdrop-filter: blur(12px)` and semi-transparent bg; (3) renders language selector placeholder slot | `src/components/layout/__tests__/header.test.tsx`
- [x] T020 [P] [US1] Write failing tests for Footer: (1) renders copyright text "Ban quyen thuoc ve Sun* (C) 2025" in Montserrat Alternates; (2) has top border `1px solid #2E3940` | `src/components/layout/__tests__/footer.test.tsx`

### Implementation (US1)

- [x] T021 [P] [US1] Create SVG icon components: `GoogleIcon`, `ChevronDownIcon`, `FlagVnIcon`, `FlagEnIcon`, `ErrorIcon` (16x16px, #EF4444). All as inline SVG React components (NOT img tags per design-style note) | `src/components/ui/icons.tsx`
- [x] T022 [P] [US1] Implement LoginButton Client Component (`"use client"`): calls `signInWithOAuth({ provider: 'google', options: { redirectTo: \`${origin}/api/auth/callback\` } })` on click; manages `isLoading` state with spinner (24x24px `animate-spin`) replacing GoogleIcon; `aria-label="Login with Google"`, `aria-busy` during loading; 6 CSS states per design-style.md (Default: `bg-[#FFEA9E]`, Hover: `bg-[#FFE07A] shadow-[0_4px_12px_rgba(255,234,158,0.3)] -translate-y-px`, Active: `bg-[#FFD54F] translate-y-0`, Loading: `opacity-70 cursor-wait`, Disabled: `opacity-50 cursor-not-allowed`, Focus: `outline-2 outline-[#FFEA9E] outline-offset-2`); transitions `150ms ease-in-out`; responsive: mobile `w-full h-[52px] text-[18px]`, desktop `min-w-[305px] h-[60px] text-[22px]` | `src/components/login/login-button.tsx`
- [x] T023 [P] [US1] Implement ErrorMessage Client Component (`"use client"`): receives `error` prop from Server Component; displays inline error with `ErrorIcon` + text per design-style (max-w-480px, bg: `rgba(239,68,68,0.1)`, border: `1px solid #EF4444`, rounded-lg, `Montserrat 14px/500`, color `#EF4444`); `role="alert"` + `aria-live="assertive"`; auto-dismiss after 10s via `setTimeout` + `useState`; dismissible on click; error text: "Đăng nhập thất bại. Vui lòng thử lại." | `src/components/login/error-message.tsx`
- [x] T024 [US1] Implement LoginHero component (Server Component): renders key visual `<Image>` (451x200px, `alt="ROOT FURTHER - Sun Annual Awards 2025"`), content text block (Montserrat 20px/700/40px, max-w-480px, pl-4), conditional ErrorMessage, and LoginButton; layout: `flex flex-col gap-20` with content block `flex flex-col gap-6`; responsive: mobile key visual 280px, gap-10; tablet 360px, gap-15 | `src/components/login/login-hero.tsx`
- [x] T025 [P] [US1] Implement Header component (Server Component): fixed top, full width, h-20, z-50, `bg-[#0B0F12]/80`, `backdrop-blur-[12px]`, flex justify-between items-center; logo `<Image>` 52x48px `alt="Sun Annual Awards 2025"`; language selector placeholder `<div>` for Phase 4; responsive: mobile h-16 px-4, tablet px-12, desktop px-36 | `src/components/layout/header.tsx`
- [x] T026 [P] [US1] Implement Footer component (Server Component): full width, border-top `1px solid #2E3940`, flex items-center justify-between; text in Montserrat Alternates 16px/700, white; responsive: mobile py-6 px-4 text-sm, tablet py-8 px-12, desktop py-10 px-[90px] | `src/components/layout/footer.tsx`
- [x] T027 [US1] Implement Login page Server Component: check session via `createServerClient` → redirect to `/` if authenticated; render full layout: background `<Image>` (priority, fill, object-cover, `aria-hidden="true"`, `alt=""`), gradient overlays (`.gradient-hero-overlay` z-[1], `.gradient-bottom-overlay` z-[2]), `<Header>` z-50, `<LoginHero>` z-10, `<Footer>`; pass `searchParams.error` to hero; dark bg `#00101A`, `min-h-screen relative overflow-hidden` | `src/app/(auth)/login/page.tsx`
- [x] T028 [P] [US1] Create error boundary for login route segment | `src/app/(auth)/login/error.tsx`
- [x] T029 [P] [US1] Create loading state for login route segment | `src/app/(auth)/login/loading.tsx`
- [x] T030 [US1] Update root page to redirect to `/login` (temporary until protected home page is built) | `src/app/page.tsx`
- [x] T031 [US1] Run `yarn test` — all US1 tests must pass (green)
- [x] T032 [US1] Run `yarn build` — verify no TypeScript errors, no lint warnings

**Checkpoint**: User Story 1 complete and independently testable. Full Google Login flow works end-to-end.

---

## Phase 4: User Story 2 — Language Switching (Priority: P2)

**Goal**: User can switch interface language between Vietnamese (VN) and English (EN) via header dropdown. Preference persists across visits via cookie.

**Independent Test**: Click "VN" language selector → dropdown appears → select "EN" → all text updates to English → revisit page → still in English.

**Acceptance Scenarios** (from spec.md):
1. Click language selector → dropdown shows VN and EN options
2. Select EN → dropdown closes, label updates, all text changes to English
3. Click outside / press Escape → dropdown closes without change
4. Revisit page → loads in previously selected language (cookie persisted)

### Tests First (US2)

- [x] T033 [P] [US2] Write failing tests for translations module: (1) exports VN translations with all required keys (`hero.title`, `hero.description`, `login.button`, `footer.copyright`, `error.loginFailed`); (2) exports EN translations with same keys; (3) returns correct strings for each locale | `src/i18n/__tests__/translations.test.ts`
- [x] T034 [P] [US2] Write failing tests for LanguageSelector: (1) renders with current language label + flag + chevron; (2) opens dropdown on click with `aria-expanded="true"` + `aria-haspopup="listbox"`; (3) closes on Escape key; (4) closes on outside click; (5) selecting a language updates label, closes dropdown, sets `locale` cookie; (6) dropdown has `role="listbox"`, options have `role="option"` + `aria-selected`; (7) hover state shows `bg-white/10` | `src/components/layout/__tests__/language-selector.test.tsx`

### Implementation (US2)

- [x] T035 [US2] Create translations module: simple object map with VN and EN strings. Keys: `hero.title` ("Bắt đầu hành trình của bạn cùng SAA 2025.\nĐăng nhập để khám phá!" / "Start your journey with SAA 2025.\nLogin to explore!"), `hero.description`, `login.button` ("LOGIN With Google"), `footer.copyright` ("Bản quyền thuộc về Sun* © 2025" / "Copyright © Sun* 2025"), `error.loginFailed` ("Đăng nhập thất bại. Vui lòng thử lại." / "Login failed. Please try again."). Export `getTranslations(locale: 'vi' | 'en')` function | `src/i18n/translations.ts`
- [x] T036 [US2] Implement LanguageSelector Client Component (`"use client"`): dropdown toggle with flag icon (FlagVnIcon/FlagEnIcon) + label ("VN"/"EN") + ChevronDownIcon (rotates 180deg when open); dropdown options with `role="listbox"`, each option `role="option"` + `aria-selected`; `aria-haspopup="listbox"`, `aria-expanded`, `aria-label="Select language"`; cookie-based persistence (`locale` cookie, read on mount via `document.cookie`); keyboard: Escape closes, arrow keys navigate; hover state `bg-white/10` on trigger; dropdown animation: `opacity + translateY 150ms ease-out`; per design-style: h-56, p-4, rounded, gap-0.5 | `src/components/layout/language-selector.tsx`
- [x] T037 [US2] Update Header to replace placeholder with `<LanguageSelector />`, pass current locale | `src/components/layout/header.tsx`
- [x] T038 [US2] Update LoginHero to accept `locale` prop and use translations for hero title, content text | `src/components/login/login-hero.tsx`
- [x] T039 [US2] Update LoginButton to accept `locale` prop and use translations for button label | `src/components/login/login-button.tsx`
- [x] T040 [US2] Update ErrorMessage to accept `locale` prop and use translations for error text | `src/components/login/error-message.tsx`
- [x] T041 [US2] Update Footer to accept `locale` prop and use translations for copyright text | `src/components/layout/footer.tsx`
- [x] T042 [US2] Update Login page to read `locale` cookie from request, pass locale to all components | `src/app/(auth)/login/page.tsx`
- [x] T043 [US2] Run `yarn test` — all US1 + US2 tests must pass (green)
- [x] T044 [US2] Run `yarn build` — verify no TypeScript errors

**Checkpoint**: User Stories 1 & 2 complete. Login works with language switching.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility audit, performance, responsive QA, edge case hardening

- [x] T045 [P] Accessibility audit: verify all ARIA attributes match spec requirements table (Login Button: `aria-label`, `aria-busy`; Language Selector: `aria-haspopup`, `aria-expanded`; Language Dropdown: `role="listbox"`, `role="option"`, `aria-selected`; Key Visual: `alt="ROOT FURTHER - Sun Annual Awards 2025"`; Logo: `alt="Sun Annual Awards 2025"`; Background: `alt=""` + `aria-hidden="true"`; Error: `role="alert"` + `aria-live="assertive"`)
- [x] T046 [P] Keyboard navigation end-to-end: verify Tab order (Logo skip → Language Selector → Login Button), Enter/Space activates buttons, Escape closes dropdown, arrow keys navigate dropdown options
- [x] T047 [P] Performance optimization: background image uses `priority` prop on `<Image>` for LCP, key visual uses default lazy loading, verify LCP < 2s target; check background image is < 200KB WebP
- [x] T048 [P] Responsive QA across all 3 breakpoints: mobile (< 768px) — full-width button, reduced padding/fonts, 64px header; tablet (768-1024px) — intermediate sizing; desktop (> 1024px) — full spec per design-style.md; verify touch targets ≥ 44x44px on mobile
- [x] T049 Run final `yarn lint` and fix all issues
- [x] T050 Run final `yarn build` — clean production build with no errors or warnings

**Checkpoint**: Feature complete. All acceptance scenarios pass, accessible, performant, responsive.

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup) ──→ Phase 2 (Foundation) ──→ Phase 3 (US1: Google Login) ──→ Phase 4 (US2: Language) ──→ Phase 5 (Polish)
                                                        │
                                                        └── MVP STOP POINT
```

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundation)**: Depends on Phase 1 (test framework must be ready for TDD) — **BLOCKS all user stories**
- **Phase 3 (US1)**: Depends on Phase 2 (middleware + callback must exist for OAuth flow)
- **Phase 4 (US2)**: Depends on Phase 3 (UI components must exist to add translation props)
- **Phase 5 (Polish)**: Depends on Phase 4 (all features must be implemented)

### Within Each User Story

1. Tests MUST be written and FAIL before implementation (TDD mandate)
2. Shared components (icons) before feature components
3. Leaf components (LoginButton, ErrorMessage) before composite components (LoginHero)
4. Components before page assembly
5. `yarn test` pass before `yarn build` check

### Parallel Opportunities

**Phase 1**: T007 and T008 can run in parallel (different files: `layout.tsx` vs `globals.css`)

**Phase 2**: T009 and T010 can run in parallel (different test files). T011 can be done with either.

**Phase 3 Tests**: T016, T017, T018, T019, T020 — all 5 test files can be written in parallel

**Phase 3 Implementation**: T021 (icons), T022 (LoginButton), T023 (ErrorMessage), T025 (Header), T026 (Footer) — these 5 touch different files and can run in parallel. T024 (LoginHero) and T027 (Login page) must be sequential (depend on leaf components).

**Phase 4 Tests**: T033 and T034 can run in parallel

**Phase 5**: T045, T046, T047, T048 — all 4 can run in parallel

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 (Setup) + Phase 2 (Foundation)
2. Complete Phase 3 (User Story 1 — Google Login) ← **MVP**
3. **STOP and VALIDATE**: Test full OAuth flow end-to-end
4. Deploy if ready — users can log in with Google
5. Continue to Phase 4 (Language Switching) as enhancement

### Incremental Delivery

1. Setup + Foundation → verify auth infrastructure
2. Add US1 (Google Login) → Test → Deploy MVP
3. Add US2 (Language Switching) → Test → Deploy
4. Polish → Final QA → Production release

---

## Notes

- Commit after each task or logical group using conventional commits (`feat:`, `test:`, `chore:`)
- Run `yarn test` before moving to next phase
- All imports MUST use `@/*` path alias (constitution Principle II)
- All components Server Components by default; only use `"use client"` for interactive ones (constitution Principle VI)
- Existing `src/libs/supabase/` files are NOT modified — use as-is
- Mark tasks complete as you go: `- [x] T001 ...`
