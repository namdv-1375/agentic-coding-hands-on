# Implementation Plan: Sun* Kudos

**Frame**: `2940:13431-Sun* Kudos - Live board`
**Date**: 2026-03-18
**Spec**: `specs/2940-13431-sun-kudos/spec.md`
**Reviewed**: 2026-03-18 (Staff Engineer review -- see Review Log at bottom)

---

## Summary

Sun* Kudos is a large recognition feature comprising five major sections: KV Hero, Highlight Kudos carousel, Spotlight Board word-cloud, All Kudos feed with sidebar, and interactive capabilities (heart, copy link, send kudos, Secret Box). The implementation follows a Server Component-first approach with Client Components only for interactive sections (carousel, heart toggle, spotlight visualization, infinite scroll). Data is stored in Supabase with RLS, fetched via API Route Handlers, and rendered with Tailwind CSS 4.x using design tokens from the Figma spec.

---

## Technical Context

**Language/Framework**: TypeScript 5.x (strict) / Next.js 15 App Router
**Primary Dependencies**: React 19, Tailwind CSS 4.x, @supabase/ssr, @supabase/supabase-js
**Database**: Supabase (PostgreSQL with RLS)
**Testing**: Vitest (unit/component), Playwright (e2e)
**State Management**: React useState + URL search params for filters; optimistic updates for hearts
**API Style**: REST via Next.js Route Handlers (`src/app/api/`)
**Deployment**: Cloudflare Workers via @opennextjs/cloudflare

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (Clean Code, files < 300 lines, functions < 50 lines)
- [x] Uses approved libraries and patterns (Next.js App Router, Supabase, Tailwind CSS)
- [x] Adheres to folder structure guidelines (`src/app/(protected)/`, `src/components/kudos/`, `src/app/api/kudos/`)
- [x] Meets security requirements (Supabase Auth, RLS, input validation on client + server)
- [x] Follows testing standards (TDD Red-Green-Refactor, Vitest for unit/component tests)

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| **REJECTED**: ~~`d3-cloud` for Spotlight Board word-cloud~~ | `d3-cloud` depends on the `canvas` Node.js native module for text measurement. This is incompatible with Cloudflare Workers runtime. Even as a client-only component, Next.js SSR pass would fail. **Use custom SVG layout instead** (see Phase 5 revised approach). | Pure CSS approach: infeasible for dynamic positioning of 100+ names. `d3-cloud`: runtime incompatible. |
| Potential use of `embla-carousel-react` for Highlight carousel | Constitution says prefer built-ins, but no built-in carousel exists. embla-carousel-react v8+ supports React 19 (peer dep `react >=16`). It is lightweight (~4KB gzipped), has no Node.js dependencies, runs purely in the browser, and is Cloudflare-compatible. **Verify v8.6+ is installed** which has explicit React 19 support. | CSS-only carousel: lacks swipe/keyboard navigation. Custom scroll-snap: limited accessibility support. |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based under `src/components/kudos/`. Each major section is its own component. Shared primitives in `src/components/ui/`.
- **Styling Strategy**: Tailwind CSS 4.x with arbitrary values matching design tokens from `design-style.md`. No CSS modules. Colors use hex values directly (e.g., `bg-[#00101A]`, `text-[#FFEA9E]`, `border-[#998C5F]`).
- **Data Fetching**: Server Components fetch initial data in `page.tsx`. Client Components use `fetch()` to Route Handlers for interactions (heart toggle, infinite scroll, filter changes). No React Query -- use native fetch with manual cache invalidation to minimize dependencies.
- **Server vs Client split**:
  - **Server Components**: Page layout, initial feed rendering, sidebar stats, section headers
  - **Client Components**: Carousel (`"use client"`), heart toggle button, Spotlight Board canvas, filter dropdowns, infinite scroll wrapper, send kudos dialog, toast notifications, search input

### Backend Approach

- **API Design**: RESTful Route Handlers under `src/app/api/kudos/`. Each endpoint is a separate `route.ts` file.
- **Data Access**: Direct Supabase client queries via `createClient()` from `@/libs/supabase/server`. No repository pattern (YAGNI -- single data source).
- **Validation**: Zod schemas for request body validation in POST endpoints. Shared validation schemas in `src/types/kudos.ts`.

### Integration Points

- **Existing Services**: Supabase Auth (session via cookies), existing `createClient` patterns in `src/libs/supabase/server.ts` and `src/libs/supabase/client.ts`
- **Shared Components**: `HomepageClient` wrapper for header + locale, `AuthenticatedHeader`, `HomepageFooter`, existing icons in `src/components/ui/icons.tsx`
- **Existing Patterns**: Awards Information page (`src/app/(protected)/awards-information/`) as reference for page structure, loading, error boundaries
- **Navigation**: `AuthenticatedHeader` already has `/sun-kudos` nav link. `KudosSection` on homepage links to `/sun-kudos`.

---

## Database Schema Design

### Table: `kudos`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() | Unique kudos ID |
| sender_id | uuid | NOT NULL, FK -> auth.users(id) | User who sent the kudos |
| receiver_id | uuid | NOT NULL, FK -> auth.users(id) | User who received the kudos |
| message | text | NOT NULL, CHECK(length >= 10 AND length <= 1000) | Kudos message content |
| category | text | NULL | Category tag (e.g., "IDOL GIOI TRE") |
| created_at | timestamptz | NOT NULL, DEFAULT now() | Creation timestamp (UTC) |
| updated_at | timestamptz | NOT NULL, DEFAULT now() | Last update timestamp |

**Indexes**:
- `idx_kudos_created_at` on `created_at DESC` (feed ordering)
- `idx_kudos_receiver_id` on `receiver_id` (stats queries)
- `idx_kudos_sender_id` on `sender_id` (stats queries)

**RLS Policies**:
- SELECT: Authenticated users can read all kudos
- INSERT: Authenticated users can insert where `sender_id = auth.uid()` AND `receiver_id != auth.uid()`
- UPDATE: None (kudos are immutable after creation)
- DELETE: None (out of scope per spec)

### Table: `kudos_hashtags`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() | Unique ID |
| kudos_id | uuid | NOT NULL, FK -> kudos(id) ON DELETE CASCADE | Associated kudos |
| hashtag | text | NOT NULL | Hashtag value (e.g., "#Dedicated") |

**Indexes**:
- `idx_kudos_hashtags_kudos_id` on `kudos_id`
- `idx_kudos_hashtags_hashtag` on `hashtag` (filter queries)

**RLS Policies**:
- SELECT: Authenticated users can read all
- INSERT: Authenticated users can insert where kudos_id belongs to a kudos they sent

### Table: `kudos_images`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() | Unique ID |
| kudos_id | uuid | NOT NULL, FK -> kudos(id) ON DELETE CASCADE | Associated kudos |
| image_url | text | NOT NULL | Supabase Storage URL |
| sort_order | smallint | NOT NULL, DEFAULT 0 | Display order (0-4) |

**Indexes**:
- `idx_kudos_images_kudos_id` on `kudos_id`

**RLS Policies**:
- SELECT: Authenticated users can read all
- INSERT: Authenticated users can insert where kudos_id belongs to a kudos they sent

### Table: `kudos_hearts`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() | Unique ID |
| kudos_id | uuid | NOT NULL, FK -> kudos(id) ON DELETE CASCADE | Hearted kudos |
| user_id | uuid | NOT NULL, FK -> auth.users(id) | User who hearted |
| created_at | timestamptz | NOT NULL, DEFAULT now() | When hearted |

**Constraints**:
- UNIQUE(kudos_id, user_id) -- one heart per user per kudos (this unique constraint implicitly creates a composite index, so no separate index on `(kudos_id, user_id)` is needed)

**Indexes**:
- The UNIQUE constraint on `(kudos_id, user_id)` serves as the primary index for both toggle lookups and count-by-kudos queries (leftmost prefix = `kudos_id`)
- `idx_kudos_hearts_user_id` on `user_id` (for "hearts received by user" stats queries)

