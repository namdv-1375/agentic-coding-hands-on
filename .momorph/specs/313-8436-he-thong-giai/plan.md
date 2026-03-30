# Implementation Plan: Hệ thống giải thưởng SAA 2025

**Frame**: `313-8436-he-thong-giai`
**Date**: 2026-03-13
**Reviewed**: 2026-03-16 (Round 2)
**Spec**: `specs/313-8436-he-thong-giai/spec.md`

---

## Summary

Trang "Hệ thống giải thưởng" là trang thông tin tĩnh (read-only) hiển thị 6 hạng mục giải SAA 2025 với sidebar navigation, hero banner, và khối quảng bá Sun* Kudos. Tận dụng tối đa các component và data đã có từ homepage (`AuthenticatedHeader`, `NavLink`, `HomepageFooter`, `AWARD_CATEGORIES`, i18n translations). Approach: **Server Component chính + một Client Component nhỏ cho sidebar scroll-spy**.

---

## Technical Context

**Language/Framework**: TypeScript 5.x (strict) / Next.js 15.x (App Router)
**Primary Dependencies**: React 19.x, Tailwind CSS 4.x, `@supabase/ssr`
**Database**: N/A (static data — no DB queries needed)
**Testing**: Vitest 4 + @testing-library/react 16
**State Management**: Local state only (useState for scroll-spy in Client Component)
**API Style**: N/A (static data constants)
**Deployment**: Cloudflare Workers via `@opennextjs/cloudflare`

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

| Requirement | Constitution Rule | Status |
|---|---|---|
| Readable, concise code; files ≤300 lines, functions ≤50 lines | Principle I — Clean Code | ✅ Compliant |
| Page under `src/app/(protected)/`, feature components under `src/components/awards/` | Principle II — Organized Source Structure | ✅ Compliant |
| TDD: Red-Green-Refactor for all components | Principle III — Test-First | 📋 Planned |
| Mobile-first responsive; 3 breakpoints; touch targets ≥44px | Principle IV — Responsive Design | 📋 Planned |
| Middleware auth, no user input on this page, no `dangerouslySetInnerHTML` | Principle V — Security | ✅ Compliant |
| Server Components by default; `error.tsx` + `loading.tsx` per route; strict TS, no `any` | Principle VI — Best Practices | 📋 Planned |
| Static data constants (no API); no premature abstractions | Principle VII — Simplicity (YAGNI) | ✅ Compliant |
| No new dependencies added | Technology Stack governance | ✅ Compliant |

**Violations**: None. All requirements achievable with existing tech stack.

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based under `src/components/awards/`
- **Styling Strategy**: Tailwind utility classes following design tokens in design-style.md. Mobile-first approach with `md:` and `lg:` breakpoints.
- **Data Fetching**: No fetching needed. Static data constants with NEW detailed data (multi-paragraph descriptions, quantity, prizes). Homepage `AWARD_CATEGORIES` has only short 1-line descriptions — the awards detail page needs full descriptions per the Figma design.
- **Rendering**: Server Component for the page (SSG-compatible). Single Client Component (`AwardSystemClient`) wrapping sidebar + award list for IntersectionObserver scroll-spy.

### Key Decision: Route Placement — `(protected)` Route Group

**Decision**: Place page at `src/app/(protected)/awards-information/page.tsx`.

**Rationale**:
1. Constitution Principle II explicitly defines `(protected)/` as the folder for authenticated routes — "Every new file MUST fit into this structure"
2. Next.js route groups do NOT require a `layout.tsx` — the group is purely organizational and does not change the URL (still serves `/awards-information`)
3. Middleware (`src/middleware.ts`) handles actual auth enforcement (redirects unauthenticated users to `/login`)
4. The `(protected)` group provides clear intent signaling: any developer can see this route requires authentication

> **Note on existing codebase**: Neither `(auth)/` nor `(protected)/` route groups exist yet — homepage is at `src/app/page.tsx`, login at `src/app/login/`. This awards page will be the first to adopt the constitution-defined structure. Future refactoring should move existing authenticated routes into `(protected)/` as well, but that is out of scope for this feature.

### Key Decision: Static Data vs API

**Decision**: Use static data constants (extend existing pattern from `awards-data.ts`).

