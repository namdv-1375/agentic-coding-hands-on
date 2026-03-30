# Tasks: Countdown Prelaunch Page

**Frame**: `2268:35127-countdown-prelaunch-page`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2)
- **|**: File path affected by this task

---

## Phase 1: Setup (Asset Preparation)

**Purpose**: Source assets and scaffold route structure

- [x] T001 Source "Digital Numbers" LED font file (.ttf or .woff2) and place in `public/fonts/DigitalNumbers-Regular.ttf`. Alternative open-source fonts: "Digital-7" or "DSEG". Must support digits 0-9 with 7-segment LED appearance.
- [x] T002 Verify background image exists at `public/images/bg-keyvisual.webp` — same "ROOT FURTHER" artwork used by homepage. If missing, download from Figma using `get_media_files` (fileKey: `9ypp4enmFmdK3YAFJLIu6C`, frameId: `2268:35127`).
- [x] T003 [P] Create route directory structure — scaffold empty files: | `src/app/countdown/page.tsx`, `src/app/countdown/error.tsx`, `src/app/countdown/loading.tsx`
- [x] T004 [P] Create component directory structure — scaffold empty files: | `src/components/countdown/digit-card.tsx`, `src/components/countdown/countdown-unit.tsx`, `src/components/countdown/countdown-timer.tsx`

**Checkpoint**: All assets available, file structure ready

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Font loader and middleware — MUST complete before UI work

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Create Digital Numbers font loader using `next/font/local` in countdown page. Configure: `src` pointing to `public/fonts/DigitalNumbers-Regular.ttf` (relative path from calling file), `variable: '--font-digital-numbers'`, `fallback: ['monospace']`, `display: 'swap'`. Export font variable for use in components. | `src/app/countdown/page.tsx`
- [x] T006 Write middleware prelaunch redirect tests. Test cases: (1) Pre-event: GET `/` → 302 to `/countdown`, (2) Post-event: GET `/countdown` → 302 to `/`, (3) Pre-event: GET `/login` → no redirect, (4) Pre-event: GET `/api/auth/callback` → no redirect, (5) Prelaunch check executes BEFORE auth check. Mock `Date.now()` and `NEXT_PUBLIC_EVENT_DATETIME`. | `src/__tests__/middleware-prelaunch.test.ts`
- [x] T007 Update middleware with prelaunch redirect logic. Add `"/countdown"` to `PUBLIC_ROUTES`. Insert two-way redirect BEFORE auth check: (1) `isPrelaunch && pathname === "/"` → redirect `/countdown`, (2) `!isPrelaunch && pathname === "/countdown"` → redirect `/`. Use `new Date(process.env.NEXT_PUBLIC_EVENT_DATETIME)` for event date. Scope: only redirect `/` path, not `/login` or `/api/*`. | `src/middleware.ts`

**Checkpoint**: Font loaded, middleware routing works — UI implementation can begin

---

## Phase 3: User Story 1 — Countdown Timer Display (Priority: P1) 🎯 MVP

**Goal**: Display fullscreen countdown page with LED digital timer showing Days, Hours, Minutes that updates in realtime and auto-redirects when expired.

**Independent Test**: Visit `/countdown`, verify title "Sự kiện sẽ bắt đầu sau" is visible, 3 countdown units (DAYS, HOURS, MINUTES) display with LED digits, timer ticks every minute, and redirect occurs at expiry.

### Tests (US1) — TDD: Write FIRST, must FAIL before implementation