**RLS Policies**:
- SELECT: Authenticated users can read all
- INSERT: Authenticated users can insert where `user_id = auth.uid()` AND kudos sender_id != auth.uid()
- DELETE: Authenticated users can delete where `user_id = auth.uid()` (unheart)

### Table: `secret_boxes`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() | Unique ID |
| user_id | uuid | NOT NULL, FK -> auth.users(id) | Owner |
| reward_description | text | NULL | Reward text (NULL if unopened) |
| is_opened | boolean | NOT NULL, DEFAULT false | Whether opened |
| opened_at | timestamptz | NULL | When opened |
| created_at | timestamptz | NOT NULL, DEFAULT now() | When awarded |

**Indexes**:
- `idx_secret_boxes_user_id` on `user_id`

**RLS Policies**:
- SELECT: Authenticated users can read where `user_id = auth.uid()`
- UPDATE: Authenticated users can update where `user_id = auth.uid()` (open box)

### Table: `departments` (reference/lookup)

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() | Unique ID |
| name | text | NOT NULL, UNIQUE | Department name (e.g., "Engineering", "Design") |
| is_active | boolean | NOT NULL, DEFAULT true | Whether selectable in filter |

**RLS Policies**:
- SELECT: Authenticated users can read all active departments

**Note**: This table is required for the department filter (US11, FR-007). If departments already exist in the `profiles` table as a text column, an alternative is to query `SELECT DISTINCT department FROM profiles` -- but a dedicated lookup table is preferred for consistency with the hashtags pattern and to support admin management.

### Table: `profiles` (prerequisite -- verify existence)

The `profiles` table is assumed to already exist (referenced by the auth system). It MUST have at minimum:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | uuid | PK, FK -> auth.users(id) | User ID |
| full_name | text | NOT NULL | Display name |
| avatar_url | text | NULL | Profile image URL |
| badge | text | NULL | Rank code (e.g., "CECV2") |
| title | text | NULL | Badge title (e.g., "Rising Hero") |
| department | text | NULL | Department name |
| star_count | integer | NOT NULL, DEFAULT 0 | Star indicator count |

**Action**: Verify this table exists in the current Supabase schema. If missing, add its creation to Phase 0 migration. If it exists but lacks columns (badge, title, star_count), add an ALTER TABLE migration.

### Table: `hashtags` (reference/lookup)

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() | Unique ID |
| name | text | NOT NULL, UNIQUE | Hashtag name (e.g., "#Dedicated") |
| is_active | boolean | NOT NULL, DEFAULT true | Whether selectable |

**RLS Policies**:
- SELECT: Authenticated users can read all active hashtags

### View: `kudos_with_counts` (materialized or regular view)

```sql
-- NOTE: ARRAY_AGG(DISTINCT ...) cannot be combined with ORDER BY in PostgreSQL.
-- Use a subquery for ordered image aggregation, or accept unordered DISTINCT.
-- The approach below uses subqueries for correctness.
CREATE VIEW kudos_with_counts AS
SELECT
  k.*,
  COALESCE(heart_counts.cnt, 0) AS heart_count,
  sender_profile.full_name AS sender_name,
  sender_profile.avatar_url AS sender_avatar,
  sender_profile.badge AS sender_badge,
  sender_profile.title AS sender_title,
  receiver_profile.full_name AS receiver_name,
  receiver_profile.avatar_url AS receiver_avatar,
  receiver_profile.badge AS receiver_badge,
  receiver_profile.title AS receiver_title,
  (SELECT ARRAY_AGG(DISTINCT kht.hashtag)
   FROM kudos_hashtags kht WHERE kht.kudos_id = k.id) AS hashtags,
  (SELECT ARRAY_AGG(ki.image_url ORDER BY ki.sort_order)
   FROM kudos_images ki WHERE ki.kudos_id = k.id) AS images
FROM kudos k
LEFT JOIN (
  SELECT kudos_id, COUNT(*) AS cnt FROM kudos_hearts GROUP BY kudos_id
) heart_counts ON heart_counts.kudos_id = k.id
LEFT JOIN profiles sender_profile ON sender_profile.id = k.sender_id
LEFT JOIN profiles receiver_profile ON receiver_profile.id = k.receiver_id;
```

**Performance note**: This view uses correlated subqueries for hashtags and images, which is acceptable given that each kudos has at most 5 hashtags and 5 images. For the feed query (paginated, 10 items), this is efficient. For the highlights query (top 5), this is efficient. If performance degrades at scale (10k+ kudos), consider a materialized view refreshed on a schedule.

### Supabase RPC Functions

```sql
-- Toggle heart (atomic operation to prevent race conditions)
CREATE OR REPLACE FUNCTION toggle_kudos_heart(p_kudos_id uuid)
RETURNS json AS $$
DECLARE
  v_existing_id uuid;
  v_sender_id uuid;
  v_new_count bigint;
BEGIN
  -- Check if user is the sender (cannot heart own kudos)
  SELECT sender_id INTO v_sender_id FROM kudos WHERE id = p_kudos_id;
  IF v_sender_id = auth.uid() THEN
    RAISE EXCEPTION 'Cannot heart your own kudos';
  END IF;

  -- Check for existing heart
  SELECT id INTO v_existing_id
  FROM kudos_hearts
  WHERE kudos_id = p_kudos_id AND user_id = auth.uid();

  IF v_existing_id IS NOT NULL THEN
    DELETE FROM kudos_hearts WHERE id = v_existing_id;
  ELSE
    INSERT INTO kudos_hearts (kudos_id, user_id) VALUES (p_kudos_id, auth.uid());
  END IF;

  SELECT COUNT(*) INTO v_new_count FROM kudos_hearts WHERE kudos_id = p_kudos_id;

  RETURN json_build_object(
    'hearted', v_existing_id IS NULL,
    'heart_count', v_new_count
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Get user kudos stats
CREATE OR REPLACE FUNCTION get_kudos_stats()
RETURNS json AS $$
DECLARE
  v_result json;
BEGIN
  SELECT json_build_object(
    'kudos_received', (SELECT COUNT(*) FROM kudos WHERE receiver_id = auth.uid()),
    'kudos_sent', (SELECT COUNT(*) FROM kudos WHERE sender_id = auth.uid()),
    'hearts_received', (
      SELECT COUNT(*) FROM kudos_hearts kh
      JOIN kudos k ON k.id = kh.kudos_id
      WHERE k.receiver_id = auth.uid()
    ),
    'secret_boxes_opened', (SELECT COUNT(*) FROM secret_boxes WHERE user_id = auth.uid() AND is_opened = true),
    'secret_boxes_remaining', (SELECT COUNT(*) FROM secret_boxes WHERE user_id = auth.uid() AND is_opened = false)
  ) INTO v_result;
  RETURN v_result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Get spotlight data (name + kudos count)
CREATE OR REPLACE FUNCTION get_spotlight_data()
RETURNS SETOF json AS $$
  SELECT json_build_object(
    'user_id', p.id,
    'name', p.full_name,
    'kudos_count', COUNT(k.id)
  )
  FROM profiles p
  LEFT JOIN kudos k ON k.receiver_id = p.id
  GROUP BY p.id, p.full_name
  HAVING COUNT(k.id) > 0
  ORDER BY COUNT(k.id) DESC;
$$ LANGUAGE sql SECURITY DEFINER;
```

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/2940-13431-sun-kudos/
├── spec.md              # Feature specification
├── plan.md              # This file
├── design-style.md      # Design tokens and visual specs
├── tasks.md             # Task breakdown (next step)
└── assets/              # Design reference images
```

### Source Code (affected areas)

```text
# Page Route
src/app/(protected)/sun-kudos/
├── page.tsx                    # Server Component: main page, fetches initial data
├── loading.tsx                 # Streaming loading skeleton
├── error.tsx                   # Error boundary with retry