**Rationale**:
1. Award data changes once per year (SAA event cycle)
2. Existing codebase already uses static data pattern (`AWARD_CATEGORIES`)
3. No admin panel to edit data (out of scope)
4. SSG/ISR is optimal for performance (TR-001: load within 3 seconds)
5. YAGNI (Constitution Principle VII) — API is over-engineering for static content

### Key Decision: Reuse `HomepageClient` as Locale State Wrapper

**Decision**: Reuse `HomepageClient` (`src/components/homepage/homepage-client.tsx`) as-is.

**What it does**: A thin `"use client"` wrapper that provides `useState<Locale>` and renders `<AuthenticatedHeader>` with locale change callback. Children are passed through (Server Components remain server-rendered).

**Rationale**:
1. Its behavior is exactly what the awards page needs: locale state + authenticated header
2. YAGNI — extracting a shared `AuthenticatedPageShell` adds scope with no functional benefit
3. The `Homepage` naming is slightly misleading now that two pages use it — flagged as tech debt for future rename

> **Tech debt note**: When a THIRD page needs this pattern, extract to `src/components/layout/authenticated-page-shell.tsx`. Constitution VII: "Abstractions MUST NOT be introduced until at least two concrete use cases exist" — we have exactly two now, which is the threshold, not the trigger.

### Key Decision: Reuse vs New Components

**Reuse existing**:
| Component | Source | How |
|---|---|---|
| `AuthenticatedHeader` | `src/components/homepage/authenticated-header.tsx` | Reuse via `HomepageClient` — already supports nav links including `/awards-information` and marks it active via `pathname` |
| `HomepageClient` | `src/components/homepage/homepage-client.tsx` | Reuse as locale state + header wrapper (see decision above) |
| `NavLink` | `src/components/homepage/nav-link.tsx` | Reuse for header navigation (via AuthenticatedHeader) |
| `LanguageSelector` | `src/components/layout/language-selector.tsx` | Reuse for header (via AuthenticatedHeader) |
| `HomepageFooter` | `src/components/homepage/homepage-footer.tsx` | Reuse directly — already has logo (69x64), nav links (About SAA, Awards Info, Sun* Kudos, Tiêu chuẩn chung), copyright. Matches design spec exactly. |
| Icons | `src/components/ui/icons.tsx` | Reuse `BellIcon`, `UserAvatarIcon` (via AuthenticatedHeader) |
| i18n | `src/i18n/translations.ts` | Extend with new translation keys for awards detail page |

> **Note**: There are TWO footer components: `layout/footer.tsx` (copyright only) and `homepage/homepage-footer.tsx` (full: logo + nav + copyright). The design spec requires the full footer — use `HomepageFooter`.

**Create new**:
| Component | Purpose |
|---|---|
| `AwardsInformationPage` | Server Component page at `src/app/(protected)/awards-information/page.tsx` |
| `AwardSystemClient` | Client Component wrapper for sidebar + scroll-spy |
| `AwardNav` | Sidebar navigation menu |
| `AwardNavItem` | Individual sidebar menu item |
| `AwardCard` | Award category card (image + content) |
| `AwardImage` | Award picture frame with glow effect |
| `AwardContent` | Award content card with glass-morphism |
| `AwardPrizeSection` | Prize info (quantity + value) |
| `SunKudosBlock` | Sun* Kudos promotional block with CTA "Chi tiết" → `/sun-kudos` |
| `HeroBanner` | Keyvisual hero section |
| `SectionTitle` | Title section ("Hệ thống giải thưởng SAA 2025") |

### Integration Points

- **Existing Services**: Supabase Auth (via middleware for route protection), i18n translation system
- **Shared Components**: `HomepageClient`, `AuthenticatedHeader`, `NavLink`, `LanguageSelector`, `HomepageFooter`, Icons
- **Existing Route**: `/awards-information` already referenced in `authenticated-header.tsx` nav items and `HomepageFooter` nav links

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/313-8436-he-thong-giai/
├── spec.md              # Feature specification
├── design-style.md      # Design style document
├── plan.md              # This file
├── tasks.md             # Task breakdown (next step)
└── assets/
    └── frame.png        # Figma screenshot