- [x] T008 [P] [US1] Write DigitCard tests: (1) renders single digit in glass-morphism card, (2) displays digit text with Digital Numbers font, (3) card has correct dimensions 77x123px, border #FFEA9E, opacity 0.5, backdrop-blur, (4) accepts `digit` prop (0-9 string). | `src/__tests__/countdown/digit-card.test.tsx`
- [x] T009 [P] [US1] Write CountdownUnit tests: (1) renders 2 DigitCards for a two-digit value (e.g., value=5 → "0","5"), (2) displays label text (e.g., "DAYS"), (3) pads single digits with leading zero, (4) handles value=0 → "0","0". | `src/__tests__/countdown/countdown-unit.test.tsx`
- [x] T010 [P] [US1] Write CountdownTimer tests: (1) calculates correct days/hours/minutes from NEXT_PUBLIC_EVENT_DATETIME, (2) renders 3 CountdownUnits with labels DAYS/HOURS/MINUTES, (3) timer ticks — after advancing 60s, minutes decreases by 1, (4) hours rollover: 01:00 → 00:59, (5) days rollover: 01:00:00 → 00:23:59, (6) when countdown ≤ 0, calls router.push("/"), (7) two-digit zero-padded format. Use `vi.useFakeTimers()`, mock `next/navigation`. | `src/__tests__/countdown/countdown-timer.test.tsx`
- [x] T011 [P] [US1] Write countdown page tests: (1) renders background image with Next.js Image (fill, priority), (2) renders gradient overlay with 18deg gradient, (3) renders title "Sự kiện sẽ bắt đầu sau" as h1 with italic, (4) renders CountdownTimer component, (5) page is fullscreen (min-h-screen), no header/footer. | `src/__tests__/countdown/countdown-page.test.tsx`

### Implementation (US1)

- [x] T012 [P] [US1] Implement DigitCard component. Props: `digit: string` (single character 0-9). Styles from design-style.md: `w-[77px] h-[123px]`, `rounded-xl`, `border-[0.75px] border-[#FFEA9E]`, `opacity-50`, `backdrop-blur-[25px]`, gradient bg `linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%)`. Digit text: Digital Numbers font ~74px, white, centered. | `src/components/countdown/digit-card.tsx`
- [x] T013 [P] [US1] Implement CountdownUnit component. Props: `value: number`, `label: string`. Split value into tens/ones digits (e.g., 5 → ["0","5"]). Render 2 DigitCards in a row (gap: 21px) + label below (gap: 21px). Label: Montserrat 36px bold white. Unit container: 175px wide, flex-col, items-start. | `src/components/countdown/countdown-unit.tsx`
- [x] T014 [US1] Implement CountdownTimer client component (`"use client"`). Read `NEXT_PUBLIC_EVENT_DATETIME` env var. State: `{ days, hours, minutes }`. `calculateTimeLeft()`: compute diff in ms, convert to days/hours/minutes, clamp to 0. `useEffect` with `setInterval(1000ms)` — recalculate every second for smooth minute transitions. When expired (`isExpired`): call `router.push("/")`. Render 3 CountdownUnits in flex-row (gap: 60px). Add `role="timer"` and `aria-live="polite"`. | `src/components/countdown/countdown-timer.tsx`
- [x] T015 [US1] Implement countdown page (Server Component). Layout: (1) `<div>` page container: `min-h-screen bg-[#00101A] relative overflow-hidden`, (2) `<Image>` background: `fill`, `priority`, `src="/images/bg-keyvisual.webp"`, `aria-hidden="true"`, z-0, (3) `<div>` gradient overlay: `absolute inset-0 z-[1]`, inline style `background: linear-gradient(18deg, #00101A 15.48%, rgba(0,18,29,0.46) 52.13%, rgba(0,19,32,0) 63.41%)`, (4) `<main>` content: `relative z-10 flex flex-col items-center justify-center min-h-screen`, padding `lg:px-[144px] lg:py-24`, gap `gap-6`, (5) `<h1>` title: "Sự kiện sẽ bắt đầu sau", Montserrat bold italic, `lg:text-4xl lg:leading-[48px]` white centered, (6) `<CountdownTimer />`. Apply Digital Numbers font variable from font loader. | `src/app/countdown/page.tsx`

**Checkpoint**: US1 complete — countdown page displays and ticks correctly on desktop

---