# Feature Components
src/components/kudos/
├── kudos-page-client.tsx       # Client wrapper (locale state, header integration)
├── kv-hero.tsx                 # KV Kudos Hero section (Server Component)
├── kudos-input.tsx             # "Ghi nhan" pill input (Client Component)
├── search-input.tsx            # "Tim kiem" pill input (Client Component)
├── section-title.tsx           # Reusable section title with gold text
├── highlight-section.tsx       # Highlight Kudos section wrapper
├── highlight-carousel.tsx      # Carousel with navigation (Client Component)
├── highlight-kudo-card.tsx     # Individual highlight card
├── carousel-pagination.tsx     # "2/5" pagination controls (Client Component)
├── filter-button.tsx           # Hashtag/Phong ban filter button (Client Component)
├── filter-dropdown.tsx         # Dropdown list for filter options (Client Component)
├── spotlight-section.tsx       # Spotlight Board section wrapper
├── spotlight-board.tsx         # Interactive word-cloud canvas (Client Component)
├── spotlight-activity-feed.tsx # Activity feed ticker (Client Component)
├── all-kudos-section.tsx       # All Kudos section wrapper
├── kudos-feed.tsx              # Feed list with infinite scroll (Client Component)
├── kudo-post-card.tsx          # Individual kudos post card
├── kudo-user-info.tsx          # Sender/receiver avatar + name + badge
├── kudo-image-gallery.tsx      # Image thumbnail row
├── kudo-hashtags.tsx           # Hashtag list row
├── heart-button.tsx            # Heart toggle button (Client Component)
├── copy-link-button.tsx        # Copy link button (Client Component)
├── kudos-sidebar.tsx           # Sidebar wrapper
├── stats-box.tsx               # Personal kudos statistics box
├── stat-row.tsx                # Individual stat label + value row
├── secret-box-button.tsx       # "Mo Secret Box" CTA (Client Component)
├── sunner-list.tsx             # "10 SUNNER NHAN QUA" list
├── sunner-list-item.tsx        # Individual Sunner row
├── send-kudos-dialog.tsx       # Create kudos dialog (Client Component)
├── kudos-detail-modal.tsx      # Full kudos detail view (Client Component)
├── toast.tsx                   # Toast notification component (Client Component)
├── avatar.tsx                  # Reusable avatar with fallback initials
└── empty-state.tsx             # Empty state message

# API Routes
src/app/api/kudos/
├── route.ts                    # GET (paginated feed), POST (create kudos)
├── highlights/
│   └── route.ts                # GET (top 5 highlighted kudos)
├── [id]/
│   ├── route.ts                # GET (single kudos detail)
│   └── heart/
│       └── route.ts            # POST (toggle heart)
├── stats/
│   └── route.ts                # GET (current user stats)
├── spotlight/
│   └── route.ts                # GET (spotlight word-cloud data)
└── recent-gifts/
    └── route.ts                # GET (10 recent gift recipients)

src/app/api/hashtags/
└── route.ts                    # GET (available hashtags)

src/app/api/departments/
└── route.ts                    # GET (departments list)

src/app/api/secret-box/
└── open/
    └── route.ts                # POST (open a secret box)

src/app/api/profiles/
├── search/
│   └── route.ts                # GET (search Sunner profiles by name)
└── [id]/
    └── route.ts                # GET (single profile for hover preview -- spec FR-014)

# Types
src/types/kudos.ts              # All kudos-related TypeScript types and Zod schemas

# Icons -- IMPORTANT: icons.tsx is already ~257 lines. Adding 8 icons would exceed the 300-line limit.
# Split into a new file for kudos-specific icons:
src/components/ui/kudos-icons.tsx  # New file: HeartIcon, LinkIcon, GiftIcon, SearchIcon, PenIcon, ChevronLeftIcon, ChevronRightIcon, PanZoomIcon

# Tests
src/__tests__/
├── components/kudos/
│   ├── kv-hero.test.tsx
│   ├── highlight-carousel.test.tsx
│   ├── highlight-kudo-card.test.tsx
│   ├── kudo-post-card.test.tsx
│   ├── heart-button.test.tsx
│   ├── copy-link-button.test.tsx
│   ├── stats-box.test.tsx
│   ├── sunner-list.test.tsx
│   ├── filter-button.test.tsx
│   ├── kudos-feed.test.tsx
│   ├── send-kudos-dialog.test.tsx
│   ├── avatar.test.tsx
│   ├── toast.test.tsx
│   ├── empty-state.test.tsx
│   ├── spotlight-board.test.tsx       # Word-cloud layout + rendering
│   ├── send-kudos-dialog.test.tsx     # Form validation + submission
│   └── kudos-detail-modal.test.tsx    # Detail view + focus management
├── api/kudos/
│   ├── route.test.ts                  # GET (feed) + POST (create)
│   ├── highlights.test.ts
│   ├── heart.test.ts
│   ├── stats.test.ts
│   ├── spotlight.test.ts
│   └── recent-gifts.test.ts          # Missing: recent gifts endpoint test
├── api/profiles/
│   ├── search.test.ts                 # Profile search endpoint test
│   └── profile-detail.test.ts        # Profile hover preview endpoint test
├── api/hashtags/
│   └── route.test.ts                  # Hashtags list endpoint test
├── api/departments/
│   └── route.test.ts                  # Departments list endpoint test
├── api/secret-box/
│   └── open.test.ts                   # Secret box open endpoint test
└── types/
    └── kudos-validation.test.ts

