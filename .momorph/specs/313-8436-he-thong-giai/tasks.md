# Tasks: Hệ thống giải thưởng SAA 2025

**Frame**: `313-8436-he-thong-giai`
**Prerequisites**: plan.md (✅), spec.md (✅), design-style.md (✅)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3, US4)
- **|**: File path affected by this task

---

## Phase 1: Setup (Asset Preparation)

**Purpose**: Download assets and create route folder structure

- [ ] T001 Download keyvisual hero banner image from Figma using `get_media_files` tool and save to `public/images/keyvisual-awards.webp`. If not available from Figma, use existing `public/images/bg-keyvisual.webp` as placeholder.
- [ ] T002 Verify existing award badge images in `public/images/awards/` are suitable (336x336px). Confirm all 6 exist: `top-talent.webp`, `top-project.webp`, `top-project-leader.webp`, `best-manager.webp`, `signature-2025-creator.webp`, `mvp.webp`.
- [ ] T003 Create route folder `src/app/(protected)/awards-information/` — this is the first `(protected)` route group in the codebase per Constitution Principle II. No `layout.tsx` needed; the folder is purely organizational.

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Types, static data, i18n keys, and icons required by ALL user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 [P] Create `AwardPrize` and `AwardCategoryDetail` types (extends `AwardCategory` from `@/types/homepage`) | `src/types/awards.ts`
  - `AwardPrize`: `{ amount: string; label: string }`
  - `AwardCategoryDetail extends AwardCategory`: `{ id: string; quantity: number; quantityUnit: string; fullDescription: string; prizes: AwardPrize[] }`
  - Export all types. Do NOT modify `src/types/homepage.ts`.

- [ ] T005 [P] Create static award data array with 6 categories, full multi-paragraph descriptions, quantities, and prizes | `src/components/awards/awards-data.ts`
  - Import `AwardCategoryDetail` from `@/types/awards`
  - Data: Top Talent (10, Đơn vị, 7M), Top Project (02, Tập thể, 15M), Top Project Leader (03, Cá nhân, 7M), Best Manager (01, Cá nhân, 10M), Signature 2025 (01, Cá nhân+Tập thể, 5M/8M with "Hoặc"), MVP (01, Cá nhân, 15M)
  - `name`, `slug`, `imageUrl` MUST match values in `src/components/homepage/awards-data.ts`
  - `fullDescription` values are multi-paragraph text (5+ lines per award) — NOT the same as homepage 1-line descriptions. Use placeholder text matching the design screenshot length if Figma text not available.
  - Export as `AWARDS_DATA: AwardCategoryDetail[]`

- [ ] T006 [P] Add 6 new translation keys to `TranslationKey` type and both `vi`/`en` objects | `src/i18n/translations.ts`
  - Add to `TranslationKey`: `"awards.pageTitle"`, `"awards.quantityLabel"`, `"awards.valueLabel"`, `"awards.orSeparator"`, `"awards.emptyState"`, `"awards.errorMessage"`
  - Vietnamese: `"Hệ thống giải thưởng SAA 2025"`, `"Số lượng giải thưởng:"`, `"Giá trị giải thưởng:"`, `"Hoặc"`, `"Chưa có thông tin giải thưởng"`, `"Không thể tải thông tin giải thưởng"`
  - English: `"SAA 2025 Award System"`, `"Number of awards:"`, `"Award value:"`, `"Or"`, `"No award information available"`, `"Unable to load award information"`
  - Do NOT duplicate existing keys: `awards.caption`, `awards.detail`, `kudos.subtitle`, `kudos.label`, `kudos.title`, `kudos.description`, `kudos.detail` — reuse these directly in components.

- [ ] T007 [P] Add `ArrowRightIcon` SVG component following existing icon pattern (`BellIcon`, `UserAvatarIcon`) | `src/components/ui/icons.tsx`
  - 16x16, `currentColor` fill, exported as named function component
  - Used on CTA "Chi tiết" button (renders as `#00101A` on gold background)

