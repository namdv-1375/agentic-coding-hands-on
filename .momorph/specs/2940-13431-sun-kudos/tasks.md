# Tasks: Sun* Kudos

**Frame**: `2940:13431-Sun* Kudos - Live board`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1-US11)
- **|**: File path affected by this task

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization, database schema, assets, and dependencies

- [ ] T001 Verify `profiles` table exists in Supabase with required columns (full_name, avatar_url, badge, title, department, star_count); create or ALTER if missing | supabase/migrations/20260318_000_verify_or_create_profiles_table.sql
- [x] T002 Install `embla-carousel-react` v8.6+ and `zod` dependencies | package.json
- [ ] T003 [P] Create migration: `hashtags` table (id, name, is_active) with RLS SELECT policy and seed data (#Dedicated, #Inspiring, #Creative, #Innovative, #TeamPlayer) | supabase/migrations/20260318_001_create_hashtags_table.sql
- [ ] T004 [P] Create migration: `departments` table (id, name, is_active) with RLS SELECT policy and seed data | supabase/migrations/20260318_002_create_departments_table.sql
- [ ] T005 Create migration: `kudos` table (id, sender_id, receiver_id, message, category, created_at, updated_at) with indexes and RLS policies (SELECT all, INSERT sender_id=auth.uid() AND receiver_id!=auth.uid()) | supabase/migrations/20260318_003_create_kudos_table.sql
- [ ] T006 [P] Create migration: `kudos_hashtags` table (id, kudos_id FK, hashtag) with indexes and RLS policies | supabase/migrations/20260318_004_create_kudos_hashtags_table.sql
- [ ] T007 [P] Create migration: `kudos_images` table (id, kudos_id FK, image_url, sort_order) with indexes and RLS policies | supabase/migrations/20260318_005_create_kudos_images_table.sql
- [ ] T008 [P] Create migration: `kudos_hearts` table (id, kudos_id FK, user_id FK, created_at) with UNIQUE(kudos_id, user_id) and RLS policies (SELECT all, INSERT user_id=auth.uid(), DELETE user_id=auth.uid()) | supabase/migrations/20260318_006_create_kudos_hearts_table.sql
- [ ] T009 [P] Create migration: `secret_boxes` table (id, user_id FK, reward_description, is_opened, opened_at, created_at) with indexes and RLS policies (SELECT/UPDATE user_id=auth.uid()) | supabase/migrations/20260318_007_create_secret_boxes_table.sql
- [ ] T010 Create migration: `kudos_with_counts` view joining kudos with profiles, heart counts, hashtags array, and images array using correlated subqueries | supabase/migrations/20260318_008_create_kudos_views.sql
- [ ] T011 Create migration: RPC functions `toggle_kudos_heart(p_kudos_id)`, `get_kudos_stats()`, `get_spotlight_data()` as SECURITY DEFINER | supabase/migrations/20260318_009_create_kudos_rpc_functions.sql
- [ ] T012 Create migration: Supabase Storage bucket `kudos-images` with upload policies (auth users upload to own path, all auth users read) | supabase/migrations/20260318_011_create_storage_bucket.sql
- [ ] T013 Run all database migrations against Supabase | supabase/migrations/
- [ ] T014 [P] Download/verify SVN-Gotham font file and place in public/fonts/; register as localFont with fallback to Montserrat | public/fonts/SVN-Gotham.woff2
- [x] T015 [P] Create kudos-specific icon components: HeartIcon, LinkIcon, GiftIcon, SearchIcon, PenIcon, ChevronLeftIcon, ChevronRightIcon, PanZoomIcon | src/components/ui/kudos-icons.tsx

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Core types, API routes, page skeleton, and translations required by ALL user stories

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T016 Define TypeScript types and Zod validation schemas: Kudos, KudosWithDetails, KudosHeart, KudosImage, KudosHashtag, UserKudosStats, SpotlightEntry, RecentGiftRecipient, CreateKudosRequest, CreateKudosResponse, createKudosSchema, heartToggleSchema | src/types/kudos.ts
- [x] T017 Write unit tests for Zod validation schemas (createKudosSchema: valid input, self-kudos rejection, message length bounds, missing hashtags, max images) | src/__tests__/types/kudos-validation.test.ts
- [x] T018 [P] Create page layout as Server Component: fetch initial highlight kudos, feed page 1, user stats, spotlight data, recent gifts; pass to client wrapper | src/app/(protected)/sun-kudos/page.tsx
- [x] T019 [P] Create loading.tsx with dark skeleton shimmer matching section layout (hero, carousel, feed, sidebar) | src/app/(protected)/sun-kudos/loading.tsx
- [x] T020 [P] Create error.tsx boundary with retry button and "Khong the tai trang Kudos" message | src/app/(protected)/sun-kudos/error.tsx
- [x] T021 [P] Create kudos-page-client.tsx Client wrapper following HomepageClient pattern (locale state, AuthenticatedHeader, HomepageFooter) | src/components/kudos/kudos-page-client.tsx
- [ ] T022 [P] Write test for GET /api/kudos (paginated feed with hashtag/department filters) then implement route handler | src/app/api/kudos/route.ts
- [ ] T023 [P] Write test for POST /api/kudos (create kudos with Zod validation, image URLs, hashtags) then implement route handler | src/app/api/kudos/route.ts
- [ ] T024 [P] Write test for GET /api/kudos/[id] (single kudos detail with is_hearted for current user) then implement route handler | src/app/api/kudos/[id]/route.ts
- [ ] T025 [P] Write test for POST /api/kudos/[id]/heart (toggle heart via RPC, return new count and hearted state) then implement route handler | src/app/api/kudos/[id]/heart/route.ts
- [ ] T026 [P] Write test for GET /api/kudos/highlight (top 5 kudos by heart count, with optional hashtag/department filters) then implement route handler | src/app/api/kudos/highlight/route.ts
- [ ] T027 [P] Write test for GET /api/kudos/stats (current user stats via RPC) then implement route handler | src/app/api/kudos/stats/route.ts
- [ ] T028 [P] Write test for GET /api/kudos/spotlight (spotlight data via RPC) then implement route handler | src/app/api/kudos/spotlight/route.ts
- [ ] T029 [P] Write test for GET /api/kudos/recent-gifts (10 most recent gift recipients) then implement route handler | src/app/api/kudos/recent-gifts/route.ts
- [ ] T030 [P] Write test for GET /api/hashtags (list active hashtags) then implement route handler | src/app/api/hashtags/route.ts
- [ ] T031 [P] Write test for GET /api/departments (list active departments) then implement route handler | src/app/api/departments/route.ts
- [ ] T032 [P] Write test for GET /api/profiles/search (search profiles by name, return avatar+name+department) then implement route handler | src/app/api/profiles/search/route.ts
- [ ] T033 [P] Write test for GET /api/profiles/[id] (single profile for hover preview: avatar, name, department, badge, kudos count) then implement route handler | src/app/api/profiles/[id]/route.ts
- [ ] T034 [P] Write test for POST /api/kudos/secret-box (open a secret box, update is_opened/opened_at, return reward) then implement route handler | src/app/api/kudos/secret-box/route.ts
- [x] T035 Add kudos-page-specific i18n translation keys (vi/en) for all section titles, labels, buttons, placeholders, error messages, toast messages, empty states | src/i18n/translations.ts

**Checkpoint**: Foundation ready - all API routes functional, types defined, page skeleton renders

---

## Phase 3: US4 - View Highlight Kudos Carousel (Priority: P2)

**Goal**: Display the top 5 most-hearted kudos in a navigable carousel with filter controls

**Independent Test**: Verify carousel displays cards, arrows navigate, pagination updates, filters work

### Components (US4)

- [x] T036 [P] [US4] Create reusable section-title.tsx: gold 57px Montserrat title with responsive sizing (36px mobile, 48px tablet, 57px desktop) | src/components/kudos/section-title.tsx
- [x] T037 [P] [US4] Create avatar.tsx: reusable avatar with Next.js Image, 64x64 circle, white border, fallback initials on colored circle when image fails | src/components/kudos/avatar.tsx
- [ ] T038 [P] [US4] Write test for avatar component (renders image, shows initials fallback on error) | src/__tests__/components/kudos/avatar.test.tsx
- [x] T039 [P] [US4] Create kudo-user-info.tsx: sender/receiver display with avatar, full name, badge code, title, star indicator; clickable name navigates to profile | src/components/kudos/kudo-user-info.tsx
- [x] T040 [P] [US4] Create highlight-kudo-card.tsx: 528px card with 4px gold border, no border-radius, sender/receiver info with arrow, category tag, timestamp (HH:mm - MM/DD/YYYY), message (max 3 lines clamp), hashtags row, action bar (hearts count, Copy Link, Xem chi tiet) | src/components/kudos/highlight-kudo-card.tsx
- [ ] T041 [P] [US4] Write test for highlight-kudo-card (renders all fields, truncates message at 3 lines, displays heart count with Vietnamese number formatting) | src/__tests__/components/kudos/highlight-kudo-card.test.tsx
- [x] T042 [US4] Create highlight-carousel.tsx: Client Component using embla-carousel-react, single card visible with slide transitions, left/right arrow navigation (80x80px), keyboard nav (arrow keys), aria-roledescription="carousel", role="group" per slide, respect prefers-reduced-motion | src/components/kudos/highlight-carousel.tsx
- [ ] T043 [US4] Write test for highlight-carousel (renders slides, arrows navigate, disables at boundaries, keyboard navigation works) | src/__tests__/components/kudos/highlight-carousel.test.tsx
- [x] T044 [US4] Create carousel-pagination.tsx: "2/5" text with prev/next 48x48 icon buttons, disabled states at boundaries | src/components/kudos/carousel-pagination.tsx
- [x] T045 [US4] Create highlight-section.tsx: section wrapper with subtitle "Sun* Annual Awards 2025", title "HIGHLIGHT KUDOS", filter buttons, carousel, and pagination; fetches data from /api/kudos/highlight | src/components/kudos/highlight-section.tsx

### Filter Components (US4/US11)

- [x] T046 [P] [US4] Create filter-button.tsx: Client Component pill button with chevron-down icon, gold border, semi-transparent bg, hover/focus/active states per design-style.md | src/components/kudos/filter-button.tsx
- [ ] T047 [P] [US4] Write test for filter-button (renders label, toggles dropdown, shows active state) | src/__tests__/components/kudos/filter-button.test.tsx
- [x] T048 [US4] Create filter-dropdown.tsx: Client Component dropdown list for hashtag/department filter options, role="listbox" with aria-expanded, keyboard navigable | src/components/kudos/filter-dropdown.tsx

**Checkpoint**: Highlight Kudos carousel navigable and filterable

---

## Phase 4: US11 - Filter Kudos by Hashtag/Department (Priority: P2)

**Goal**: Clicking hashtags or using filter dropdowns filters both Highlight and All Kudos sections via URL search params

**Independent Test**: Click a hashtag, verify both sections update

- [x] T049 [US11] Create kv-hero.tsx: Server-compatible component with hero title "He thong ghi nhan va cam on" (36px Montserrat gold), KUDOS logo (SVN-Gotham 140px), and action bar with two pill inputs | src/components/kudos/kv-hero.tsx
- [x] T050 [US11] Create search-bar.tsx: "Tim kiem profile Sunner" pill input (381x72, pill shape, gold border, semi-transparent bg), click opens search results; placeholder only in this phase | src/components/kudos/search-bar.tsx
- [x] T051 [US11] Create filter-buttons.tsx: wrapper component that renders Hashtag and Phong ban filter buttons, manages URL search params (?hashtag=X&department=Y), triggers re-fetch in carousel and feed | src/components/kudos/filter-buttons.tsx
- [x] T052 [US11] Wire hashtag click in kudo-hashtags.tsx to update URL search params and trigger filter across Highlight and All Kudos sections | src/components/kudos/kudo-hashtags.tsx

**Checkpoint**: Filtering works across both Highlight and All Kudos sections

---

## Phase 5: US2 - Browse All Kudos Feed (Priority: P1)

**Goal**: Display chronological feed of all kudos with infinite scroll, full post cards with sender/receiver info, message, images, hashtags, and actions

**Independent Test**: Load page, scroll to ALL KUDOS, verify cards render with all fields, infinite scroll loads more

### Components (US2)

- [x] T053 [P] [US2] Create kudo-hashtags.tsx: horizontal row of clickable hashtag pills, max 5 visible with "..." overflow, click triggers filter via URL params | src/components/kudos/kudo-hashtags.tsx
- [x] T054 [P] [US2] Create kudo-image-gallery.tsx: horizontal row of max 5 thumbnail images using Next.js Image with lazy loading, click opens full-size image, placeholder on load failure | src/components/kudos/kudo-image-gallery.tsx
- [x] T055 [P] [US2] Create kudo-post-card.tsx: 680px card with 24px border-radius, bg #FFF8E1, sender/receiver info with arrow, category tag, timestamp, message (max 5 lines line-clamp), image gallery, hashtags, action bar (heart + copy link) | src/components/kudos/kudo-post-card.tsx
- [ ] T056 [P] [US2] Write test for kudo-post-card (renders all fields, truncates at 5 lines, shows images, displays hashtags, heart and copy link buttons present) | src/__tests__/components/kudos/kudo-post-card.test.tsx
- [x] T057 [US2] Create kudos-feed.tsx: Client Component with infinite scroll using IntersectionObserver, fetches pages via GET /api/kudos?page=N&limit=10&hashtag=X&department=Y, appends results, shows loading spinner at bottom, handles empty state | src/components/kudos/kudos-feed.tsx
- [ ] T058 [US2] Write test for kudos-feed (renders posts, triggers load on scroll, appends new pages, shows empty state when no kudos, respects filter params) | src/__tests__/components/kudos/kudos-feed.test.tsx
- [x] T059 [P] [US2] Create empty-state.tsx: "No kudos yet -- be the first to send one!" message centered with icon, used when feed or carousel has no data | src/components/kudos/empty-state.tsx
- [x] T060 [US2] Create all-kudos-section.tsx: section wrapper with "ALL KUDOS" title, two-column layout (feed 680px + sidebar 422px, gap 80px), single-column on mobile | src/components/kudos/all-kudos-section.tsx

**Checkpoint**: Full kudos feed renders with infinite scroll and all card details

---

## Phase 6: US7 - View Personal Kudos Statistics / Sidebar (Priority: P2)

**Goal**: Display personal stats (kudos received/sent, hearts received, secret boxes) and recent gift recipients in sticky sidebar

**Independent Test**: Load page, verify sidebar shows correct stats and Sunner gift list

### Components (US7)

- [x] T061 [P] [US7] Create stat-row.tsx: flex row with label (22px Montserrat white) and value (32px Montserrat gold), uses dl/dt/dd for accessibility | src/components/kudos/stat-row.tsx
- [x] T062 [P] [US7] Create stats-box.tsx: container with gold border, dark bg (#00070C), 5 stat rows (kudos received, kudos sent, hearts received, secret boxes opened, secret boxes remaining) with divider, fetches from /api/kudos/stats | src/components/kudos/stats-box.tsx
- [ ] T063 [P] [US7] Write test for stats-box (renders all 5 stat values correctly, displays divider between kudos stats and secret box stats) | src/__tests__/components/kudos/stats-box.test.tsx
- [x] T064 [P] [US7] Create sunner-list-item.tsx: avatar (64x64) + name (16px bold white) + gift description (14px #999), clickable navigates to profile | src/components/kudos/sunner-list-item.tsx
- [x] T065 [P] [US7] Create sunner-list.tsx: "10 SUNNER NHAN QUA MOI NHAT" container with gold border, dark bg, list of SunnerListItem components, shows available items without placeholders | src/components/kudos/sunner-list.tsx
- [ ] T066 [P] [US7] Write test for sunner-list (renders items, handles fewer than 10, clickable names) | src/__tests__/components/kudos/sunner-list.test.tsx
- [x] T067 [US7] Create sidebar.tsx: sticky sidebar wrapper (422px desktop, full-width mobile below feed), contains StatsBox + SecretBoxButton + SunnerList | src/components/kudos/sidebar.tsx

**Checkpoint**: Sidebar displays stats and recent gift recipients

---

## Phase 7: US1 - Send Kudos (Priority: P1)

**Goal**: Users can compose and send a kudos with recipient, message, hashtags, and optional images

**Independent Test**: Click "Ghi nhan" input, fill dialog, submit, verify kudos appears in feed

### Components (US1)

- [x] T068 [US1] Create recipient-search.tsx: Client Component with debounced search (300ms) via GET /api/profiles/search?q=..., results dropdown with avatar+name+department, select sets recipient | src/components/kudos/recipient-search.tsx
- [x] T069 [US1] Create compose-kudos-dialog.tsx: Client Component modal dialog with form fields (recipient search, message textarea with 1000 char counter, hashtag multiselect from predefined list, image upload max 5 files max 5MB JPEG/PNG/WebP), Zod client validation, submit via POST /api/kudos, focus trap, close returns focus to trigger, self-kudos prevention, success toast and feed prepend | src/components/kudos/compose-kudos-dialog.tsx
- [ ] T070 [US1] Write test for compose-kudos-dialog (form renders, validates required fields, prevents self-kudos, validates message length 10-1000, requires at least 1 hashtag, submits successfully, shows validation errors) | src/__tests__/components/kudos/send-kudos-dialog.test.tsx
- [x] T071 [US1] Wire "Ghi nhan" pill input in kv-hero.tsx to open compose-kudos-dialog | src/components/kudos/kv-hero.tsx

**Checkpoint**: Users can send kudos, it appears in feed, stats update

---

## Phase 8: US3 - Heart/React to Kudos (Priority: P2)

**Goal**: Users can toggle hearts on kudos with optimistic UI updates

**Independent Test**: Click heart icon, verify count increments and icon turns red; click again to unheart

- [x] T072 [US3] Create heart-button.tsx: Client Component with optimistic toggle (immediate visual update + count change), POST /api/kudos/[id]/heart, debounce 200ms, revert on error with toast, aria-pressed state, aria-label with count, disabled if sender is current user, scale animation on toggle | src/components/kudos/heart-button.tsx
- [ ] T073 [US3] Write test for heart-button (toggles state, increments/decrements count, disabled for own kudos, debounces rapid clicks, reverts on API error) | src/__tests__/components/kudos/heart-button.test.tsx
- [x] T074 [US3] Integrate heart-button into kudo-post-card.tsx and highlight-kudo-card.tsx, passing kudos ID, current heart count, is_hearted state, and sender_id | src/components/kudos/kudo-post-card.tsx

**Checkpoint**: Heart toggle works across all kudos cards with optimistic updates

---

## Phase 9: US5 - Copy Kudos Link (Priority: P3)

**Goal**: Users can copy a kudos URL to clipboard with toast confirmation

**Independent Test**: Click "Copy Link", verify URL copied and toast appears

- [x] T075 [US5] Create copy-link-button.tsx: Client Component using navigator.clipboard.writeText(), generates URL /sun-kudos?kudos=ID, shows toast "Link copied -- ready to share!" with role="status" | src/components/kudos/copy-link-button.tsx
- [ ] T076 [US5] Write test for copy-link-button (copies correct URL, shows toast, handles clipboard API failure gracefully) | src/__tests__/components/kudos/copy-link-button.test.tsx
- [x] T077 [US5] Create toast.tsx: Client Component fixed bottom-right, auto-dismiss 3s, bg #1A1A1A with gold border, green check icon, Montserrat 14px, role="status" for screen reader, fade-in/out animation | src/components/kudos/toast.tsx
- [ ] T078 [US5] Write test for toast (renders message, auto-dismisses after 3s, accessible via role="status") | src/__tests__/components/kudos/toast.test.tsx

**Checkpoint**: Copy link works with toast notification

---

## Phase 10: US8 - Open Secret Box (Priority: P3)

**Goal**: Users can open earned secret boxes from the sidebar

**Independent Test**: Click "Mo Secret Box", verify dialog opens and reward revealed

- [x] T079 [US8] Create secret-box-button.tsx: Client Component CTA button (bg #FFEA9E, rounded-lg, 60px height, gift icon), disabled with opacity 0.5 when 0 remaining, calls POST /api/kudos/secret-box on click | src/components/kudos/secret-box-button.tsx
- [x] T080 [US8] Create secret-box-dialog.tsx: Client Component modal showing reward reveal animation, updates stats on success (opened count increments, remaining decrements), close button | src/components/kudos/secret-box-dialog.tsx
- [x] T081 [US8] Integrate secret-box-button into stats-box.tsx below the stats rows with divider | src/components/kudos/stats-box.tsx

**Checkpoint**: Secret Box can be opened, stats update

---

## Phase 11: US9 - Explore Spotlight Board (Priority: P3)

**Goal**: Interactive word-cloud visualization showing Sunner names sized by kudos received

**Independent Test**: Scroll to Spotlight Board, verify word-cloud renders, search and zoom work

- [x] T082 [P] [US9] Create spotlight-section.tsx: section wrapper with "SPOTLIGHT BOARD" title, dark bg rectangle, contains SpotlightBoard and SpotlightActivityFeed | src/components/kudos/spotlight-section.tsx
- [x] T083 [US9] Create spotlight-board.tsx: Client Component with custom SVG layout algorithm (spiral placement with collision detection), names sized proportional to kudos count, various opacities, total "N KUDOS" counter, search input (219x39px) to highlight/zoom to name, pan/zoom toggle via CSS transform on g wrapper, hover shows kudos count tooltip, click navigates to profile, keyboard accessible, prefers-reduced-motion support, 1157x548px desktop responsive | src/components/kudos/spotlight-board.tsx
- [ ] T084 [US9] Write test for spotlight-board (renders SVG with name texts, search highlights matching name, total count displays correctly, handles empty data) | src/__tests__/components/kudos/spotlight-board.test.tsx
- [x] T085 [US9] Create spotlight-activity-feed.tsx: Client Component with scrolling activity text items (fading opacity 1.0->0.1), format "HH:mmPM Name da nhan duoc mot Kudos moi", polls /api/kudos?limit=5&page=1 every 30s, auto-scroll with new items at top, respect prefers-reduced-motion | src/components/kudos/spotlight-activity-feed.tsx

**Checkpoint**: Spotlight Board renders with interactive word-cloud and activity feed

---

## Phase 12: US10 - View Kudos Detail (Priority: P2)

**Goal**: Full detail view of a kudos when clicking "Xem chi tiet"

**Independent Test**: Click "Xem chi tiet" on highlight card, verify full content displays in modal

- [x] T086 [US10] Create kudos-detail-dialog.tsx: Client Component modal with full message (no truncation), larger images, full hashtag list, heart button functional, sender/receiver info, timestamp, close button returns focus to trigger element, fetches via GET /api/kudos/[id] | src/components/kudos/kudos-detail-dialog.tsx
- [ ] T087 [US10] Write test for kudos-detail-dialog (renders full content, heart toggle works, focus returns to trigger on close) | src/__tests__/components/kudos/kudos-detail-modal.test.tsx
- [x] T088 [US10] Wire "Xem chi tiet" button in highlight-kudo-card.tsx to open kudos-detail-dialog with kudos ID | src/components/kudos/highlight-kudo-card.tsx

**Checkpoint**: Kudos detail modal opens from highlight cards with full content

---

## Phase 13: US6 - Search for a Sunner (Priority: P3)

**Goal**: Users can search for colleagues using the search bar in the hero section

**Independent Test**: Click search input, type name, verify results appear, click navigates to profile

- [x] T089 [US6] Wire search-bar.tsx to GET /api/profiles/search with debounced input (300ms), display results dropdown with avatar+name+department, click navigates to /profile/[id] | src/components/kudos/search-bar.tsx
- [ ] T090 [US6] Write test for search-bar (debounces input, shows results, navigates on click, handles empty results) | src/__tests__/components/kudos/search-bar.test.tsx

**Checkpoint**: Sunner search works from hero section

---

## Phase 14: Polish & Cross-Cutting Concerns

**Purpose**: Production-ready quality - loading states, error handling, accessibility, responsive, performance

### Loading Skeletons

- [ ] T091 [P] Add carousel skeleton shimmer (528px card outlines) to highlight-section.tsx loading state | src/components/kudos/highlight-section.tsx
- [ ] T092 [P] Add feed skeleton shimmer (680px card outlines) to kudos-feed.tsx loading state | src/components/kudos/kudos-feed.tsx
- [ ] T093 [P] Add sidebar skeleton shimmer (stat rows + sunner list) to sidebar.tsx loading state | src/components/kudos/sidebar.tsx
- [ ] T094 [P] Add spotlight skeleton shimmer (board outline) to spotlight-section.tsx loading state | src/components/kudos/spotlight-section.tsx

### Error Handling

- [ ] T095 [P] Add individual section error fallbacks: if carousel API fails, show error with retry; feed and sidebar remain functional | src/components/kudos/highlight-section.tsx
- [ ] T096 [P] Add image load failure fallback in kudo-image-gallery.tsx (placeholder broken-image icon) | src/components/kudos/kudo-image-gallery.tsx
- [ ] T097 Add network error handling for heart-button: revert optimistic update and show error toast when POST fails | src/components/kudos/heart-button.tsx

### Responsive Verification

- [ ] T098 [P] Verify and fix mobile layout (<768px): px-4, stacked inputs, single carousel card full-width, single-column feed/sidebar, section titles 36px, cards full-width with p-4 | src/components/kudos/kudos-page-client.tsx
- [ ] T099 [P] Verify and fix tablet layout (768-1024px): px-12, 2 carousel cards visible (400px), single column or narrow sidebar (300px), section titles 48px | src/components/kudos/kudos-page-client.tsx
- [ ] T100 [P] Verify and fix desktop layout (>=1025px): px-[144px], full design layout (1440px max centered), feed 680px + sidebar 422px | src/components/kudos/kudos-page-client.tsx

### Accessibility

- [ ] T101 Add carousel ARIA: role="region", aria-label="Highlight Kudos Carousel", aria-roledescription="carousel", role="group" + aria-label="Slide X of N" per slide | src/components/kudos/highlight-carousel.tsx
- [ ] T102 Add heart button ARIA: aria-pressed="true/false", aria-label="Heart this kudos (X hearts)" | src/components/kudos/heart-button.tsx
- [ ] T103 Add filter dropdown ARIA: role="listbox", aria-expanded, keyboard navigation (arrow keys, Enter, Escape) | src/components/kudos/filter-dropdown.tsx
- [ ] T104 [P] Add skip-to-content link for keyboard users to bypass header | src/components/kudos/kudos-page-client.tsx
- [ ] T105 [P] Verify touch targets >= 44x44px on all interactive elements (buttons, links, heart, arrows) across mobile breakpoint | src/components/kudos/
- [ ] T106 [P] Add prefers-reduced-motion support: disable carousel slide transitions, heart scale animation, section fade-in, spotlight auto-animation, activity feed auto-scroll; use instant transitions or opacity fades instead | src/components/kudos/

### Animations & Transitions

- [ ] T107 [P] Add section fade-in on scroll using IntersectionObserver with opacity + translateY (300ms ease-out) for each major section | src/components/kudos/kudos-page-client.tsx
- [ ] T108 [P] Add filter dropdown open/close animation: opacity + max-height (200ms ease-out) | src/components/kudos/filter-dropdown.tsx

### Performance

- [ ] T109 Verify Next.js Image with lazy loading for all below-fold images; priority load hero keyvisual image | src/components/kudos/kv-hero.tsx
- [ ] T110 Add cache headers to hashtags and departments API routes (5 min cache) | src/app/api/hashtags/route.ts
- [ ] T111 Verify Vietnamese number formatting (Intl.NumberFormat('vi-VN')) for heart counts throughout all components | src/components/kudos/heart-button.tsx

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies -- start immediately
- **Phase 2 (Foundation)**: Depends on Phase 1 (database + dependencies) -- BLOCKS all story phases
- **Phases 3-6**: Depend on Phase 2; can run in parallel if staffed
  - Phase 3 (Highlight Carousel) and Phase 5 (Feed) are independent
  - Phase 4 (Filters) depends on Phase 3 (filter-button used in highlight-section)
  - Phase 6 (Sidebar) is independent of Phases 3-5
- **Phase 7 (Send Kudos)**: Depends on Phase 5 (feed to prepend to)
- **Phase 8 (Heart)**: Depends on Phases 3 + 5 (cards to add heart button to)
- **Phase 9 (Copy Link)**: Depends on Phases 3 + 5 (cards to add button to)
- **Phase 10 (Secret Box)**: Depends on Phase 6 (sidebar/stats-box)
- **Phase 11 (Spotlight)**: Independent of other story phases; depends on Phase 2
- **Phase 12 (Detail)**: Depends on Phase 3 (highlight card "Xem chi tiet" button)
- **Phase 13 (Search)**: Depends on Phase 4 (search-bar placeholder)
- **Phase 14 (Polish)**: Depends on all story phases being complete

### Within Each Phase

- Tests MUST be written and FAIL before implementation (TDD)
- Types/schemas before API routes
- API routes before components that consume them
- Shared/primitive components before composite components

### Parallel Opportunities

- All tasks marked [P] within a phase can run in parallel
- Phases 3, 5, 6, 11 can run in parallel after Phase 2
- All API route tests (T022-T034) can run in parallel
- All Polish tasks (T091-T111) marked [P] can run in parallel

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (Setup + Foundation)
2. Complete Phase 5 (All Kudos Feed -- US2 P1)
3. Complete Phase 7 (Send Kudos -- US1 P1)
4. **STOP and VALIDATE**: Core send + browse flow works
5. Complete Phases 3, 4, 6, 8 (P2 stories)
6. Complete Phases 9, 10, 11, 12, 13 (P3 stories)
7. Complete Phase 14 (Polish)

---

## Summary

### Task Counts by Phase

| Phase | Description | Tasks | Parallelizable |
|-------|-------------|-------|----------------|
| 1 | Setup | 15 | 8 |
| 2 | Foundation | 20 | 14 |
| 3 | US4 - Highlight Carousel | 13 | 8 |
| 4 | US11 - Filters | 4 | 0 |
| 5 | US2 - All Kudos Feed | 8 | 5 |
| 6 | US7 - Sidebar Stats | 7 | 6 |
| 7 | US1 - Send Kudos | 4 | 0 |
| 8 | US3 - Heart | 3 | 0 |
| 9 | US5 - Copy Link | 4 | 0 |
| 10 | US8 - Secret Box | 3 | 0 |
| 11 | US9 - Spotlight Board | 4 | 1 |
| 12 | US10 - Kudos Detail | 3 | 0 |
| 13 | US6 - Search | 2 | 0 |
| 14 | Polish | 21 | 16 |
| **Total** | | **111** | **58** |

### Task Counts by User Story

| Story | Description | Priority | Tasks |
|-------|-------------|----------|-------|
| US1 | Send Kudos | P1 | 4 |
| US2 | Browse All Kudos Feed | P1 | 8 |
| US3 | Heart a Kudos | P2 | 3 |
| US4 | View Highlight Carousel | P2 | 13 |
| US5 | Copy Kudos Link | P3 | 4 |
| US6 | Search for Sunner | P3 | 2 |
| US7 | View Personal Stats | P2 | 7 |
| US8 | Open Secret Box | P3 | 3 |
| US9 | Spotlight Board | P3 | 4 |
| US10 | View Kudos Detail | P2 | 3 |
| US11 | Filter by Hashtag/Dept | P2 | 4 |
| (shared) | Setup + Foundation + Polish | - | 56 |
| **Total** | | | **111** |

---

## Notes

- Commit after each task or logical group
- Run tests before moving to next phase
- Update spec.md if requirements change during implementation
- Mark tasks complete as you go: `[x]`
- All file paths are relative to project root
- Vietnamese is the primary UI language; extend existing i18n infrastructure
- SVN-Gotham font is a blocker for Phase 3 (KV Hero rendering) -- use Montserrat fallback if unavailable
