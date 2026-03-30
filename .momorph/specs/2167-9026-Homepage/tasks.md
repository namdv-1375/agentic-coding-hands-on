# Tasks: Homepage

**Frame**: `2167:9026-Homepage`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3, US4, US5)
- **|**: File path affected by this task

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Asset preparation, environment configuration, and project scaffolding

- [x] T001 Add `NEXT_PUBLIC_EVENT_DATETIME=2025-12-26T18:00:00+07:00` to environment | `.env.development`
- [ ] T002 [P] Download award category images (6 WebP files) from Figma and place in `public/images/awards/` | `public/images/awards/`
- [ ] T003 [P] Download KUDOS illustration image from Figma and place in `public/images/` | `public/images/`
- [ ] T004 [P] Verify `bg-keyvisual.webp` works for homepage hero or download homepage-specific variant | `public/images/`

**Checkpoint**: Assets and environment ready

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Types, static data, icons, CSS, translations, loading/error states — required by ALL user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 [P] Create TypeScript interfaces (AwardCategory, EventConfig, NavItem) | `src/types/homepage.ts`
- [x] T006 [P] Create static award categories data array (6 awards: Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP) with name, slug, description, imageUrl fields | `src/components/homepage/awards-data.ts`
- [x] T007 [P] Create static content text for B4 section with vi/en i18n (Root Further paragraphs + quote) | `src/components/homepage/content-data.ts`
- [x] T008 [P] Add homepage translation keys to translations file: nav links (About SAA 2025, Awards Information, Sun* Kudos), countdown labels (DAYS, HOURS, MINUTES), award names, footer links (Tiêu chuẩn chung), section titles, CTA button labels, event info labels, Kudos section text | `src/i18n/translations.ts`
- [x] T009 [P] Add new icon components: BellIcon (20x20), ArrowUpRightIcon (24x24), PencilIcon (24x24), SAAMiniIcon (24x24), UserAvatarIcon (40x40 container) — follow existing pattern in icons.tsx | `src/components/ui/icons.tsx`
- [x] T010 [P] Add `.gradient-homepage-overlay` CSS class for 12deg gradient: `linear-gradient(12deg, #00101A 23.7%, rgba(0,18,29,0.46) 38.34%, rgba(0,19,32,0) 48.92%)` | `src/app/globals.css`
- [x] T011 [P] Create loading skeleton for Homepage (dark bg, shimmer placeholders for hero/countdown/awards) | `src/app/(protected)/loading.tsx`
- [x] T012 [P] Create error boundary for Homepage with retry button | `src/app/(protected)/error.tsx`

**Checkpoint**: Foundation ready — user story implementation can now begin

---

## Phase 3: User Story 1 + User Story 4 — Hero + Countdown + Header Navigation (Priority: P1) 🎯 MVP

**Goal**: Render the full homepage layout with hero section (ROOT FURTHER title, countdown timer, event info, CTA buttons) and authenticated header (nav links, notification bell, language selector, user avatar with profile dropdown)

**Independent Test**: Navigate to `/` after login → verify header with nav links + active state, hero section with "ROOT FURTHER" title, "Comming soon" label, countdown timer counting down, event time/location info, CTA buttons

### Tests (US1 + US4)