**Checkpoint**: Foundation complete — types, data, i18n, icon all ready. User story implementation can begin.

---

## Phase 3: User Story 1 — Xem tổng quan hệ thống giải thưởng (Priority: P1) 🎯 MVP

**Goal**: Display hero banner, title section, and 6 award categories with complete information (image, title, description, quantity, prize value) on the awards page.

**Independent Test**: Access `/awards-information` as authenticated user → see hero banner, page title "Hệ thống giải thưởng SAA 2025", and all 6 award cards with correct data.

**Covers**: FR-001, FR-004, FR-006, FR-008, FR-009, FR-010, FR-011, TR-002, TR-004, TR-005, TR-006, TR-007

### Tests (US1) — TDD: Write tests FIRST, then implement

- [ ] T008 [P] [US1] Write tests for HeroBanner: renders Next.js Image with correct src/alt, renders gradient overlay div | `src/__tests__/components/awards/hero-banner.test.tsx`
- [ ] T009 [P] [US1] Write tests for SectionTitle: renders sub-title "Sun* Annual Awards 2025" (white, center), divider, main title with `awards.pageTitle` (gold) | `src/__tests__/components/awards/section-title.test.tsx`
- [ ] T010 [P] [US1] Write tests for AwardImage: renders 336x336 image with correct alt, has gold border and glow shadow classes | `src/__tests__/components/awards/award-image.test.tsx`
- [ ] T011 [P] [US1] Write tests for AwardContent: renders title (gold), description (white, justify), dividers, children slot for prize section, has glass-morphism bg class | `src/__tests__/components/awards/award-content.test.tsx`
- [ ] T012 [P] [US1] Write tests for AwardPrizeSection: renders quantity label/number/unit, value label/amount/sub-label; special case: Signature 2025 renders 2 prize tiers with "Hoặc" separator (FR-008) | `src/__tests__/components/awards/award-prize-section.test.tsx`
- [ ] T013 [P] [US1] Write tests for AwardCard: renders AwardImage + AwardContent + AwardPrizeSection in flex-row; has `id={slug}` for deep linking (FR-011); has `aria-labelledby` pointing to title element | `src/__tests__/components/awards/award-card.test.tsx`

### Implementation (US1) — Make tests pass