## Phase 4: User Story 2 — Responsive Mobile/Tablet (Priority: P2)

**Goal**: Countdown page renders correctly on mobile (<768px) and tablet (768-1024px) viewports with appropriately scaled components.

**Independent Test**: View `/countdown` at 375px, 768px, and 1440px viewports — digit cards, title, and labels scale correctly while remaining readable.

### Implementation (US2)

- [x] T016 [US2] Add mobile-first responsive styles to DigitCard. Base (mobile): `w-[48px] h-[77px]`, digit text `text-[46px]`. Tablet (`md:`): `w-[60px] h-[96px]`, digit text `text-[58px]`. Desktop (`lg:`): `w-[77px] h-[123px]`, digit text `text-[74px]`. | `src/components/countdown/digit-card.tsx`
- [x] T017 [US2] Add mobile-first responsive styles to CountdownUnit. Base (mobile): digit gap `gap-2` (8px), label `text-base leading-6` (16px). Tablet (`md:`): label `text-2xl leading-8` (24px). Desktop (`lg:`): digit gap `gap-[21px]`, label `text-4xl leading-[48px]` (36px), unit width `w-[175px]`. | `src/components/countdown/countdown-unit.tsx`
- [x] T018 [US2] Add mobile-first responsive styles to CountdownTimer. Base (mobile): unit gap `gap-6` (24px). Tablet (`md:`): `gap-10` (40px). Desktop (`lg:`): `gap-[60px]`. | `src/components/countdown/countdown-timer.tsx`
- [x] T019 [US2] Add mobile-first responsive styles to page layout. Base (mobile): content padding `px-4 py-6`, title `text-xl leading-7 italic font-bold`, `min-h-screen` + `min-h-svh`. Tablet (`md:`): padding `px-16 py-12`, title `text-[28px] leading-9`. Desktop (`lg:`): padding `px-[144px] py-24`, title `text-4xl leading-[48px]`. | `src/app/countdown/page.tsx`

**Checkpoint**: US1 + US2 complete — page works across all viewports

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Animations, accessibility, edge cases, error/loading states

### Animations

- [x] T020 [P] Add page fade-in animation on load. Define CSS keyframe `fadeInUp`: opacity 0→1, translateY 20px→0, duration 500ms, ease-out. Apply to content `<main>` container via Tailwind `animate-` class or inline style. | `src/app/countdown/page.tsx`
- [x] T021 [P] Add digit crossfade transition on value change. When a digit value changes, apply CSS transition `opacity` 300ms ease-in-out. Use React key prop or state-driven transition to trigger re-render with fade effect. | `src/components/countdown/digit-card.tsx`

### Accessibility

- [x] T022 Verify and finalize accessibility attributes: (1) `role="timer"` on CountdownTimer container, (2) `aria-live="polite"` on timer for screen reader updates, (3) `aria-hidden="true"` on background Image and gradient overlay, (4) `<h1>` tag for title (heading hierarchy), (5) white-on-dark contrast passes WCAG AA. | `src/components/countdown/countdown-timer.tsx`, `src/app/countdown/page.tsx`

### Edge Cases

- [x] T023 Handle expired countdown on initial load. In CountdownTimer: if `calculateTimeLeft()` returns ≤ 0 on mount, immediately call `router.push("/")` — do not render countdown. This covers users visiting `/countdown` after the event started (client-side fallback; middleware handles server-side). | `src/components/countdown/countdown-timer.tsx`
- [x] T024 Handle missing/invalid `NEXT_PUBLIC_EVENT_DATETIME`. If env var is undefined or not a valid date: display 00 DAYS 00 HOURS 00 MINUTES (zeros). Log warning to console. Do not crash. | `src/components/countdown/countdown-timer.tsx`
- [x] T025 Verify font fallback. Ensure Digital Numbers font declaration includes `monospace` as fallback in both `next/font/local` config and CSS `font-family`. If font file fails to load, countdown digits should render in system monospace. | `src/app/countdown/page.tsx`