- [x] T013 [P] [US1] Write countdown timer tests: correct days/hours/minutes for future event, shows "00" when expired, hides "Comming soon" when expired, handles missing/invalid env var, exact event time shows 00:00:00 | `src/components/homepage/__tests__/countdown.test.tsx`
- [x] T014 [P] [US4] Write authenticated header tests: renders logo + nav links + controls, selected nav link has yellow text + underline + glow, hover state shows bg highlight, notification bell renders with badge, language selector renders, user avatar renders, profile dropdown shows "Admin Dashboard" for admin role | `src/components/homepage/__tests__/authenticated-header.test.tsx`
- [x] T015 [P] [US4] Write nav link tests: renders normal state (white text), renders hover state (bg highlight, rounded), renders selected state (yellow text, underline, text-shadow glow), correct padding 8px 12px for all states | `src/components/homepage/__tests__/nav-link.test.tsx`
- [x] T016 [P] [US1] Write CTA buttons tests: "ABOUT AWARDS" renders as primary filled button (bg #FFEA9E, dark text), "ABOUT KUDOS" renders as outline button (transparent bg, white border), both render ArrowUpRightIcon, correct navigation targets | `src/components/homepage/__tests__/cta-buttons.test.tsx`

### Frontend (US1 + US4)

- [x] T017 [P] [US4] Implement NavLink component with 3 states: normal (white text), hover (bg rgba(255,234,158,0.1) rounded-sm), selected (color #FFEA9E, border-bottom, text-shadow glow). Use `usePathname()` for active detection. Props: href, label, isActive. Padding: 8px 12px. Font: Montserrat 14px/700 | `src/components/homepage/nav-link.tsx`
- [x] T018 [US4] Implement AuthenticatedHeader as Client Component ("use client"): fixed top-0, h-80px, bg rgba(16,20,23,0.8), backdrop-blur-[12px], z-50, px-144. LeftGroup: logo 52x48 (click→home) + NavLinks (gap:24) with "About SAA 2025", "Awards Information", "Sun* Kudos". RightGroup (gap:16): BellIcon (40x40 with red badge 8px #D4271D), reuse `<LanguageSelector>`, UserAvatarIcon (40x40 with profile dropdown: Profile, Sign out, Admin Dashboard conditionally by user role prop). Manage dropdown states with useState | `src/components/homepage/authenticated-header.tsx`
- [x] T019 [P] [US1] Implement CountdownDigit component: 51.2x82px box, border 0.5px solid #FFEA9E, glass bg gradient (rgba(255,255,255,0.15) → rgba(255,255,255,0.05)), font Montserrat 48px/700 white, centered text | `src/components/homepage/countdown-digit.tsx`
- [x] T020 [P] [US1] Implement EventInfo component: flex col gap-8. Row items: label (Montserrat 16px/400 white) + value (Montserrat 20px/700 #FFEA9E). Show "Thời gian:", "Địa điểm:", "Tường thuật trực tiếp qua sóng Livestream". Use translations for i18n | `src/components/homepage/event-info.tsx`
- [x] T021 [P] [US1] Implement CTAButtons component: flex row gap-24. "ABOUT AWARDS" = primary filled (bg #FFEA9E, text #00101A, min-w 276px, h 60px, radius 8px, hover: bg #FFD54F + shadow). "ABOUT KUDOS" = outline (transparent bg, border white, text white, hover: fills to #FFEA9E). Both: Montserrat 22px/700, ArrowUpRightIcon, Link to /awards-information and /sun-kudos respectively | `src/components/homepage/cta-buttons.tsx`
- [x] T022 [US1] Implement Countdown as Client Component ("use client"): reads `NEXT_PUBLIC_EVENT_DATETIME`, calculates days/hours/minutes with useEffect interval (every 60s). Shows "Comming soon" label (Montserrat 24px/500) when not expired, hidden when expired. Renders 6 CountdownDigit boxes (2 per unit) in flex row gap-16. Unit labels: "DAYS", "HOURS", "MINUTES" (Montserrat 16px/700, letter-spacing 2px, uppercase). Below: EventInfo + CTAButtons. `aria-live="polite"`, `aria-label="Countdown to event"` | `src/components/homepage/countdown.tsx`
- [x] T023 [US1] Implement HomepageClient as Client Component ("use client"): client wrapper managing locale state with useState (same pattern as LoginPageClient). Reads initial locale from cookie. Wraps children and passes locale down | `src/components/homepage/homepage-client.tsx`
- [x] T024 [US1] Update page.tsx Server Component: read user session via `supabase.auth.getUser()`, redirect to /login if no user. Read locale from cookies. Render layout: background keyvisual image (absolute, z-0, h-1392px, priority for LCP) → gradient overlay div (absolute, z-1, h-1480px, `.gradient-homepage-overlay`) → `<AuthenticatedHeader>` (pass locale + user role) → main content container (relative, z-10, px-144, py-96, flex col, gap-120, items-center) with: Hero section (1224px, flex col gap-40) containing ROOT FURTHER image + `<Countdown>`, remaining sections as placeholders for Phase 4+5. Wrap in `<HomepageClient>` | `src/app/(protected)/page.tsx`

**Checkpoint**: US1 + US4 complete — homepage renders with header, hero, countdown, and CTA buttons

---

## Phase 4: User Story 2 — Browse Award Categories (Priority: P2)

**Goal**: Display 6 award categories in a responsive grid with images, titles, descriptions, and detail links

**Independent Test**: Scroll to awards section → verify 6 cards in 3-column grid (desktop), each with image, title (#FFEA9E), 2-line clamped description, "Chi tiết ↗" link. Click card → navigates to `/awards-information#[slug]`

### Tests (US2)

- [x] T025 [P] [US2] Write award card tests: renders image with 1:1 aspect ratio + rounded, renders title in #FFEA9E, renders description with 2-line clamp, renders "Chi tiết" link with ArrowUpRightIcon, links to correct `/awards-information#[slug]`, hover shows elevation effect | `src/components/homepage/__tests__/award-card.test.tsx`
- [x] T026 [P] [US2] Write awards section tests: renders section header ("Sun* annual awards 2025" caption + divider + "Hệ thống giải thưởng" title in Montserrat Alternates), renders exactly 6 award cards, grid layout is 3 columns | `src/components/homepage/__tests__/awards-section.test.tsx`

### Frontend (US2)

- [x] T027 [P] [US2] Implement AwardCard component: flex col gap-16. Image: aspect-square, rounded-lg, overflow-hidden, next/image with lazy loading. Title: Montserrat 20px/700, #FFEA9E. Description: Montserrat 16px/400, white, 2-line clamp (`-webkit-line-clamp: 2`). Link: "Chi tiết" Montserrat 16px/700 white + ArrowUpRightIcon 24x24. Entire card wrapped in `<Link href="/awards-information#[slug]">`. Hover: -translate-y-1 + border glow #FFEA9E/20%. Props: AwardCategory type | `src/components/homepage/award-card.tsx`
- [x] T028 [US2] Implement AwardsSection component: max-w 1224px, flex col gap-80. Header: "Sun* annual awards 2025" (Montserrat 16px/400 white) + 1px #2E3940 divider + "Hệ thống giải thưởng" (Montserrat Alternates 40px/700 #FFEA9E). Grid: CSS Grid 3 cols (desktop), 2 cols (tablet/mobile), gap-24. Import awards data from awards-data.ts, map to 6 AwardCard components | `src/components/homepage/awards-section.tsx`
- [x] T029 [US2] Integrate AwardsSection into page.tsx: add `<AwardsSection>` after Countdown section inside main content container, with proper gap-120 spacing | `src/app/(protected)/page.tsx`

**Checkpoint**: US2 complete — 6 award cards render in responsive grid with navigation

---

## Phase 5: User Story 3 — View Sun* Kudos Section + Content Section (Priority: P3)

**Goal**: Display the "Root Further" content section (B4) and the Sun* Kudos promotional section with CTA

**Independent Test**: Scroll to content section → verify Root Further paragraphs + centered quote. Scroll to Kudos section → verify "Phong trào ghi nhận" label, "ĐIỂM MỚI CỦA SAA 2025" subtitle, "Sun* Kudos" title, description, "Chi tiết" button → navigates to Sun* Kudos page

### Tests (US3)

- [x] T030 [P] [US3] Write kudos section tests: renders "Phong trào ghi nhận" label, renders "ĐIỂM MỚI CỦA SAA 2025" subtitle (Montserrat 12px/700, uppercase, letter-spacing 1px), renders "Sun* Kudos" title in Montserrat Alternates, renders description text, renders "Chi tiết" button (bg #FFEA9E, radius 4px), button links to Sun* Kudos page, renders KUDOS watermark/illustration on right side | `src/components/homepage/__tests__/kudos-section.test.tsx`

### Frontend (US3)

- [x] T031 [P] [US3] Implement ContentSection component (Server Component): max-w 1152px, px-104, py-120, rounded-lg, flex col gap-32. ROOT FURTHER watermark image on right side (aria-hidden="true"). Vietnamese paragraphs (Montserrat 16px/400/28px white) from content-data.ts. Centered quote: "A tree with deep roots fears no storm" (Montserrat 20px/700/32px white). Use locale prop for i18n | `src/components/homepage/content-section.tsx`
- [x] T032 [P] [US3] Implement KudosSection component (Server Component): max-w 1224px, min-h 500px, rounded-[16px], bg #0B1820, flex row, padding 48px. Left side (flex col gap-16): "Phong trào ghi nhận" (Montserrat 16px/400), "ĐIỂM MỚI CỦA SAA 2025" (Montserrat 12px/700/16px, uppercase, letter-spacing 1px), "Sun* Kudos" (Montserrat Alternates 40px/700 #FFEA9E), description (Montserrat 14px/400/24px white), "Chi tiết" button (127x56, bg #FFEA9E, radius 4px, Montserrat 16px/700 #00101A, Link to /sun-kudos). Right side: KUDOS watermark/illustration (310x67, #DBD1C1) | `src/components/homepage/kudos-section.tsx`
- [x] T033 [US3] Integrate ContentSection and KudosSection into page.tsx: add `<ContentSection>` after hero section and `<KudosSection>` after AwardsSection, maintaining gap-120 spacing between all major sections | `src/app/(protected)/page.tsx`

**Checkpoint**: US3 complete — Content and Kudos sections render with correct layout and navigation

---

## Phase 6: User Story 5 — Widget Button + Footer (Priority: P3)

**Goal**: Display floating widget button and homepage-specific footer with extra nav links

**Independent Test**: Verify pill-shaped yellow button (106x64px) fixed at bottom-right. Verify footer with logo (69x64), nav links (About SAA 2025, Award Information, Sun* Kudos, Tiêu chuẩn chung), and copyright text

### Tests (US5)

- [x] T034 [P] [US5] Write widget button tests: renders with fixed position, renders PencilIcon + "/" separator + SAAMiniIcon, has bg #FFEA9E and pill shape (border-radius 9999px), has aria-label="Quick actions", click handler fires | `src/components/homepage/__tests__/widget-button.test.tsx`
- [x] T035 [P] [US5] Write homepage footer tests: renders logo 69x64, renders 4 nav links (About SAA 2025, Award Information, Sun* Kudos, Tiêu chuẩn chung), renders copyright "Bản quyền thuộc về Sun* © 2025", border-top 1px #2E3940, correct padding 40px 90px | `src/components/homepage/__tests__/homepage-footer.test.tsx`

### Frontend (US5)

- [x] T036 [P] [US5] Implement WidgetButton as Client Component ("use client"): fixed, bottom-24px, right-24px, 106x64px, bg #FFEA9E, rounded-full (9999px), z-40, flex row gap-8, padding 16px. Content: PencilIcon + "/" text (#00101A) + SAAMiniIcon. Hover: scale effect (150ms ease-in-out). aria-label="Quick actions". onClick handler (placeholder for future quick action menu) | `src/components/homepage/widget-button.tsx`
- [x] T037 [P] [US5] Implement HomepageFooter as Server Component: w-full, border-top 1px #2E3940, py-40 px-90, flex row justify-between. LeftGroup (flex row gap-80 items-center): logo 69x64px + NavLinks (flex row gap-24): "About SAA 2025", "Award Information", "Sun* Kudos", "Tiêu chuẩn chung" (Montserrat 16px/700/24px white, letter-spacing 0.15px). Right: "Bản quyền thuộc về Sun* © 2025" (Montserrat Alternates 16px/700 white). Receives locale prop for i18n | `src/components/homepage/homepage-footer.tsx`
- [x] T038 [US5] Integrate WidgetButton and HomepageFooter into page.tsx: add `<WidgetButton>` as fixed overlay and `<HomepageFooter locale={locale}>` after main content container | `src/app/(protected)/page.tsx`

**Checkpoint**: US5 complete — widget button and footer render correctly

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Responsive refinements, accessibility audit, and final quality checks

- [x] T039 [P] Apply mobile responsive styles (< 768px): header px-16 h-64 nav hidden, hero px-16 py-24 gap-24, countdown digit boxes 40x64px font-32px, CTA buttons stack vertically full-width, content px-16 py-40 font-14px, awards grid 2 cols (or 1 col) gap-16, kudos stack vertically, footer px-16 py-24 stacked center-aligned, widget button bottom-16 right-16 slightly smaller | all component files
- [x] T040 [P] Apply tablet responsive styles (768-1023px): header px-48 nav may truncate, hero px-48 gap-32, awards grid 2 cols gap-20, kudos px-32, footer px-48 | all component files
- [x] T041 [P] Accessibility audit: verify all ARIA roles (header role="navigation" aria-label="Main navigation", nav links aria-current="page", countdown aria-live="polite", award cards descriptive alt, notification bell aria-label, user menu aria-haspopup/aria-expanded, widget aria-label, footer role="contentinfo"), keyboard tab order (header → hero CTAs → award cards → kudos CTA → footer), visible focus indicators on all interactive elements | all component files
- [x] T042 [P] Add image loading states: award card image skeleton (aspect-square bg-gray shimmer), header user avatar skeleton (40x40 circle), fallback placeholder for failed images | `src/components/homepage/award-card.tsx`, `src/components/homepage/authenticated-header.tsx`
- [x] T043 Verify animation transitions: CTA buttons (bg-color/color/shadow/transform 150ms ease-in-out), nav links (bg-color 150ms ease-in-out), award cards (transform/shadow 200ms ease-out), widget button (scale 150ms ease-in-out), dropdowns (opacity/translateY 150ms ease-out) | all interactive component files
- [x] T044 Final integration test: verify full page renders correctly with all sections (header → hero → content → awards → kudos → footer → widget), locale switch updates all text, auth redirect works for unauthenticated users | `src/app/(protected)/page.tsx`
- [x] T045 [BUG] Fix footer copyright text alignment: "Bản quyền thuộc về Sun* © 2025" is left-aligned but should be center-aligned per Figma design | `src/components/homepage/homepage-footer.tsx`

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup) ─────────────────────────────────────────────► No deps
     │
     ▼
Phase 2 (Foundation) ────────────────────────────────────────► Depends on Phase 1
     │
     ▼
Phase 3 (US1+US4: Hero + Header) ─── P1 MVP ────────────────► Depends on Phase 2
     │
     ├──► Phase 4 (US2: Awards) ─────── P2 ──────────────────► Depends on Phase 3
     │         │
     │         ▼
     ├──► Phase 5 (US3: Kudos + Content) ─── P3 ─────────────► Depends on Phase 3
     │         │
     │         ▼
     └──► Phase 6 (US5: Widget + Footer) ─── P3 ─────────────► Depends on Phase 3
                │
                ▼
          Phase 7 (Polish) ───────────────────────────────────► Depends on Phase 4+5+6
```

### Within Each User Story

- Tests MUST be written and FAIL before implementation (TDD)
- Leaf components before composite components
- Composite components before page integration
- Story complete before moving to next priority

### Parallel Opportunities

- **Phase 1**: T002, T003, T004 can all run in parallel
- **Phase 2**: T005–T012 can ALL run in parallel (different files, no deps)
- **Phase 3**: T013–T016 (tests) in parallel → T017, T019, T020, T021 (leaf components) in parallel → T018, T022, T023 (composite) → T024 (page integration)
- **Phase 4**: T025, T026 (tests) in parallel → T027 (card) → T028 (section) → T029 (integrate)
- **Phase 5**: T030 (test) in parallel → T031, T032 (components) in parallel → T033 (integrate)
- **Phase 6**: T034, T035 (tests) in parallel → T036, T037 (components) in parallel → T038 (integrate)
- **Phases 4, 5, 6**: Can run in parallel with different developers (all depend only on Phase 3)
- **Phase 7**: T039, T040, T041, T042 can run in parallel

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (Setup + Foundation)
2. Complete Phase 3 (US1 + US4: Hero + Countdown + Header)
3. **STOP and VALIDATE**: Test independently — navigate to `/`, verify header + hero + countdown
4. Deploy if ready — core homepage experience is functional

### Incremental Delivery

1. Setup + Foundation (Phase 1 + 2)
2. US1 + US4 (Phase 3) → Test → Deploy → **MVP complete**
3. US2 (Phase 4: Awards) → Test → Deploy
4. US3 (Phase 5: Kudos + Content) → Test → Deploy
5. US5 (Phase 6: Widget + Footer) → Test → Deploy
6. Polish (Phase 7) → Final Test → Deploy

---

## Notes

- Commit after each task or logical group
- Run tests before moving to next phase
- Update spec.md if requirements change during implementation
- Mark tasks complete as you go: `[x]`
- US1 and US4 are combined in Phase 3 because the header (US4) is required for the homepage layout structure that US1 depends on
- Phases 4, 5, 6 are independent of each other and can be parallelized
- The "Comming soon" label preserves the typo from the Figma design intentionally
- HomepageFooter is a Server Component (not client) — receives locale prop
- Data files are in `src/components/homepage/` (not `src/data/`) per constitution Principle II