- [ ] T014 [P] [US1] Implement HeroBanner server component: full-width Next.js Image (h-[547px] on desktop), gradient overlay `linear-gradient(0deg, #00101A -4.23%, rgba(0,19,32,0) 52.79%)`. Props: `imageUrl`, `alt`. Use `priority` prop (above the fold). | `src/components/awards/hero-banner.tsx`
- [ ] T015 [P] [US1] Implement SectionTitle server component: sub-title (`awards.caption`, 24px/32px white center) + divider (1px #2E3940) + main title (`awards.pageTitle`, 57px/64px gold left, letter-spacing -0.25px). Props: `locale`. | `src/components/awards/section-title.tsx`
- [ ] T016 [P] [US1] Implement AwardImage server component: 336x336 Next.js Image, border 1px #FFEA9E, radius 24px, box-shadow `0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287`, `mix-blend-mode: screen`. Props: `imageUrl`, `alt`. Sizes: `(max-width: 768px) 280px, 336px`. | `src/components/awards/award-image.tsx`
- [ ] T017 [P] [US1] Implement AwardContent server component: glass-morphism card `bg-[rgba(0,16,26,0.40)]`, `backdrop-blur-[32px]`, radius 16px, flex-col gap 32px. Title (h2, 24px gold, id for aria-labelledby), description (16px white justify, letter-spacing 0.5px), dividers (1px #2E3940). Children slot for AwardPrizeSection. Fallback: `@supports not (backdrop-filter: blur(1px)) { bg: rgba(0,16,26,0.85) }`. Props: `title`, `description`, `titleId`, `children`. | `src/components/awards/award-content.tsx`
- [ ] T018 [P] [US1] Implement AwardPrizeSection server component: quantity row (label "Số lượng giải thưởng:" 24px gold + number 36px/44px gold + unit 14px white) + divider + value row(s) (label "Giá trị giải thưởng:" 24px gold + amount 24px gold + sub-label 16px white below amount). Handle multiple prizes with "Hoặc" separator (flex-row: line + text 14px white + line). Props: `quantity`, `quantityUnit`, `prizes: AwardPrize[]`, `locale`. | `src/components/awards/award-prize-section.tsx`
- [ ] T019 [US1] Implement AwardCard server component: composes AwardImage + AwardContent (with AwardPrizeSection as children) in flex-row gap 40px. Wrapped in `<section id={award.slug} aria-labelledby={`award-title-${award.slug}`}>`. Uses `flex-1` width for card list (not fixed px). Props: `award: AwardCategoryDetail`, `locale`. | `src/components/awards/award-card.tsx`

### Page Assembly (US1)

- [ ] T020 [US1] Implement awards information page (Server Component): read locale from cookies, get user/role from Supabase, render page structure: `<HomepageClient>` wrapping `<HeroBanner>` + `<main>` containing `<SectionTitle>` + award cards list (render 6 `<AwardCard>` in flex-col gap-80px for now — sidebar integration comes in US2) + `<HomepageFooter>`. Handle empty data state with `awards.emptyState` message. | `src/app/(protected)/awards-information/page.tsx`
- [ ] T021 [P] [US1] Implement loading skeleton: shimmer placeholders matching layout — hero banner block, title section, 2-3 award card skeletons (rounded rectangle 336x336 + content placeholder lines). Keep lightweight. | `src/app/(protected)/awards-information/loading.tsx`
- [ ] T022 [P] [US1] Implement error boundary (`"use client"`): error message using `awards.errorMessage` i18n key, retry button calling `reset()`, styled with gold accent on dark bg. | `src/app/(protected)/awards-information/error.tsx`

**Checkpoint**: US1 complete — page displays hero, title, all 6 award cards with full data, loading skeleton, error boundary. Awards render in a simple list (no sidebar yet). Independently testable by visiting `/awards-information`.

---

## Phase 4: User Story 2 — Điều hướng nhanh bằng sidebar menu (Priority: P1)

**Goal**: Add sticky sidebar navigation with scroll-spy (IntersectionObserver) so users can click to jump to any award and sidebar highlights the currently visible award.

**Independent Test**: Click each sidebar item → page smooth-scrolls to correct award section, sidebar highlights active item. Scroll manually → sidebar auto-updates active state.

**Covers**: FR-002, FR-003, FR-007, TR-004

### Tests (US2) — TDD

- [ ] T023 [P] [US2] Write tests for AwardNavItem: renders label, active state (gold border-bottom, gold text, indicator dot), default state (white text, no border), hover/focus classes present, calls onClick with slug on click | `src/__tests__/components/awards/award-nav.test.tsx`
- [ ] T024 [P] [US2] Write tests for AwardSystemClient: renders AwardNav + 6 AwardCards, clicking nav item calls scrollIntoView with `{ behavior: 'smooth' }`, IntersectionObserver mock triggers activeAwardId update, `isScrolling` flag prevents observer update during programmatic scroll, keyboard nav (ArrowDown/Up moves focus, Enter activates), empty data shows empty state | `src/__tests__/components/awards/award-system-client.test.tsx`

### Implementation (US2) — Make tests pass

- [ ] T025 [P] [US2] Implement AwardNavItem display component: padding 16px, flex items-center gap 4px, font 14px/20px 700. Active: border-bottom 1px #FFEA9E, color #FFEA9E, 8x8 gold indicator dot. Default: color #FFF, radius 4px. Hover: bg `rgba(255,234,158,0.10)`, color #FFEA9E. Focus: outline 2px solid #FFEA9E, offset -2px. Transition 200ms ease-in-out. Props: `label`, `slug`, `isActive`, `onClick`. | `src/components/awards/award-nav-item.tsx`
- [ ] T026 [P] [US2] Implement AwardNav display component: `<nav role="navigation" aria-label="Award categories">`, width 178px, sticky top 80px, flex-col gap 16px. Renders list of AwardNavItem. Props: `items: { label: string; slug: string }[]`, `activeSlug`, `onItemClick: (slug: string) => void`. | `src/components/awards/award-nav.tsx`
- [ ] T027 [US2] Implement AwardSystemClient (`"use client"`): `activeAwardId` state (default: first award slug), `isScrolling` useRef. IntersectionObserver in useEffect: threshold 0.5, observe all `section[id]` elements, update activeAwardId when intersecting (only if `!isScrolling.current`). `handleNavClick(slug)`: set isScrolling=true, scrollIntoView smooth, set activeAwardId, reset isScrolling after ~800ms. Keyboard: onKeyDown on nav — ArrowUp/Down moves focus, Enter activates. Renders `<AwardNav>` sidebar + `<div>` award list (flex-col gap 80px with `<AwardCard>` per award). Handle empty awards → show `awards.emptyState`. Props: `awards: AwardCategoryDetail[]`, `locale`. | `src/components/awards/award-system-client.tsx`

### Integration (US2)

- [ ] T028 [US2] Update page.tsx to use `<AwardSystemClient>` instead of direct award card list. Replace the flat list of AwardCards from T020 with `<AwardSystemClient awards={AWARDS_DATA} locale={locale} />` which renders sidebar + award list together. | `src/app/(protected)/awards-information/page.tsx`

**Checkpoint**: US2 complete — sidebar navigation works with scroll-spy. Click sidebar → smooth scroll to award. Scroll page → sidebar auto-highlights. Keyboard navigation works.

---

## Phase 5: User Story 3 — Truy cập trang Sun* Kudos (Priority: P2)

**Goal**: Display Sun* Kudos promotional block with functional "Chi tiết" CTA button that navigates to `/sun-kudos`.

**Independent Test**: Scroll to bottom of awards list → see Sun* Kudos block with title, description, KUDOS graphic, and "Chi tiết" button. Click button → navigates to `/sun-kudos`.

**Covers**: FR-005, FR-012

### Tests (US3) — TDD

- [ ] T029 [P] [US3] Write tests for SunKudosBlock: renders sub-label (`kudos.subtitle`), label (`kudos.label`), title "Sun* Kudos" (`kudos.title`), description (`kudos.description`), CTA link to `/sun-kudos` with text `awards.detail`, CTA contains ArrowRightIcon, KUDOS watermark text rendered | `src/__tests__/components/awards/sun-kudos-block.test.tsx`

### Implementation (US3) — Make tests pass

- [ ] T030 [US3] Implement SunKudosBlock server component: max-w-[1152px] h-[500px], bg #0F0F0F, radius 16px, flex center. Content side (470px, flex-col gap 32px): sub-label `kudos.subtitle` (14px white), label `kudos.label` (24px white), title `kudos.title` (57px/64px gold, letter-spacing -0.25px), description `kudos.description` (16px white), CTA `<Link href="/sun-kudos">` (bg #FFEA9E, h-56px, px-16, radius 4px, text #00101A 16px 700, gap 8px + ArrowRightIcon, hover: bg #FAE287 -translate-y-px shadow, active: bg #E8D48C, focus: outline 2px #FFEA9E offset 2px, transition 150ms). KUDOS watermark: SVN-Gotham 96px #DBD1C1 or Montserrat fallback (decorative, aria-hidden). Props: `locale`. | `src/components/awards/sun-kudos-block.tsx`

### Integration (US3)

- [ ] T031 [US3] Add `<SunKudosBlock locale={locale} />` to page.tsx inside `<main>` after `<AwardSystemClient>`, within the gap-[120px] flex-col container. | `src/app/(protected)/awards-information/page.tsx`

**Checkpoint**: US3 complete — Sun* Kudos block visible below awards, CTA navigates to `/sun-kudos`.

---

## Phase 6: User Story 4 — Responsive + Polish (Priority: P2)

**Goal**: Ensure page works on mobile (<768px), tablet (768-1024px), and desktop (≥1025px). Add accessibility, deep linking, and performance optimizations.

**Independent Test**: View page at 375px, 768px, 1440px viewports → layout adapts correctly. Navigate via URL hash → scrolls to correct award. Tab through sidebar → keyboard navigation works. Lighthouse ≥ 90.

**Covers**: TR-001, TR-007, TR-008, US4 acceptance scenarios

### Responsive (US4)

- [ ] T032 [P] [US4] Add mobile-first responsive classes to HeroBanner: base h-auto aspect-video, `lg:h-[547px]` | `src/components/awards/hero-banner.tsx`
- [ ] T033 [P] [US4] Add responsive classes to SectionTitle: base title 32px/40px, `lg:text-[57px] lg:leading-[64px]` | `src/components/awards/section-title.tsx`
- [ ] T034 [P] [US4] Add responsive classes to AwardImage: base 280x280 centered, `lg:w-[336px] lg:h-[336px]` | `src/components/awards/award-image.tsx`
- [ ] T035 [P] [US4] Add responsive classes to AwardContent: base w-full, `lg:w-[480px]` | `src/components/awards/award-content.tsx`
- [ ] T036 [P] [US4] Add responsive classes to AwardCard: base flex-col (image on top), `lg:flex-row lg:gap-10` | `src/components/awards/award-card.tsx`
- [ ] T037 [P] [US4] Add responsive classes to AwardSystemClient layout: base flex-col (sidebar hidden or horizontal tabs on top), `lg:flex-row` (sidebar left + content right) | `src/components/awards/award-system-client.tsx`
- [ ] T038 [P] [US4] Add responsive classes to AwardNav: base horizontal scroll tabs, `lg:w-[178px] lg:flex-col lg:sticky lg:top-20` | `src/components/awards/award-nav.tsx`
- [ ] T039 [P] [US4] Add responsive classes to SunKudosBlock: base flex-col h-auto (content stacks above graphic), `lg:flex-row lg:h-[500px]` | `src/components/awards/sun-kudos-block.tsx`
- [ ] T040 [US4] Add responsive classes to page.tsx main container: base px-4, `md:px-12`, `lg:px-[144px]`; base gap-16, `md:gap-20`, `lg:gap-[120px]` | `src/app/(protected)/awards-information/page.tsx`

### Deep Linking

- [ ] T041 [US4] Handle initial URL hash scroll in AwardSystemClient: in useEffect, check `window.location.hash`, if present scroll to element and set as active. Account for header offset (80px). | `src/components/awards/award-system-client.tsx`

### Accessibility

- [ ] T042 [P] [US4] Verify semantic HTML across all components: `<main>` wrapper, `<nav>` for sidebar, `<section>` per award with `aria-labelledby`, `<h1>` for page title, `<h2>` for award names. Fix any gaps. | Multiple files in `src/components/awards/`
- [ ] T043 [P] [US4] Verify all images have meaningful alt text: hero = "ROOT FURTHER", award badges = award name, footer logo = "SAA 2025". Fix any gaps. | Multiple files
- [ ] T044 [US4] Verify touch targets ≥ 44px on mobile: sidebar items (py-16px → ~52px ✅), CTA button (h-56px ✅). Adjust if any interactive element is too small. | Multiple files

### Performance

- [ ] T045 [US4] Verify Next.js Image optimization: hero has `priority`, award images have `loading="lazy"` and `sizes` prop, all use appropriate formats. Run Lighthouse and target ≥ 90 performance score. | Multiple files

**Checkpoint**: All user stories complete — page is fully responsive, accessible, deep-linkable, and performant.

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup) ─────→ Phase 2 (Foundation) ─────→ Phase 3 (US1 🎯 MVP)
                                                         │
                                                         ├──→ Phase 4 (US2) ──→ Phase 5 (US3)
                                                         │                            │
                                                         └────────────────────────────→ Phase 6 (US4 - Polish)
```

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundation)**: Depends on Phase 1 — BLOCKS all user stories
- **Phase 3 (US1)**: Depends on Phase 2 — core page display
- **Phase 4 (US2)**: Depends on Phase 3 — needs AwardCard components to add sidebar
- **Phase 5 (US3)**: Depends on Phase 3 — needs page structure to add SunKudosBlock; can run in parallel with Phase 4
- **Phase 6 (US4)**: Depends on Phases 3+4+5 — responsive/polish across all components

### Within Each User Story

- Tests MUST be written and FAIL before implementation (Constitution Principle III)
- Display/leaf components before composite components
- Component implementation before page integration
- Story checkpoint verification before moving to next phase

### Parallel Opportunities

**Phase 2** (all T004-T007 are [P] — different files, no dependencies):
```
T004 (types) ──┐
T005 (data)  ──┤── All in parallel
T006 (i18n)  ──┤
T007 (icon)  ──┘
```

**Phase 3 Tests** (all T008-T013 are [P]):
```
T008 (hero test)    ──┐
T009 (title test)   ──┤
T010 (image test)   ──┤── All in parallel
T011 (content test) ──┤
T012 (prize test)   ──┤
T013 (card test)    ──┘
```

**Phase 3 Implementation** (T014-T018 are [P], T019 depends on T016-T018):
```
T014 (hero)    ──┐
T015 (title)   ──┤── In parallel
T016 (image)   ──┤
T017 (content) ──┤
T018 (prize)   ──┘
                 │
                 └──→ T019 (card — composes image+content+prize)
                       │
                       └──→ T020 (page) + T021 (loading) + T022 (error)
```

**Phase 4** (T023-T024 tests parallel, T025-T026 impl parallel):
```
T023 (nav test) ──┐     T025 (nav-item) ──┐
T024 (client test)┘     T026 (nav)      ──┘──→ T027 (client) ──→ T028 (integrate)
```

**Phase 6 Responsive** (T032-T039 all [P] — different files):
```
T032-T039: All 8 responsive tasks can run in parallel
```

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (Setup + Foundation)
2. Complete Phase 3 (US1 — Display Awards)
3. **STOP and VALIDATE**: Visit `/awards-information` → verify hero, title, 6 award cards render correctly
4. Deploy MVP if ready

### Incremental Delivery

1. Phase 1+2 → Foundation ready
2. Phase 3 (US1) → Awards display ✅ → Test → Deploy
3. Phase 4 (US2) → Sidebar navigation ✅ → Test → Deploy
4. Phase 5 (US3) → Sun* Kudos CTA ✅ → Test → Deploy
5. Phase 6 (US4) → Responsive + Polish ✅ → Test → Final deploy

---

## Notes

- **TDD is mandatory** (Constitution Principle III) — all test tasks precede their implementation tasks
- **Commit convention**: Use `feat(awards):` prefix for all commits (Constitution Development Workflow)
- Mark tasks complete as you go: `- [x] T###`
- Run `yarn lint` after each phase (Constitution Development Workflow step 4)
- Run tests (`yarn test`) before moving to next phase
- Files MUST NOT exceed 300 lines (Constitution Principle I) — split if needed
- All responsive CSS is mobile-first: base → `md:` → `lg:` (Constitution Principle IV)