```

### Source Code (affected areas)

```text
# New Files
src/
├── app/(protected)/awards-information/
│   ├── page.tsx            # Server Component page (main entry)
│   ├── loading.tsx         # Skeleton loading UI
│   └── error.tsx           # Error boundary with retry
├── components/awards/
│   ├── award-system-client.tsx  # Client Component: sidebar scroll-spy
│   ├── award-nav.tsx            # Sidebar navigation
│   ├── award-nav-item.tsx       # Sidebar menu item
│   ├── award-card.tsx           # Award card (image + content row)
│   ├── award-image.tsx          # Picture frame with glow
│   ├── award-content.tsx        # Content card with glass-morphism
│   ├── award-prize-section.tsx  # Quantity + value display
│   ├── awards-data.ts           # Full award data with long descriptions + prizes
│   ├── hero-banner.tsx          # Keyvisual hero section
│   ├── section-title.tsx        # "Hệ thống giải thưởng SAA 2025"
│   └── sun-kudos-block.tsx      # Sun* Kudos promotional card + CTA
├── types/awards.ts              # Award types (AwardCategoryDetail, AwardPrize)
└── __tests__/
    └── components/awards/
        ├── award-system-client.test.tsx
        ├── award-nav.test.tsx
        ├── award-card.test.tsx
        ├── award-image.test.tsx
        ├── award-content.test.tsx
        ├── award-prize-section.test.tsx
        ├── sun-kudos-block.test.tsx
        ├── hero-banner.test.tsx
        └── section-title.test.tsx

# Modified Files
src/
├── i18n/translations.ts          # Add awards detail page translation keys (6 new keys + TranslationKey type)
└── components/ui/icons.tsx        # Add ArrowRightIcon (confirmed missing — 16x16, color inherited)

# Unchanged Files (confirmed no changes needed)
src/
├── types/homepage.ts                        # Keep existing AwardCategory as-is
├── components/homepage/authenticated-header.tsx  # Already works, no changes
├── components/homepage/homepage-client.tsx        # Reuse as-is for locale state
├── components/homepage/homepage-footer.tsx        # Already works, no changes
└── middleware.ts                             # Already protects /awards-information

# Assets (new)
public/
├── images/awards/                 # Already exists (from homepage)
│   └── *.webp                     # Award badge images (reuse existing)
└── images/
    └── keyvisual-awards.webp      # Hero banner image (new asset needed from Figma)
```

### Dependencies

No new dependencies required. All functionality achievable with existing stack.

---

## Implementation Strategy

### Phase 0: Asset Preparation

- Download keyvisual hero banner image from Figma using `get_media_files` tool → save to `public/images/keyvisual-awards.webp`
- Verify existing award badge images in `public/images/awards/` are suitable (336x336px)
- If SVN-Gotham font is needed for KUDOS watermark, source the font file and add to `public/fonts/`; otherwise use Montserrat as fallback

### Phase 1: Foundation (Types + Data + i18n + Icon)

**Goal**: Establish data layer, types, and i18n keys.

1. **Create `src/types/awards.ts`** — Types:
   ```typescript
   import type { AwardCategory } from "@/types/homepage";

   export interface AwardPrize {
     amount: string;      // e.g. "7.000.000 VNĐ"
     label: string;       // e.g. "cho mỗi giải thưởng"
   }

   export interface AwardCategoryDetail extends AwardCategory {
     id: string;
     quantity: number;
     quantityUnit: string;  // "Đơn vị" | "Tập thể" | "Cá nhân"
     fullDescription: string;  // Multi-paragraph (NOT same as homepage short description)
     prizes: AwardPrize[];
   }
   ```

2. **Create `src/components/awards/awards-data.ts`** — Static data for 6 awards. **Important**: `fullDescription` values are multi-paragraph text (5+ lines) from the Figma design — NOT the same as the short 1-line `description` in `homepage/awards-data.ts`. The `name`, `slug`, and `imageUrl` fields should match those in `homepage/awards-data.ts` for consistency.

3. **Extend `src/i18n/translations.ts`** — Add NEW translation keys to `TranslationKey` type and both `vi`/`en` objects:
   - `"awards.pageTitle"` ("Hệ thống giải thưởng SAA 2025" / "SAA 2025 Award System")
   - `"awards.quantityLabel"` ("Số lượng giải thưởng:" / "Number of awards:")
   - `"awards.valueLabel"` ("Giá trị giải thưởng:" / "Award value:")
   - `"awards.orSeparator"` ("Hoặc" / "Or")
   - `"awards.emptyState"` ("Chưa có thông tin giải thưởng" / "No award information available")
   - `"awards.errorMessage"` ("Không thể tải thông tin giải thưởng" / "Unable to load award information")

   **Reuse existing keys** (do NOT create duplicates):
   - `"awards.caption"` → "Sun* annual awards 2025" (sub-title text)
   - `"kudos.subtitle"` → "ĐIỂM MỚI CỦA SAA 2025"
   - `"kudos.label"` → "Phong trào ghi nhận"
   - `"kudos.title"` → "Sun* Kudos"
   - `"kudos.description"` → Sun* Kudos description text
   - `"kudos.detail"` / `"awards.detail"` → "Chi tiết"

4. **Add `ArrowRightIcon` to `src/components/ui/icons.tsx`** — 16x16, color inherited via `currentColor` (renders as `#00101A` when used on gold CTA button). Follow the same SVG icon component pattern as existing `BellIcon`, `UserAvatarIcon`.