### Error & Loading States

- [x] T026 [P] Implement loading.tsx — dark background (#00101A) with centered skeleton. Show 6 placeholder digit cards using `animate-pulse` (2 per unit × 3 units) and 3 label placeholders. Match page layout (fullscreen, centered). Reference existing `src/app/loading.tsx` pattern. | `src/app/countdown/loading.tsx`
- [x] T027 [P] Implement error.tsx — dark error boundary with retry. Client component. Display "Không thể tải trang đếm ngược" message. Show "Thử lại" button calling `reset()`. Dark theme (#00101A bg, white text, #FFEA9E button). Reference existing `src/app/error.tsx` pattern. | `src/app/countdown/error.tsx`

### Final Verification

- [x] T028 Run `yarn lint` and fix all ESLint issues across countdown files.
- [x] T029 Run `yarn build` to verify Cloudflare Workers compatibility — no Node.js-only APIs, no build errors.
- [ ] T030 Manual QA: verify all success criteria from spec.md — (SC-001) timer ticks every minute, (SC-002) values match expected time, (SC-003) renders on 375px/768px/1440px, (SC-004) Lighthouse ≥ 95, (SC-005) redirect within 5s of expiry.

**Checkpoint**: Feature complete — all user stories, edge cases, and polish done

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup) → Phase 2 (Foundation) → Phase 3 (US1) → Phase 4 (US2) → Phase 5 (Polish)
                                              ↓
                                    [US1 MUST complete before US2]
                                    [US2 applies responsive to US1 components]
```

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundation (Phase 2)**: Depends on Phase 1 (font file must exist for loader)
- **US1 (Phase 3)**: Depends on Phase 2 (font loader + middleware must work)
- **US2 (Phase 4)**: Depends on Phase 3 (responsive styles applied to existing components)
- **Polish (Phase 5)**: Depends on Phase 4 (all components exist with responsive styles)

### Within Each User Story

- Tests (T008-T011) MUST be written and FAIL before implementation (T012-T015)
- DigitCard before CountdownUnit (unit depends on card)
- CountdownUnit before CountdownTimer (timer depends on unit)
- All components before page.tsx (page imports timer)

### Parallel Opportunities

**Phase 1**: T003 ∥ T004 (scaffolding different directories)
**Phase 3 Tests**: T008 ∥ T009 ∥ T010 ∥ T011 (all test files are independent)
**Phase 3 Impl**: T012 ∥ T013 (DigitCard and CountdownUnit can start in parallel; both are leaf components)
**Phase 5**: T020 ∥ T021 ∥ T026 ∥ T027 (all modify different files)

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (Setup + Foundation)
2. Complete Phase 3 (US1 — Countdown Timer on desktop)
3. **STOP and VALIDATE**: Visit `/countdown`, verify timer displays and ticks
4. Deploy if ready — desktop-only is acceptable MVP

### Incremental Delivery

1. Setup + Foundation → Middleware works, font loads
2. Add US1 (Phase 3) → Test → Deploy (desktop countdown)
3. Add US2 (Phase 4) → Test → Deploy (responsive)
4. Add Polish (Phase 5) → Test → Deploy (animations, a11y, edge cases)

---

## Notes

- Constitution III mandates TDD: tests in Phase 3 MUST be written before implementation
- Timer uses 1-second `setInterval` for smooth minute transitions (spec says minimum 60s, but 1s gives better UX)
- All styles use mobile-first approach: base = mobile, `md:` = tablet, `lg:` = desktop (per constitution IV)
- Font file is an external asset dependency — Phase 1 T001 blocks all subsequent work
- Existing homepage countdown (`src/components/homepage/countdown.tsx`) uses different design — do NOT reuse components, but `calculateTimeLeft()` logic pattern is reusable
- Commit after each task or logical group; run tests before moving to next phase
- Mark tasks complete as you go: `[x]`