# Database Migrations
supabase/migrations/
├── 20260318_000_verify_or_create_profiles_table.sql  # MUST run first -- all other tables depend on profiles
├── 20260318_001_create_hashtags_table.sql
├── 20260318_002_create_departments_table.sql          # NEW: required for department filter
├── 20260318_003_create_kudos_table.sql
├── 20260318_004_create_kudos_hashtags_table.sql
├── 20260318_005_create_kudos_images_table.sql
├── 20260318_006_create_kudos_hearts_table.sql
├── 20260318_007_create_secret_boxes_table.sql
├── 20260318_008_create_kudos_views.sql
├── 20260318_009_create_kudos_rpc_functions.sql
├── 20260318_010_create_rls_policies.sql
└── 20260318_011_create_storage_bucket.sql             # NEW: kudos-images Storage bucket + policies
```

---

## Implementation Strategy

### Phase 0: Assets + Database Schema (Foundation)

**Goal**: Set up all infrastructure before writing feature code.

**Tasks**:
1. **Verify `profiles` table** exists in Supabase with required columns (full_name, avatar_url, badge, title, department, star_count). If missing or incomplete, create/alter it first -- all other tables depend on it via foreign keys and joins.
2. Create database migration files for all tables (kudos, kudos_hashtags, kudos_images, kudos_hearts, secret_boxes, hashtags, **departments**)
3. Create RLS policies for all tables (including departments)
4. Create RPC functions (toggle_kudos_heart, get_kudos_stats, get_spotlight_data)
5. Create the `kudos_with_counts` view (using corrected SQL with subqueries -- see schema section)
6. Seed hashtags table with predefined values (#Dedicated, #Inspiring, #Creative, #Innovative, #TeamPlayer, etc.)
7. Seed departments table with current department names from the organization
8. **Create Supabase Storage bucket** `kudos-images` for image uploads (max 5MB per file, JPEG/PNG/WebP accepted). Configure Storage RLS: authenticated users can upload to `kudos-images/{user_id}/` path; all authenticated users can read.
9. Create new icon file `src/components/ui/kudos-icons.tsx` (existing `icons.tsx` is ~257 lines; adding 8+ icons would exceed the 300-line constitution limit): HeartIcon, LinkIcon, GiftIcon, SearchIcon (magnifier), PenIcon (write), ChevronLeftIcon, ChevronRightIcon, PanZoomIcon
10. Add kudos-page-specific i18n keys to `src/i18n/translations.ts`
11. **Obtain and bundle SVN-Gotham font file** into `public/fonts/` (currently only `DigitalNumbers-Regular.woff` exists there). Montserrat is likely loaded via Google Fonts in `layout.tsx` -- verify. Register SVN-Gotham as a `localFont` in `layout.tsx` or a kudos-specific layout.
12. **Install `embla-carousel-react` v8.6+** (verified React 19 compatible). Do NOT install `d3-cloud` (incompatible with edge runtime -- see revised Spotlight approach in Phase 5).

**Deliverables**: Database schema live, Storage bucket ready, icons available, fonts loaded, translations ready.

### Phase 1: Types + API Routes + Base Layout (Foundation)

**Goal**: Establish the data layer and page skeleton.

**Tasks**:
1. Define TypeScript types in `src/types/kudos.ts`:
   - `Kudos`, `KudosWithDetails`, `KudosHeart`, `KudosImage`, `KudosHashtag`
   - `UserKudosStats`, `SpotlightEntry`, `RecentGiftRecipient`
   - `CreateKudosRequest`, `CreateKudosResponse`
   - Zod validation schemas: `createKudosSchema`, `heartToggleSchema`
2. Create API Route Handlers (test-first):
   - `GET /api/kudos` -- paginated feed with optional hashtag/department filters
   - `POST /api/kudos` -- create new kudos with validation
   - `GET /api/kudos/highlights` -- top 5 by heart count
   - `GET /api/kudos/[id]` -- single kudos detail
   - `POST /api/kudos/[id]/heart` -- toggle heart (calls RPC)
   - `GET /api/kudos/stats` -- current user stats (calls RPC)
   - `GET /api/kudos/spotlight` -- word-cloud data (calls RPC)
   - `GET /api/kudos/recent-gifts` -- 10 recent gift recipients
   - `GET /api/hashtags` -- list hashtags
   - `GET /api/departments` -- list departments
   - `POST /api/secret-box/open` -- open a secret box
   - `GET /api/profiles/search` -- search by name
   - `GET /api/profiles/[id]` -- single profile for hover preview (FR-014)
3. Create page skeleton:
   - `src/app/(protected)/sun-kudos/page.tsx` -- Server Component, fetches initial data
   - `src/app/(protected)/sun-kudos/loading.tsx` -- Dark skeleton with shimmer
   - `src/app/(protected)/sun-kudos/error.tsx` -- Error boundary with retry
4. Create `src/components/kudos/kudos-page-client.tsx` -- Client wrapper (same pattern as `HomepageClient`)

**Deliverables**: Full API layer, page renders with skeleton, types defined.

### Phase 2: KV Hero + Highlight Carousel (US4, US11 -- filter, US6 -- search)

**Goal**: Implement the top two visual sections.

**Tasks**:
1. `src/components/kudos/kv-hero.tsx` -- Hero section with title, KUDOS logo, action bar
2. `src/components/kudos/kudos-input.tsx` -- "Ghi nhan" pill input (opens dialog -- dialog in Phase 4)
3. `src/components/kudos/search-input.tsx` -- "Tim kiem" pill input (search in Phase 4)
4. `src/components/kudos/section-title.tsx` -- Reusable gold section title (57px Montserrat)
5. `src/components/kudos/highlight-section.tsx` -- Section wrapper with header, filters, carousel
6. `src/components/kudos/filter-button.tsx` -- Filter button with chevron-down
7. `src/components/kudos/filter-dropdown.tsx` -- Dropdown list for filter selections
8. `src/components/kudos/highlight-carousel.tsx` -- Carousel with slide transitions (Client Component)
   - Install `embla-carousel-react` or implement CSS scroll-snap + JS
   - Keyboard navigation (left/right arrows)
   - `aria-roledescription="carousel"`, `role="group"` per slide
   - Respect `prefers-reduced-motion`
9. `src/components/kudos/highlight-kudo-card.tsx` -- 528px card with gold border
10. `src/components/kudos/carousel-pagination.tsx` -- "2/5" with navigation arrows
11. `src/components/kudos/kudo-user-info.tsx` -- Sender/receiver info (avatar + name + badge + title)
12. `src/components/kudos/avatar.tsx` -- Avatar with fallback initials on colored circle

**Design Tokens Applied**:
- Hero title: `text-[36px] leading-[44px] font-bold text-[#FFEA9E]` (Montserrat)
- KUDOS logo: `text-[139.78px] leading-[34.95px] tracking-[-13%] text-[#DBD1C1]` (SVN-Gotham)
- Section title: `text-[57px] leading-[64px] font-bold text-[#FFEA9E] tracking-[-0.25px]`
- Pill inputs: `h-[72px] rounded-full border border-[#998C5F] bg-[rgba(255,234,158,0.1)]`
- Filter buttons: `border border-[#998C5F] bg-[rgba(255,234,158,0.1)] px-4 py-4`
- Highlight card: `w-[528px] border-4 border-[#FFEA9E] bg-[#FFF8E1] p-6 pb-4`
- Carousel arrows: `w-20 h-20`

**Deliverables**: Hero section renders, carousel navigates, filters work.

### Phase 3: All Kudos Feed + Sidebar (US2, US7, US5 -- copy)

**Goal**: Implement the main content consumption area.

**Tasks**:
1. `src/components/kudos/all-kudos-section.tsx` -- Section wrapper with header + two-column layout
2. `src/components/kudos/kudos-feed.tsx` -- Feed list with infinite scroll (Client Component)
   - Intersection Observer for infinite scroll trigger
   - Fetches next page via `GET /api/kudos?page=N&limit=10`
   - Shows loading spinner at bottom while fetching
3. `src/components/kudos/kudo-post-card.tsx` -- 680px card with 24px border-radius
   - Sender/receiver info with arrow between them
   - Category tag badge
   - Timestamp (HH:mm - MM/DD/YYYY format)
   - Message content (max 5 lines with "..." truncation via CSS `line-clamp-5`)
   - Image gallery
   - Hashtags row (clickable -- triggers filter)
   - Action bar (heart + copy link)
4. `src/components/kudos/kudo-image-gallery.tsx` -- Horizontal row of max 5 thumbnails
5. `src/components/kudos/kudo-hashtags.tsx` -- Hashtag pills, clickable
6. `src/components/kudos/heart-button.tsx` -- Heart toggle (Client Component)
   - Optimistic UI: immediate visual toggle + count change
   - Calls `POST /api/kudos/[id]/heart`
   - On error: revert optimistic update, show toast
   - Debounce rapid clicks (200ms)
   - `aria-pressed` state, `aria-label` with count
   - Disabled if user is the sender
   - Heart animation: scale on toggle (200ms ease-out)
7. `src/components/kudos/copy-link-button.tsx` -- Copy URL to clipboard (Client Component)
   - Uses `navigator.clipboard.writeText()`
   - Shows toast "Link copied -- ready to share!"
   - `role="status"` or `aria-live="polite"` on toast
8. `src/components/kudos/toast.tsx` -- Toast notification component
   - Fixed position bottom-right
   - Auto-dismiss after 3 seconds
   - `bg-[#1A1A1A] border border-[#998C5F] rounded-lg`
9. `src/components/kudos/kudos-sidebar.tsx` -- Sidebar wrapper (sticky on desktop)
10. `src/components/kudos/stats-box.tsx` -- Stats display with description list (`<dl>`)
11. `src/components/kudos/stat-row.tsx` -- Label (22px white) + value (32px gold)
12. `src/components/kudos/secret-box-button.tsx` -- CTA button (disabled when 0 remaining)
13. `src/components/kudos/sunner-list.tsx` -- "10 SUNNER NHAN QUA MOI NHAT" container
14. `src/components/kudos/sunner-list-item.tsx` -- Avatar + name + description row
15. `src/components/kudos/empty-state.tsx` -- "No kudos yet" message

**Design Tokens Applied**:
- Post card: `w-[680px] bg-[#FFF8E1] rounded-3xl p-10 pb-4`
- Card text: `text-[20px] leading-[32px] font-bold text-[#00101A]`
- Sidebar: `w-[422px] flex flex-col gap-6`
- Stats box: `border border-[#998C5F] bg-[#00070C] p-6`
- Stat label: `text-[22px] leading-[28px] font-bold text-white`
- Stat value: `text-[32px] leading-[40px] font-bold text-[#FFEA9E]`
- CTA button: `bg-[#FFEA9E] rounded-lg h-[60px] text-[#00101A]`
- Content layout: `px-[144px] flex gap-[80px] justify-between`
- Sunner item: `h-16 gap-2 items-center`
- Feed gap: `gap-10`

**Deliverables**: Full feed renders, heart works, sidebar displays stats.

### Phase 4: Interactions (US1 -- send, US5 -- copy, US8 -- secret box, US6 -- search, US10 -- detail)

**Goal**: Implement all interactive dialogs and forms.

**Tasks**:
1. `src/components/kudos/send-kudos-dialog.tsx` -- Modal dialog (Client Component)
   - Form fields: recipient search/select, message textarea, hashtag multiselect, image upload (max 5)
   - Client-side validation with Zod schema
   - Recipient search via `GET /api/profiles/search?q=...`
   - Image upload to Supabase Storage
   - Submit via `POST /api/kudos`
   - On success: close dialog, prepend to feed, update stats, show toast
   - On error: show validation errors in form
   - Focus management: trap focus in dialog, return to trigger on close
   - Character counter for message (remaining out of 1000)
2. `src/components/kudos/kudos-detail-modal.tsx` -- Full kudos detail (Client Component)
   - Triggered by "Xem chi tiet" button in highlight cards
   - Full message without truncation
   - Larger images
   - Heart button functional
   - Close button returns focus to trigger
3. Wire up `search-input.tsx` to `GET /api/profiles/search`
   - Debounced search (300ms)
   - Results dropdown with avatar + name
   - Click navigates to profile page
4. Wire up `secret-box-button.tsx` to open Secret Box dialog/navigate to Secret Box frame
   - Calls `POST /api/secret-box/open`
   - Updates stats on success

**Deliverables**: Users can send kudos, view details, search, open secret boxes.

### Phase 5: Spotlight Board (US9)

**Goal**: Implement the interactive word-cloud visualization.

**Tasks**:
1. `src/components/kudos/spotlight-section.tsx` -- Section wrapper with header
2. `src/components/kudos/spotlight-board.tsx` -- Interactive visualization (Client Component)
   - Canvas or SVG rendering of names as word-cloud
   - Names sized proportionally to kudos count
   - Various opacities (0.1 to 1.0) based on position/rank
   - Total "388 KUDOS" counter
   - Search input to highlight/zoom to a name
   - Pan/zoom toggle control
   - Hover shows kudos count tooltip
   - Click navigates to profile
   - Keyboard accessible: tab to search, arrow keys for pan
   - `prefers-reduced-motion`: disable auto-animation
   - Dimensions: 1157x548px desktop, responsive
3. `src/components/kudos/spotlight-activity-feed.tsx` -- Activity ticker (Client Component)
   - Scrolling text items with fading opacity (1.0 -> 0.1)
   - Format: "HH:mmPM [Name] da nhan duoc mot Kudos moi"
   - Auto-scroll with new items appearing at top
   - Polls `GET /api/kudos?limit=5&page=1` every 30 seconds for recent activity

**Technical Approach for Word-Cloud (REVISED -- d3-cloud rejected)**:

`d3-cloud` is **NOT compatible** with this stack. It depends on the `canvas` Node.js native module for text measurement (via `node-canvas`). This will:
- Fail on Cloudflare Workers edge runtime (no native modules)
- Fail during Next.js SSR pass even for Client Components (server render happens first)
- Require heavy polyfilling that is unreliable

**Approved approach -- Custom SVG layout**:
1. **Layout algorithm**: Implement a simple spiral/grid placement algorithm in pure TypeScript (no native dependencies). For each name, calculate `fontSize` proportional to `kudosCount / maxKudosCount`, then place on a logarithmic spiral from center outward, checking for bounding-box collisions using a simple rectangle intersection test. This is ~100 lines of pure math, no Canvas API needed.
2. **Render with SVG**: `<svg>` with `<text>` elements (DOM nodes = accessible, selectable, screen-reader compatible). Use `viewBox` for responsiveness.
3. **Text measurement**: Use a hidden `<span>` element with `getBoundingClientRect()` in the browser (client-side only, within `useEffect`). This avoids the Canvas dependency entirely.
4. **Pan/zoom**: CSS `transform: translate(x,y) scale(z)` on a `<g>` wrapper. Use pointer events for drag, wheel events for zoom.
5. **Search**: Highlight matching name by changing fill to `#FFEA9E` (gold). Non-matching names reduce to opacity 0.2.
6. **Performance**: For 500+ names, compute layout once on mount and cache. Only re-layout on data change. Use `will-change: transform` on the pan/zoom container.
7. **Fallback**: If layout computation exceeds 2 seconds (unlikely for <500 names), show a simple ranked list instead.

**Alternative considered**: `react-wordcloud` (wraps d3-cloud -- same Canvas dependency, rejected). `@visx/wordcloud` (also wraps d3-cloud, rejected). The custom approach is the only viable option for Cloudflare Workers compatibility.

**Deliverables**: Spotlight Board renders with names, search works, activity feed scrolls.

### Phase 6: Polish (Loading, Error, Accessibility, Responsive)

**Goal**: Production-ready quality.

**Tasks**:
1. **Loading states**:
   - `loading.tsx`: Full page skeleton matching section layout
   - Carousel skeleton: shimmer cards (528px)
   - Feed skeleton: shimmer post cards (680px)
   - Sidebar skeleton: shimmer stat rows
   - Inline loading spinners for infinite scroll, heart toggle
2. **Error handling**:
   - `error.tsx`: "Khong the tai trang Kudos" with retry button
   - Individual section error fallbacks (e.g., carousel fails, feed still works)
   - Network error on heart: revert optimistic update, show error toast
   - Image load failure: fallback placeholder
   - Avatar load failure: initials on colored circle
3. **Accessibility audit**:
   - Verify all ARIA attributes per spec (carousel, heart, filters, toast)
   - Keyboard navigation flow: tab order through all interactive elements
   - Screen reader testing: labels, live regions, descriptions
   - Color contrast verification (WCAG AA)
   - Touch targets >= 44x44px on mobile
   - Skip navigation link
   - `prefers-reduced-motion` for all animations
4. **Responsive implementation**:
   - Mobile (< 768px):
     - `px-4`, stacked inputs, single carousel card, single-column feed/sidebar
     - Section titles: `text-[36px] leading-[44px]`
     - Cards: full width, `p-4`
     - Hamburger menu for header nav (existing pattern)
   - Tablet (768-1024px):
     - `px-12`, 2 carousel cards visible, single column or narrow sidebar
     - Section titles: `text-[48px]`
   - Desktop (>= 1025px):
     - Default design (1440px max, `px-[144px]`)
5. **Animations**:
   - Carousel slide: `transition-transform duration-400 ease-in-out`
   - Heart toggle: `transition-all duration-200 ease-out` (scale + color)
   - Button hover: `transition-colors duration-150 ease-in-out`
   - Section fade-in: Intersection Observer + `opacity` + `translateY`
   - Filter dropdown: `transition-all duration-200 ease-out` (opacity + max-height)
   - Toast: `transition-all duration-200 ease-out` (opacity + translateY)
6. **Performance**:
   - Lazy load images below the fold with Next.js Image `loading="lazy"`
   - Priority load hero keyvisual image
   - Infinite scroll: fetch 10 posts per page
   - Debounce search and heart toggle
   - Cache hashtags/departments (5 min)

**Deliverables**: Feature is production-ready, accessible, responsive, performant.

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Spotlight Board performance with 500+ names | Medium | High | Custom SVG layout with collision detection; compute once on mount and cache; for >300 names, only render top 300 by kudos count and show "and N more" text; debounce interactions; profile with Chrome DevTools |
| ~~d3-cloud Cloudflare Workers compatibility~~ | **RESOLVED** | **RESOLVED** | **d3-cloud has been rejected** -- it depends on `canvas` (Node.js native module) for text measurement, which is incompatible with both Cloudflare Workers and Next.js SSR. Custom SVG layout algorithm adopted instead (see Phase 5). |
| Custom word-cloud layout accuracy | Medium | Medium | Without `canvas`-based text measurement, bounding box estimates from hidden `<span>` + `getBoundingClientRect()` may be slightly imprecise. Mitigate by adding 10% padding to each bounding box. Acceptable visual trade-off vs. runtime incompatibility. |
| SVN-Gotham font loading/availability | **High** | Medium | **SVN-Gotham font file is NOT currently in `public/fonts/`** (only `DigitalNumbers-Regular.woff` exists). Must be obtained and bundled. Provide fallback: `font-family: 'SVN-Gotham', 'Montserrat', sans-serif`. Only used for KUDOS logo text. **Blocker**: obtain the font file before Phase 2. |
| Race conditions on heart toggle | Low | Medium | Use Supabase RPC function (atomic operation). Debounce client clicks (200ms). Unique constraint prevents duplicates |
| Image upload size/format issues | Medium | Medium | Validate on client (max 5MB, JPEG/PNG/WebP) before upload. Server-side validation as backup. Supabase Storage handles serving. **Requires Storage bucket creation in Phase 0.** |
| Large feed causing slow initial page load | Medium | High | Server-side render only first 10 posts. Infinite scroll for rest. Use `loading.tsx` for streaming. Target < 3s initial load |
| Carousel library React 19 compatibility | Low | High | `embla-carousel-react` v8.6+ has peer dep `react >=16` and has been tested with React 19. Pin to v8.6+ in package.json. If issues arise at runtime, fallback to CSS scroll-snap + minimal JS (accessibility trade-off). |
| Database schema changes after initial deployment | Low | High | Design schema carefully upfront. Use migrations for all changes. Keep columns nullable where possible for forward compatibility |
| Profile page not yet implemented (click avatar -> 404) | High | Medium | Link to profile page route regardless. Show 404 or coming-soon page. Profile is a separate feature |
| Secret Box dialog/frame not yet implemented | High | Medium | "Mo Secret Box" button navigates to placeholder or shows "Coming soon" toast until Secret Box feature is ready |
| Concurrent kudos creation affecting highlight order | Low | Low | Highlight carousel refreshes periodically (30s cache). New kudos won't immediately appear in highlights (requires hearts first) |
| `profiles` table may not exist or may lack required columns | Medium | **Critical** | **Verify before any implementation begins.** The entire feature depends on profile data (names, avatars, badges). If the table is missing, Phase 0 must create it. If columns are missing, an ALTER TABLE migration is needed. |
| `icons.tsx` file size limit | **RESOLVED** | **RESOLVED** | Kudos-specific icons will be placed in a new `src/components/ui/kudos-icons.tsx` file to stay under the 300-line constitution limit. |

### Estimated Complexity

- **Frontend**: High (5 major sections, interactive carousel, word-cloud, infinite scroll, dialogs, optimistic updates)
- **Backend**: Medium (CRUD operations, RPC functions, RLS policies, image upload)
- **Testing**: High (many interactive components, API routes, edge cases, accessibility)

---

## Integration Testing Strategy

### Test Scope

- [x] **Component/Module interactions**: Carousel + filter state, feed + heart toggle + stats update, send dialog + feed refresh
- [x] **External dependencies**: Supabase Auth, Supabase Database, Supabase Storage (for image upload)
- [x] **Data layer**: CRUD operations on kudos, hearts, secret_boxes; RLS policy enforcement
- [x] **User workflows**: Send kudos -> appears in feed -> heart it -> stats update -> copy link -> toast

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI <-> Logic | Yes | Filter changes update carousel + feed; heart toggle updates count; send kudos updates feed + stats |
| Service <-> Service | Yes | Auth middleware protects kudos routes; RLS enforces data access |
| App <-> External API | No | No third-party APIs (Supabase is internal) |
| App <-> Data Layer | Yes | CRUD on kudos table; RPC function execution; image upload to Storage |
| Cross-platform | Yes | Responsive behavior across mobile/tablet/desktop breakpoints |

### Test Environment

- **Environment type**: Local (Vitest + jsdom for unit/component), Local Supabase for integration
- **Test data strategy**: Factories for kudos/user/heart test data; mock Supabase client for unit tests
- **Isolation approach**: Mock Supabase responses for component tests; fresh state per test

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Supabase Auth | Mock | Unit tests should not depend on auth service; mock `createClient` to return test user |
| Supabase Database | Mock for unit, Real for integration | Unit tests mock query responses; integration tests use local Supabase |
| Supabase Storage | Mock | Image upload tests mock Storage API; verify correct calls |
| Next.js Router | Mock | Use `next/navigation` mocks for testing navigation triggers |
| Clipboard API | Mock | `navigator.clipboard.writeText` is not available in jsdom; mock and verify calls |
| IntersectionObserver | Mock | Not available in jsdom; mock for infinite scroll tests |

### Test Scenarios Outline

1. **Happy Path**
   - [x] Page loads with initial kudos feed, highlight carousel, sidebar stats
   - [x] User sends a kudos: form validates, submits, appears in feed, stats update
   - [x] User hearts a kudos: count increments, icon turns red, server confirms
   - [x] User unhearts a kudos: count decrements, icon turns gray
   - [x] Carousel navigates forward/backward, pagination updates
   - [x] Filter by hashtag updates both carousel and feed
   - [x] Filter by department updates carousel and feed
   - [x] Copy link copies URL and shows toast
   - [x] Infinite scroll loads next page when bottom reached
   - [x] "Xem chi tiet" opens detail modal with full content

2. **Error Handling**
   - [x] API returns 500: error boundary renders with retry
   - [x] Heart toggle fails: optimistic update reverts, error toast shown
   - [x] Send kudos fails: validation errors displayed in form
   - [x] Network offline: cached content visible, actions show error
   - [x] Image upload fails: error message in dialog, does not block submit

3. **Edge Cases**
   - [x] Zero kudos in database: empty state renders
   - [x] Self-kudos attempt: validation error prevents submission
   - [x] Message too short (< 10 chars) or too long (> 1000 chars): validation error
   - [x] No hashtag selected: validation error
   - [x] User tries to heart own kudos: button disabled
   - [x] Rapid double-click on heart: debounced, single request
   - [x] Fewer than 5 highlight kudos: carousel shows available count, pagination adjusts
   - [x] Avatar image fails to load: initials fallback renders
   - [x] Very long message truncated correctly (3 lines highlight, 5 lines feed)
   - [x] Fewer than 10 Sunners in gift list: shows available without placeholders

### Tooling & Framework

- **Test framework**: Vitest (unit/component), Playwright (e2e)
- **Supporting tools**: @testing-library/react for component tests, msw (Mock Service Worker) for API mocking if needed
- **CI integration**: `vitest run` in GitHub Actions on PR; Playwright e2e in staging

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| API Route Handlers | 90%+ | High |
| Core user flows (send, heart, filter) | 85%+ | High |
| Component rendering | 80%+ | High |
| Edge cases / error handling | 75%+ | Medium |
| Spotlight Board visualization | 60%+ | Low (complex canvas/SVG logic) |
| Accessibility attributes | 90%+ | High |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved by stakeholders
- [ ] `research.md` completed (codebase research done inline in this plan)
- [ ] Database migrations reviewed and approved
- [ ] Supabase project has Storage bucket for kudos images
- [ ] SVN-Gotham font file available in `public/fonts/`
- [ ] Keyvisual background image for kudos page available

### External Dependencies

- Supabase project with auth configured (already in place)
- Supabase Storage bucket for kudos image uploads (needs creation)
- Profile page route (for avatar/name click navigation) -- can be a placeholder initially
- Secret Box dialog implementation (separate feature) -- button can show "Coming soon" until ready
- `embla-carousel-react` v8.6+ package (verified React 19 compatible, ~4KB gzipped, no Node.js dependencies)
- ~~`d3-cloud` package~~ **REJECTED** -- incompatible with Cloudflare Workers (depends on `canvas` native module). Using custom SVG layout instead.

---

## Component Dependency Graph

```
page.tsx (Server)
├── KudosPageClient (Client) -- locale state, header
│   ├── AuthenticatedHeader (existing, Client)
│   ├── KvHero (Server-compatible)
│   │   ├── KudosInput (Client) -- opens SendKudosDialog
│   │   └── SearchInput (Client) -- search profiles
│   ├── HighlightSection
│   │   ├── SectionTitle
│   │   ├── FilterButton x2 (Client) -- hashtag, department
│   │   │   └── FilterDropdown (Client)
│   │   ├── HighlightCarousel (Client)
│   │   │   ├── HighlightKudoCard
│   │   │   │   ├── KudoUserInfo x2 (sender, receiver)
│   │   │   │   │   └── Avatar
│   │   │   │   ├── HeartButton (Client)
│   │   │   │   ├── CopyLinkButton (Client)
│   │   │   │   └── "Xem chi tiet" button -> KudosDetailModal
│   │   │   └── CarouselPagination (Client)
│   │   └── CarouselPagination (Client)
│   ├── SpotlightSection
│   │   ├── SectionTitle
│   │   ├── SpotlightBoard (Client) -- canvas/SVG word-cloud
│   │   └── SpotlightActivityFeed (Client)
│   ├── AllKudosSection
│   │   ├── SectionTitle
│   │   ├── KudosFeed (Client) -- infinite scroll
│   │   │   ├── KudoPostCard
│   │   │   │   ├── KudoUserInfo x2
│   │   │   │   │   └── Avatar
│   │   │   │   ├── KudoImageGallery
│   │   │   │   ├── KudoHashtags
│   │   │   │   ├── HeartButton (Client)
│   │   │   │   └── CopyLinkButton (Client)
│   │   │   └── EmptyState (if no kudos)
│   │   └── KudosSidebar
│   │       ├── StatsBox
│   │       │   ├── StatRow x5
│   │       │   └── SecretBoxButton (Client)
│   │       └── SunnerList
│   │           └── SunnerListItem
│   └── HomepageFooter (existing)
├── SendKudosDialog (Client) -- modal overlay
├── KudosDetailModal (Client) -- modal overlay
└── Toast (Client) -- fixed position
```

---

## State Flow Architecture

### Filter State (URL Search Params)

Filters are stored in URL search params for shareability and SSR compatibility:
- `?hashtag=Dedicated` -- active hashtag filter
- `?department=Engineering` -- active department filter
- Changing a filter updates the URL, which triggers a re-fetch in both HighlightCarousel and KudosFeed

### Heart State (Optimistic + Server Reconciliation)

```
User clicks heart
  -> Immediately update local state (hearted: true, count: +1)
  -> POST /api/kudos/[id]/heart
  -> On success: confirm local state (server count may differ)
  -> On error: revert local state, show error toast
```

### Feed Pagination State (Client Component)

```
KudosFeed state:
  - posts: KudosWithDetails[] (accumulated from all pages)
  - page: number (current page)
  - hasMore: boolean
  - isLoading: boolean

IntersectionObserver triggers at bottom:
  -> Set isLoading = true
  -> GET /api/kudos?page=N&limit=10&hashtag=X&department=Y
  -> Append results to posts
  -> Set hasMore = results.length === 10
  -> Set isLoading = false
```

### Carousel State (Local)

```
HighlightCarousel state:
  - currentSlide: number (0 to N-1)
  - slides: KudosWithDetails[]

Navigation:
  - Left arrow: currentSlide = max(0, currentSlide - 1)
  - Right arrow: currentSlide = min(slides.length - 1, currentSlide + 1)
  - Disable left at 0, disable right at N-1
```

---

## Responsive Breakpoint Strategy

Following the constitution's mobile-first approach with Tailwind responsive utilities:

```
Base (mobile, < 768px):
  px-4, gap-16, text-[36px] titles, single-column, stacked inputs

md: (tablet, >= 768px):
  px-12, gap-20, text-[48px] titles, 2-column where possible

lg: (desktop, >= 1025px):
  px-[144px], gap-[120px], text-[57px] titles, full layout as designed
```

**Key responsive changes**:

| Component | Mobile | Tablet | Desktop |
|-----------|--------|--------|---------|
| Page padding | 16px | 48px | 144px |
| Section gap | 64px | 80px | 120px |
| Section title | 36px | 48px | 57px |
| Action inputs | Stacked, full width | Side by side | 738px + 381px |
| Carousel | 1 card, full width | 2 cards, 400px | 528px cards |
| All Kudos layout | Single column | Single column | Feed (680px) + Sidebar (422px) |
| Post card | Full width, p-4 | Full width, p-8 | 680px, p-10 |
| Sidebar | Below feed, full width | Below feed | Right column, sticky |
| Spotlight Board | 100%, 300px height | 100%, 400px | 1157x548px |

---

## Performance Budget

| Metric | Target | Strategy |
|--------|--------|----------|
| Initial page load (LCP) | < 3s | Server-render above-fold content; lazy load below-fold |
| Heart toggle response | < 200ms | Optimistic UI; debounce |
| Carousel transition | < 16ms per frame | CSS transform only; no layout thrashing |
| Feed pagination | < 1s per page | 10 items per page; simple query with indexes |
| Spotlight Board render | < 500ms for 500 names | SVG with efficient layout; limit re-renders |
| Bundle size (kudos feature) | < 50KB gzipped | Tree-shake; minimal dependencies |
| Lighthouse Accessibility | >= 90 | Follow all ARIA patterns from spec |

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities (API routes can be built in parallel with components)
3. **Begin** implementation following phase order (Phase 0 -> Phase 1 -> ...)

---

## Notes

- The existing `HomepageClient` pattern (wrapping children with `AuthenticatedHeader`) should be reused for the kudos page. The `KudosPageClient` follows the same approach.
- The `AuthenticatedHeader` already includes a `/sun-kudos` nav link that will be active on this page.
- The homepage `KudosSection` component links to `/sun-kudos`, which is the route this feature implements.
- The existing `src/app/api/auth/callback/route.ts` pattern demonstrates Route Handler structure to follow.
- The existing awards page (`src/app/(protected)/awards-information/`) demonstrates the `page.tsx` + `loading.tsx` + `error.tsx` pattern with `export const dynamic = "force-dynamic"`.
- All Supabase client usage follows established patterns: `createClient` from `@/libs/supabase/server` for Server Components and Route Handlers, `createClient` from `@/libs/supabase/client` for Client Components.
- Icons MUST be implemented as React components in `src/components/ui/icons.tsx` per the design-style.md requirement -- no SVG files or img tags.
- Vietnamese number formatting uses periods as thousands separator (1.000 instead of 1,000). Use `Intl.NumberFormat('vi-VN')` for heart counts.
- Timestamp display format is "HH:mm - MM/DD/YYYY" in user's local timezone. Store as UTC in database.
- The `profiles` table is assumed to exist (referenced by auth system). **CRITICAL: Verify this in Phase 0 before any other work.** If missing, it needs to be created as part of Phase 0 with columns: id, full_name, avatar_url, badge, title, department, star_count. If it exists but lacks columns, add an ALTER TABLE migration.
- The Secret Box feature (frame 1466:7676) is a separate implementation. The button should navigate/trigger it but the dialog itself is out of scope for this plan.
- Consider implementing the Spotlight Board as a Phase 5 item since it is P3 priority and the most technically complex component. If timeline is tight, it can be deferred to a follow-up iteration.
- `d3-cloud` has been **rejected** due to Cloudflare Workers incompatibility (depends on `canvas` native module). A custom SVG spiral layout algorithm replaces it.
- The existing `icons.tsx` file is ~257 lines. New kudos icons go in a separate `kudos-icons.tsx` file to respect the 300-line limit.
- SVN-Gotham font is **not yet available** in `public/fonts/`. This is a blocker for Phase 2 (KV Hero section). Obtain the font file or prepare a degraded fallback using Montserrat for the KUDOS logo.

---

## Staff Engineer Review Log (2026-03-18)

### Spec Coverage Audit

| User Story | Covered In | Status |
|------------|-----------|--------|
| US1 - Send a Kudos | Phase 4 (send-kudos-dialog) | PASS |
| US2 - Browse All Kudos Feed | Phase 3 (kudos-feed, kudo-post-card) | PASS |
| US3 - Heart a Kudos | Phase 3 (heart-button) | PASS |
| US4 - View Highlight Carousel | Phase 2 (highlight-carousel) | PASS |
| US5 - Copy Kudos Link | Phase 3 (copy-link-button) | PASS |
| US6 - Search for a Sunner | Phase 4 (search-input wired up) | PASS |
| US7 - View Personal Stats | Phase 3 (stats-box, sidebar) | PASS |
| US8 - Open Secret Box | Phase 4 (secret-box-button) | PASS |
| US9 - Explore Spotlight Board | Phase 5 (spotlight-board) | PASS |
| US10 - View Kudos Detail | Phase 4 (kudos-detail-modal) | PASS |
| US11 - Filter by Hashtag | Phase 2 (filter-button, filter-dropdown) | PASS |

### API Endpoint Audit (13 endpoints from spec)

| Endpoint | Covered | Status |
|----------|---------|--------|
| GET /api/kudos | Phase 1 | PASS |
| POST /api/kudos | Phase 1 | PASS |
| GET /api/kudos/highlights | Phase 1 | PASS |
| POST /api/kudos/:id/heart | Phase 1 | PASS |
| GET /api/kudos/:id | Phase 1 | PASS |
| GET /api/kudos/stats | Phase 1 | PASS |
| GET /api/kudos/spotlight | Phase 1 | PASS |
| GET /api/kudos/recent-gifts | Phase 1 | PASS |
| GET /api/hashtags | Phase 1 | PASS |
| GET /api/departments | Phase 1 | PASS |
| POST /api/secret-box/open | Phase 1 | PASS |
| GET /api/profiles/search | Phase 1 | PASS |
| GET /api/profiles/:id | Phase 1 (added in review) | PASS -- was missing from Phase 1 task list, now added |

### Edge Cases Audit (16 from spec, 15 originally listed -- review corrected to 16)

| Edge Case | Implementation Strategy | Status |
|-----------|------------------------|--------|
| 1. Self-kudos | RLS INSERT policy + client validation | PASS |
| 2. Zero kudos (empty state) | empty-state.tsx component | PASS |
| 3. Few names in Spotlight | Min size constraints in layout algorithm | PASS |
| 4. Concurrent hearts (race condition) | RPC atomic function + UNIQUE constraint + debounce | PASS |
| 5. Avatar image fail | Avatar component with initials fallback | PASS |
| 6. Very long messages | CSS line-clamp-3 / line-clamp-5 | PASS |
| 7. Hashtags exceed 5 | Max 5 visible + "..." overflow | PASS |
| 8. Image load failure | Placeholder/broken-image fallback | PASS |
| 9. Timezone differences | Store UTC, display with Intl.DateTimeFormat | PASS |
| 10. Fewer than 10 gift recipients | Show available without placeholders | PASS |
| 11. Network connection lost | Cached content visible, actions queue/retry | PASS (Phase 6) |
| 12. Kudos deleted while viewing | Graceful removal on next fetch | PASS |
| 13. Extremely long message submit | Client + server validation (max 1000 chars) | PASS |
| 14. Double-click heart | Debounce 200ms, single request | PASS |
| 15. Fewer than 5 highlight kudos | Carousel shows available, pagination adjusts | PASS |
| 16. What if Highlight has no kudos at all? | Not explicitly listed but covered by empty state pattern | PASS (implicit) |

### Constitution Compliance Audit

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Clean Code (< 300 lines, < 50 functions) | PASS | icons.tsx split resolved the file size issue |
| II. Organized Source Structure | PASS | All files fit under src/app, src/components, src/types, src/app/api |
| III. Test-First (TDD) | PASS | Each phase specifies test-first; test files now cover all endpoints |
| IV. Responsive Design (mobile-first) | PASS | Breakpoint strategy section covers all three tiers |
| V. Security (OWASP) | PASS | RLS on all tables, Zod validation, auth middleware |
| VI. Best Practices (Next.js + CF + Supabase) | PASS | error.tsx + loading.tsx per route, Server Components default, createServerClient pattern |
| VII. Simplicity (YAGNI) | PASS | d3-cloud rejection follows this -- custom solution is simpler for the specific need |

### Issues Found and Fixed

1. **CRITICAL**: `d3-cloud` rejected -- depends on `canvas` native module, incompatible with Cloudflare Workers. Replaced with custom SVG spiral layout.
2. **HIGH**: `kudos_with_counts` view SQL was invalid -- `ARRAY_AGG(DISTINCT ... ORDER BY ...) FILTER(...)` is not valid PostgreSQL. Rewritten with correlated subqueries.
3. **HIGH**: `icons.tsx` is ~257 lines; adding 8 icons would exceed 300-line limit. Split into `kudos-icons.tsx`.
4. **HIGH**: SVN-Gotham font file is missing from `public/fonts/`. Flagged as blocker for Phase 2.
5. **MEDIUM**: `departments` table missing from schema -- required for department filter (FR-007). Added.
6. **MEDIUM**: `profiles` table assumed but not verified. Added verification step as first task in Phase 0.
7. **MEDIUM**: `GET /api/profiles/[id]` endpoint was in spec (FR-014) but missing from Phase 1 task list. Added.
8. **MEDIUM**: Storage bucket creation for `kudos-images` was not in any phase. Added to Phase 0.
9. **MEDIUM**: Migration files had no ordering and were missing departments/profiles/storage. Fixed with numbered ordering.
10. **LOW**: Test file list was incomplete -- missing tests for recent-gifts, profiles, hashtags, departments, secret-box endpoints. Added.
11. **LOW**: `kudos_hearts` indexes were redundant -- the UNIQUE constraint on `(kudos_id, user_id)` already provides the composite index. Clarified.
12. **LOW**: `embla-carousel-react` React 19 compatibility note added (v8.6+ required).

### Open Questions (Cannot be resolved in this review)

1. **Does the `profiles` table exist in the current Supabase schema?** If not, what is the canonical source for user profile data (names, avatars, departments)? This is a **blocker** for Phase 0.
2. **Where is the SVN-Gotham font file?** Who has the license and file? Is it a .woff, .woff2, or .ttf? This is a **blocker** for Phase 2.
3. **What is the predefined list of categories** (e.g., "IDOL GIOI TRE")? The spec mentions categories but does not list them. Should this be a database table or a hardcoded constant?
4. **What is the predefined list of hashtags** to seed? The spec shows examples (#Dedicated, #Inspiring) but not the complete list.
5. **What is the predefined list of departments** to seed? Should this come from an HR system or be manually maintained?
6. **Is there a keyvisual background image asset** for the Kudos page hero section? The awards page uses `/images/bg-keyvisual.webp` -- is there a separate one for Kudos?
7. **Secret Box reward determination logic**: When `POST /api/secret-box/open` is called, how is the reward determined? Random from a pool? Pre-assigned? This affects the RPC function design.
8. **Real-time activity feed in Spotlight**: The spec says the activity feed shows "real-time notifications" but Out of Scope says "no WebSocket." The plan uses 30s polling -- is this acceptable for "real-time" expectations?
9. **Profile hover preview (FR-014)**: What data should the hover preview show? The spec says "profile preview tooltip" but does not specify fields. Suggest: avatar, name, department, badge, kudos received count.

### Final Checklist

- [x] Every user story (US1-US11) has a corresponding implementation phase
- [x] All 13 API endpoints from spec are addressed in the plan
- [x] All components from design-style.md are accounted for in project structure
- [x] All 16 edge cases from spec have implementation strategies
- [x] No spec requirement is silently dropped
- [x] Architecture decisions are compatible with existing codebase patterns
- [x] State management handles loading, error, empty, success states
- [x] New dependencies are compatible with Cloudflare Workers edge runtime (d3-cloud rejected, embla-carousel verified)
- [x] File structure follows project conventions (constitution rules)
- [x] Database schema covers all data requirements from spec (departments and profiles gaps fixed)
- [x] RLS policies cover all access patterns
- [x] Each phase has clear deliverables
- [x] New files table is complete (missing files added)
- [x] Testing strategy covers concrete scenarios (missing test files added)
- [x] Risk mitigations are realistic (d3-cloud risk resolved, font risk escalated)
- [x] All 7 constitution principles are addressed
- [x] TDD approach is feasible for each phase
- [x] Server Components by default, Client Components justified
- [x] No Node.js-only APIs used (d3-cloud eliminated)
- [x] File size limits respected (icons split into new file)