### Phase 2: Core UI Components (US1 — Display Awards)

**Goal**: Build all UI components for displaying award information. TDD approach.

1. **`hero-banner.tsx`** — Server Component. Next.js Image (full-width, h-[547px]) with gradient overlay `linear-gradient(0deg, #00101A -4.23%, rgba(0,19,32,0) 52.79%)` using `::after` pseudo-element or overlay div. Props: `imageUrl`, `alt`.
2. **`section-title.tsx`** — Server Component. Sub-title ("Sun* Annual Awards 2025", 24px/32px white, center-aligned) + divider (1px #2E3940) + main title (57px/64px gold, left-aligned, letter-spacing -0.25px). Props: `locale`.
3. **`award-image.tsx`** — Server Component. 336x336 picture frame: border 1px #FFEA9E, radius 24px, box-shadow `0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287`, `mix-blend-mode: screen`. Uses Next.js `<Image>` with `sizes` prop. Props: `imageUrl`, `alt`.
4. **`award-content.tsx`** — Server Component. Glass-morphism card: `bg-[rgba(0,16,26,0.40)]`, `backdrop-blur-[32px]`, radius 16px, flex-col, gap 32px. Contains title (24px/32px gold), description (16px/24px white, justify, letter-spacing 0.5px), dividers (1px #2E3940). Internal padding: inspect from Figma during implementation (estimated 24-32px — not explicit in design-style). Fallback for no `backdrop-filter`: `@supports not (backdrop-filter: blur(1px)) { background: rgba(0,16,26,0.85) }`. Props: `title`, `description`, `children` (for prize section).
5. **`award-prize-section.tsx`** — Server Component. Quantity row: label "Số lượng giải thưởng:" (24px gold) + number (36px/44px gold) + unit label (14px white, letter-spacing 0.25px). Divider. Value row(s): label "Giá trị giải thưởng:" (24px gold) + amount (24px gold) + sub-label below amount (16px white). For Signature 2025: two value blocks separated by "Hoặc" (flex-row, line + text "Hoặc" + line, 14px white). Props: `quantity`, `quantityUnit`, `prizes: AwardPrize[]`, `locale`.
6. **`award-card.tsx`** — Server Component. Composes `AwardImage` + `AwardContent` (containing `AwardPrizeSection`) in flex-row, gap 40px. Award list container uses `flex-1` width (not fixed px — flexbox calculates from sidebar 178px + gap). Each card wrapped in `<section id={award.slug} aria-labelledby={`award-title-${award.slug}`}>` for anchor deep linking (FR-011) and accessibility. Props: `award: AwardCategoryDetail`, `locale`.
7. **`sun-kudos-block.tsx`** — Server Component. 1152px max-width x 500px, bg #0F0F0F, radius 16px, flex center. Content side (470px): sub-label `kudos.subtitle` (14px white), label `kudos.label` (24px white), title `kudos.title` (57px gold), description `kudos.description` (16px white), CTA button `<Link href="/sun-kudos">` (bg #FFEA9E, h-56px, px-16, radius 4px, text #00101A, gap 8px with `ArrowRightIcon`). KUDOS watermark: SVN-Gotham 96px #DBD1C1 (or Montserrat fallback). CTA states: hover `bg-[#FAE287] -translate-y-px shadow-[0_2px_8px_rgba(250,226,135,0.3)]`, active `bg-[#E8D48C] translate-y-0`, focus `outline-2 outline-[#FFEA9E] outline-offset-2`. Transition: 150ms ease-in-out. Props: `locale`.

### Phase 3: Sidebar Navigation (US2 — Scroll-Spy)

**Goal**: Build interactive sidebar with scroll-spy. This is the only Client Component boundary.

1. **`award-nav-item.tsx`** — Display component (Server-compatible). Active state: border-bottom 1px #FFEA9E, color #FFEA9E, 8x8 gold indicator dot (border-radius 100%). Default: color #FFF, no border, radius 4px. Hover: bg `rgba(255,234,158,0.10)`, color #FFEA9E. Focus: outline 2px solid #FFEA9E, outline-offset -2px. Padding 16px, flex items-center gap 4px, font 14px/20px 700. Transition: 200ms ease-in-out on color and border-bottom. Props: `label`, `slug`, `isActive`, `onClick`.
2. **`award-nav.tsx`** — Display component. Renders list of `AwardNavItem` in `<nav role="navigation" aria-label="Award categories">`. Width 178px, sticky top 80px (below header), gap 16px, flex-col. Props: `items: { label: string; slug: string }[]`, `activeSlug`, `onItemClick: (slug: string) => void`.
3. **`award-system-client.tsx`** — `"use client"` wrapper. Contains:
   - `activeAwardId` state (default: first award slug)
   - `isScrolling` ref (prevents observer conflicts during programmatic scroll)
   - `IntersectionObserver` setup in `useEffect`: threshold 0.5, observes each `section[id]` element, updates `activeAwardId` when intersection ratio changes (only if `!isScrolling.current`)
   - `handleNavClick(slug)`: sets `isScrolling = true`, calls `document.getElementById(slug)?.scrollIntoView({ behavior: 'smooth' })`, sets `activeAwardId = slug`, resets `isScrolling` after scroll completes (~800ms timeout or `scrollend` event)
   - Keyboard: `onKeyDown` handler on nav — Arrow Up/Down moves focus between items, Enter activates
   - Layout: flex-row, gap inherited from parent
   - Renders `<AwardNav>` (sidebar) + award card list (`<div>` with flex-col gap 80px containing `<AwardCard>` per award)
   - Props: `awards: AwardCategoryDetail[]`, `locale`

### Phase 4: Page Assembly + Error/Loading

**Goal**: Wire everything into the route page.

1. **`src/app/(protected)/awards-information/page.tsx`** — Server Component page:
   - Auth: handled by middleware (no manual redirect needed — unlike homepage which has inline `redirect("/login")`)
   - Read locale from cookies: `const cookieStore = await cookies(); const locale = (cookieStore.get("locale")?.value as Locale) || "vi"`
   - Read user role from Supabase: `const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser(); const userRole = user?.app_metadata?.role as string || ""`
   - Page structure:
     ```
     <div className="min-h-screen bg-[#00101A]">
       <HomepageClient initialLocale={locale} userRole={userRole}>
         <HeroBanner imageUrl="/images/keyvisual-awards.webp" alt="ROOT FURTHER" />
         <main className="px-[144px] py-24 flex flex-col gap-[120px] max-md:px-4 max-lg:px-12">
           <SectionTitle locale={locale} />
           <AwardSystemClient awards={AWARDS_DATA} locale={locale} />
           <SunKudosBlock locale={locale} />
         </main>
       </HomepageClient>
       <HomepageFooter locale={locale} />
     </div>
     ```
   - Note: `HomepageClient` wraps children, rendering `AuthenticatedHeader` above. Children (HeroBanner, main, etc.) remain Server Components passed through.
2. **`loading.tsx`** — Skeleton UI: shimmer placeholders matching layout — hero banner (full-width gray block), title section, 2-3 award card skeletons (336x336 rounded rectangle + content lines). Keep it lightweight.
3. **`error.tsx`** — `"use client"` error boundary. Message uses `awards.errorMessage` i18n key. Retry button calls `reset()`. Styled: centered, gold accent, consistent with page theme. (Constitution VI requires this)

### Phase 5: Responsive + Polish (US4)

**Goal**: Mobile/tablet layout, accessibility, deep linking, performance.

1. **Responsive CSS** — Mobile-first with Tailwind breakpoints:
   - Base (mobile <768px): stacked layout, sidebar hidden → horizontal scroll tabs at top of award section, award cards flex-col (image centered on top 280x280, content full-width below), SunKudos flex-col (height auto, content stacks above graphic), hero banner h-auto aspect-video, page title 32px/40px, container px-4
   - `md:` (tablet 768-1024px): 2-column with narrower sidebar (150px or horizontal tabs), image 280x280, content flex-1, container px-12
   - `lg:` (desktop ≥1025px): full design — max-w-[1152px] mx-auto content, sidebar 178px + gap + awards flex-1, container px-[144px]
2. **Deep Linking (FR-011)**: Each award section has `id={award.slug}` and `aria-labelledby` (set in Phase 2.6). Verify URL hash navigation works: `/awards-information#top-talent` scrolls to correct section on page load. May need `useEffect` to handle initial hash scroll after hydration.
3. **Accessibility**:
   - Semantic HTML: `<nav aria-label="Award categories">` for sidebar, `<main>` for content, `<section id={slug} aria-labelledby={titleId}>` per award, proper heading hierarchy (h1 page title, h2 award names)
   - Keyboard: Tab through sidebar items, Enter to activate scroll, Arrow Up/Down within sidebar list
   - Focus states: visible outline `2px solid #FFEA9E` on sidebar items, CTA button, header nav links (already handled by AuthenticatedHeader)
   - Alt text: award badge alt = award name, hero alt = "ROOT FURTHER", footer logo alt = "SAA 2025"
   - Touch targets: sidebar items have py-16px → height ~52px ≥ 44px ✅, CTA button h-56px ≥ 44px ✅
4. **Performance**:
   - Next.js Image with `sizes` prop and `priority` for hero banner (above the fold)
   - Award images: `loading="lazy"`, `sizes="(max-width: 768px) 280px, 336px"`
   - Verify Lighthouse performance ≥ 90 on desktop

---

## Component Architecture Diagram

```
page.tsx (Server Component — src/app/(protected)/awards-information/page.tsx)
│
├── HomepageClient (reuse, Client Component — locale state + header)
│   └── AuthenticatedHeader (reuse)
│       ├── NavLink[] (reuse — "Awards Information" is active)
│       ├── LanguageSelector (reuse)
│       └── Icons (reuse)
│
├── HeroBanner (Server Component)
│   └── Next.js Image + gradient overlay
│
├── <main>
│   ├── SectionTitle (Server Component)
│   │   └── Sub-title ("Sun* Annual Awards 2025") + Divider + Main title (gold, 57px)
│   │
│   ├── AwardSystemClient (Client Component — "use client")
│   │   ├── AwardNav (display, <nav> element)
│   │   │   └── AwardNavItem[] (display, with active/hover/focus states)
│   │   │
│   │   └── AwardCard[] (display, <section id={slug}> for anchors)
│   │       ├── AwardImage (glow shadow, mix-blend-mode: screen)
│   │       └── AwardContent (glass-morphism card)
│   │           ├── Title (h2, 24px gold) + Description (16px white, justify)
│   │           ├── Divider
│   │           └── AwardPrizeSection
│   │               ├── CountRow (label + number 36px gold + unit)
│   │               ├── Divider
│   │               └── ValueRow(s) (label + amount 24px gold + sub-label)
│   │                   └── "Hoặc" separator (Signature 2025 only)
│   │
│   └── SunKudosBlock (Server Component)
│       ├── Content (sub-label, label, title 57px gold, description)
│       ├── CTA Link "Chi tiết" → /sun-kudos (gold bg + ArrowRightIcon)
│       └── KUDOS watermark graphic (SVN-Gotham or Montserrat fallback)
│
└── HomepageFooter (reuse — logo 69x64 + nav links + copyright)
```

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| SVN-Gotham font not available | Medium | Low | Use Montserrat as fallback for KUDOS watermark; decorative only, no functional impact |
| `backdrop-filter` browser support | Low | Low | CSS fallback via `@supports`: `background: rgba(0,16,26,0.85)` |
| Keyvisual image not provided from Figma | Medium | Medium | Use existing homepage keyvisual (`/images/bg-keyvisual.webp`) as placeholder; update when asset provided |
| `mix-blend-mode: screen` rendering on some browsers | Low | Low | Visual-only glow effect; graceful degradation to normal blend mode |
| IntersectionObserver precision on fast scroll | Low | Medium | `isScrolling` ref disables observer during programmatic scroll; reset after ~800ms or `scrollend` event |
| `HomepageClient` naming is misleading for reuse | Low | Low | Works correctly; rename to shared component when 3rd page needs it (tech debt, not blocker) |
| Award full descriptions not available from Figma text extraction | Medium | Medium | Request from stakeholders; use placeholder text matching length/style from design screenshot; update later |
| Content card internal padding not in design-style | Low | Low | Inspect from Figma during implementation; estimate 24-32px based on visual spacing |
| First `(protected)` route group creation | Low | Low | Next.js route groups just need a folder; no layout.tsx required; URL path unchanged |

### Estimated Complexity

- **Frontend**: Medium (many components but simple logic; main complexity is scroll-spy + responsive)
- **Backend**: None
- **Testing**: Medium (9 component test files + scroll-spy integration)

---

## Integration Testing Strategy

### Test Scope

- [x] **Component/Module interactions**: AwardSystemClient ↔ AwardNav ↔ AwardCard scroll-spy
- [ ] **External dependencies**: None (static data)
- [ ] **Data layer**: N/A
- [x] **User workflows**: Sidebar navigation → scroll → active state update

### Test Categories

| Category | Applicable? | Key Scenarios |
|---|---|---|
| UI ↔ Logic | Yes | Sidebar click → scroll to section; Scroll → active state update |
| Service ↔ Service | No | N/A |
| App ↔ External API | No | N/A |
| App ↔ Data Layer | No | N/A |
| Cross-platform | Yes | Responsive layout at 375px, 768px, 1440px viewports |

### Test Environment

- **Environment type**: Local (jsdom via Vitest)
- **Test data strategy**: Static fixtures from `awards-data.ts`
- **Isolation approach**: Fresh render per test

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|---|---|---|
| Next.js Image | Mock | Standard practice in existing tests |
| Next.js Link | Mock | Standard practice in existing tests |
| IntersectionObserver | Mock | Not available in jsdom; mock with manual trigger via `vi.fn()`, simulate intersection entries |
| scrollIntoView | Mock | Not available in jsdom; verify called with `{ behavior: 'smooth' }` |
| Element.scrollIntoView | Mock | `vi.fn()` on `HTMLElement.prototype.scrollIntoView` |
| Cookies (locale) | Mock | `vi.mock('next/headers')` returning mock cookie store |
| createClient (Supabase) | Mock | `vi.mock('@/libs/supabase/server')` for page.tsx tests |

### Test Scenarios Outline

1. **Happy Path**
   - [x] All 6 award cards render with correct data (title, fullDescription, quantity, prize)
   - [x] Sidebar shows 6 menu items matching award categories in correct order
   - [x] Clicking sidebar item calls scrollIntoView on corresponding section element
   - [x] Hero banner renders with image and gradient overlay div
   - [x] Section title renders sub-title (white, center), divider, and main title (gold, left)
   - [x] Sun* Kudos block renders with all text content and CTA link to `/sun-kudos`
   - [x] CTA button contains ArrowRightIcon
   - [x] "Signature 2025" card shows two prize tiers with "Hoặc" separator
   - [x] Award images render with correct dimensions (336x336) and alt text
   - [x] Award content cards have glass-morphism background class

2. **Error Handling**
   - [x] error.tsx renders error message and retry button, retry calls `reset()`
   - [x] loading.tsx renders skeleton placeholders

3. **Edge Cases**
   - [x] Active sidebar state updates when IntersectionObserver fires (mock observer callback)
   - [x] `isScrolling` flag prevents observer from updating active state during programmatic scroll
   - [x] Keyboard navigation: Tab focuses sidebar items, Enter activates, Arrow Up/Down moves focus
   - [x] Empty awards data array shows empty state message from i18n
   - [x] Deep link: section elements have correct `id` attributes matching slugs
   - [x] Each award section has `aria-labelledby` pointing to its title element

### Coverage Goals

| Area | Target | Priority |
|---|---|---|
| Award display components (card, image, content, prize) | 90%+ | High |
| Scroll-spy logic (AwardSystemClient) | 85%+ | High |
| Static components (hero, title, kudos) | 80%+ | Medium |
| Accessibility (ARIA, keyboard nav) | ARIA attribute checks | Medium |
| Responsive layout | Visual regression (optional, out of unit test scope) | Low |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved
- [x] Codebase research completed (existing components identified)
- [x] Middleware auth confirmed (protects `/awards-information` automatically)
- [x] `HomepageFooter` confirmed suitable for reuse (matches design spec)
- [x] `HomepageClient` confirmed suitable for reuse (locale state + header)
- [ ] Keyvisual hero image asset provided (fallback: `/images/bg-keyvisual.webp`)
- [ ] Award badge images at 336x336px confirmed (existing `public/images/awards/`)
- [ ] Full award description text obtained (multi-paragraph, from stakeholders or Figma)

### External Dependencies

- Google Fonts: Montserrat (already loaded in root layout via `next/font/google`)
- Google Fonts: Montserrat Alternates (already loaded in root layout — used by `HomepageFooter`)
- SVN-Gotham font: Optional, for KUDOS watermark only (fallback: Montserrat)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following TDD: test → implement → refactor

---

## Notes

- **Route placement**: Page at `src/app/(protected)/awards-information/page.tsx` per Constitution Principle II. This is the first page to use the `(protected)` route group — it only requires creating the folder, no `layout.tsx` needed. URL remains `/awards-information`.
- **Footer choice**: Use `HomepageFooter` (NOT `layout/Footer`). `HomepageFooter` has full design: logo 69x64, nav links (About SAA, Awards Info, Sun* Kudos, Tiêu chuẩn chung), and copyright. `layout/Footer` only has copyright text.
- **Data distinction**: Homepage `AWARD_CATEGORIES` in `homepage/awards-data.ts` has SHORT 1-line descriptions. The awards detail page `awards/awards-data.ts` will have FULL multi-paragraph `fullDescription` + quantity + prizes. These are intentionally separate data files. Fields `name`, `slug`, `imageUrl` should use the same values.
- **Type extension**: Create `AwardCategoryDetail` in `types/awards.ts` that extends `AwardCategory` from `types/homepage.ts`. Do NOT modify `homepage.ts`.
- **i18n reuse**: Keys `kudos.subtitle`, `kudos.label`, `kudos.title`, `kudos.description`, `kudos.detail`, `awards.caption`, `awards.detail` already exist — reuse them directly. Do NOT create duplicate keys.
- **Header reuse**: `AuthenticatedHeader` (via `HomepageClient`) already has `{ label: "Awards Information", href: "/awards-information" }` in nav items and marks active via `pathname === "/awards-information"`. No header changes needed.
- **ArrowRightIcon**: Confirmed missing from `src/components/ui/icons.tsx`. Must be added in Phase 1 (16x16, `currentColor`, SVG icon component).
- **Deep linking**: Each award `<section>` gets `id={award.slug}` (e.g., `id="top-talent"`), enabling URLs like `/awards-information#top-talent`. Handle initial hash scroll in `AwardSystemClient` `useEffect`.
- **Award list width**: Use `flex-1` rather than fixed pixel width. Design shows sidebar 178px within 1152px content area, but exact remaining width varies slightly in design-style (856px vs 853px). Flexbox resolves this naturally.
- **Transition durations**: Nav/sidebar items 200ms ease-in-out, CTA button 150ms ease-in-out (from design-style Animation & Transitions table).
- **Content card padding**: Not explicitly documented in design-style. Inspect from Figma during Phase 2.4 implementation. Estimated 24-32px based on visual spacing.
