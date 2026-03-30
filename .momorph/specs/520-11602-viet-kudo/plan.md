# Implementation Plan: Viết Kudo (Write Kudos)

**Frame**: `520:11602-viet-kudo`
**Date**: 2026-03-19
**Spec**: `specs/520-11602-viet-kudo/spec.md`

---

## Summary

Rework the existing `ComposeKudosDialog` to match the Figma design — switching from dark theme to cream (#FFF8E1), adding new fields (Danh hiệu, Image upload, Anonymous checkbox), integrating a rich text editor with @ mention support, and connecting to real Supabase APIs. The existing `RecipientSearch` component, types, and mock data patterns will be reused and extended.

---

## Technical Context

**Language/Framework**: TypeScript 5.x (strict) / Next.js 15.x (App Router)
**Primary Dependencies**: React 19.x, Tailwind CSS 4.x, Zod 4.x, @supabase/ssr
**Database**: Supabase (PostgreSQL + Storage)
**Testing**: Vitest + @testing-library/react
**State Management**: useState/useRef (local component state)
**API Style**: REST (Route Handlers)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] **I. Clean Code**: < 300 lines/file (extract sub-components), < 50 lines/function, self-documenting names
- [x] **II. Source Structure**: `src/components/kudos/`, `src/app/api/`, `src/types/` — no new top-level dirs
- [x] **III. TDD**: Tests written before implementation in each phase; Red-Green-Refactor cycle
- [x] **IV. Responsive**: Mobile-first with `md:` and `lg:` breakpoints; touch targets ≥ 44x44px
- [x] **V. Security**: XSS sanitization on rich text, input validation on client+server, Supabase Auth, RLS on tables, CSRF origin validation on POST routes, `yarn audit` before merge
- [x] **VI. Best Practices**: "use client" for modal, Route Handlers for data ops, `createServerClient` in routes, `createBrowserClient` in client, caching for GET /api/hashtags, dynamic import for Tiptap (Cloudflare Workers compat)
- [x] **VII. YAGNI**: Only build what spec requires; Tiptap justified by FR-004/FR-005 (no simpler alternative)

**Violations (justified):**

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| New dependency: **Tiptap** (rich text editor) | Spec requires bold, italic, strikethrough, ordered list, link, quote, and @ mention — impossible with native textarea | Plain textarea (doesn't meet FR-004/FR-005); ContentEditable (fragile, no mention support); Lexical (heavier bundle, steeper learning curve); Slate (less maintained) |

**Why Tiptap:**
- Headless (works with Tailwind, no imposed styles)
- Built-in extensions for all required formats + @mention
- ProseMirror-based (stores content as JSON — solves Q8)
- Tree-shakeable (only import needed extensions)
- Active maintenance, React 19 compatible
- Packages: `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/extension-link`, `@tiptap/extension-mention`, `@tiptap/extension-placeholder`

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based under `src/components/kudos/`
  - Rework existing `compose-kudos-dialog.tsx` (not create new — avoid duplication)
  - Extract sub-components to stay under 300-line limit per constitution I
  - Reuse existing `RecipientSearch`, `Avatar`, `Toast` components
- **Styling Strategy**: Tailwind utility classes with design tokens from `design-style.md`
  - Cream modal theme (#FFF8E1) per Figma — distinct from current dark theme
  - Montserrat font via existing `--font-montserrat` CSS variable
- **Data Fetching**: Client-side fetch to API Route Handlers (matching existing pattern in heart-button.tsx)
- **Dialog Pattern**: Native `<dialog>` element with `showModal()` (matching existing pattern)
- **Rich Text**: Tiptap editor with custom toolbar component
- **File Upload**: Upload via `POST /api/upload` Route Handler (server validates type + size per constitution V, then uploads to Supabase Storage using server client, returns public URL)

### Backend Approach

- **API Design**: RESTful Route Handlers in `src/app/api/`
  - `POST /api/kudos` — Create kudos (with Zod validation)
  - `GET /api/users/search?q=` — Search users (for recipient + @ mention)
  - `GET /api/hashtags` — List available hashtags
  - `POST /api/upload` — Upload images to Supabase Storage
- **Data Access**: Direct Supabase client queries (matching existing pattern — no repository abstraction per constitution VII)
- **Validation**: Zod schemas (extend existing `createKudosSchema`)

### Integration Points

- **Existing Components**: `RecipientSearch`, `Avatar`, `Toast`, icon components
- **Existing Types**: `KudosUserProfile`, `CreateKudosRequest`, `createKudosSchema` (need extension)
- **Existing Infrastructure**: Supabase server/browser clients, middleware auth, i18n translations
- **Shared Styling**: `--font-montserrat`, `#FFEA9E`, `#998C5F`, `#00101A` from globals.css

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/520-11602-viet-kudo/
├── spec.md              # Feature specification
├── design-style.md      # Visual specifications
├── plan.md              # This file
└── tasks.md             # Task breakdown (next step)
```

### Source Code (affected areas)

```text
# Modified files
src/types/kudos.ts                               # Add title, is_anonymous; rename message→content (jsonb); update Zod schema
src/components/kudos/compose-kudos-dialog.tsx     # Major rework: cream theme (#FFF8E1), new fields, Tiptap integration, responsive layout
src/components/kudos/recipient-search.tsx         # Restyle for cream theme (dark text on light bg), connect to GET /api/users/search, add dropdown icon
src/components/kudos/mock-data.ts                 # Add title, is_anonymous, content (Tiptap JSON) to mock factories; update MOCK_FEED/HIGHLIGHT
src/i18n/translations.ts                          # Add keys: kudosPage.titleLabel, titlePlaceholder, anonymousLabel, communityStandards, etc.
src/app/globals.css                               # (if needed) Add cream modal theme tokens as CSS variables

# New files
src/components/kudos/kudos-editor.tsx             # Rich text editor wrapper (Tiptap + toolbar)
src/components/kudos/kudos-editor-toolbar.tsx      # Toolbar buttons (B, I, S, List, Link, Quote)
src/components/kudos/hashtag-input.tsx             # Hashtag chip input with dropdown
src/components/kudos/image-upload.tsx              # Image upload with thumbnails + delete
src/app/api/kudos/route.ts                        # POST — Create kudos
src/app/api/users/search/route.ts                 # GET — Search users
src/app/api/hashtags/route.ts                     # GET — List hashtags
src/app/api/upload/route.ts                       # POST — Upload images

# Test files
src/components/kudos/__tests__/compose-kudos-dialog.test.tsx  # Updated tests
src/components/kudos/__tests__/kudos-editor.test.tsx           # Rich text editor tests
src/components/kudos/__tests__/hashtag-input.test.tsx          # Hashtag input tests
src/components/kudos/__tests__/image-upload.test.tsx           # Image upload tests
src/app/api/kudos/__tests__/route.test.ts                     # Create kudos API tests
src/app/api/users/search/__tests__/route.test.ts              # User search API tests
src/app/api/hashtags/__tests__/route.test.ts                  # Hashtags list API tests
src/app/api/upload/__tests__/route.test.ts                    # Image upload API tests
```

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| @tiptap/react | ^2.x | React bindings for Tiptap editor |
| @tiptap/pm | ^2.x | ProseMirror peer dependency (required by Tiptap) |
| @tiptap/starter-kit | ^2.x | Bold, italic, strike, list, blockquote, etc. |
| @tiptap/extension-link | ^2.x | Link support in editor |
| @tiptap/extension-mention | ^2.x | @ mention support |
| @tiptap/extension-placeholder | ^2.x | Placeholder text |

---

## Implementation Strategy

### Phase 0: Asset Preparation & Dependencies

1. Install Tiptap packages: `yarn add @tiptap/react @tiptap/pm @tiptap/starter-kit @tiptap/extension-link @tiptap/extension-mention @tiptap/extension-placeholder`
2. Run `yarn audit` to verify no new vulnerabilities introduced (per constitution V)
3. Run `yarn build` to verify Tiptap + React 19 + Cloudflare Workers compatibility
4. Download required media assets from Figma (toolbar icons, send icon, close icon) using `get_media_files` to `public/icons/`
5. Verify Montserrat font already loaded in project (confirmed: exists in globals.css)

### Phase 1: Foundation — Types & API Layer

**Goal**: Backend infrastructure ready for all form operations.

1. **Extend types** (`src/types/kudos.ts`):
   - Add `title: string` and `is_anonymous: boolean` to `Kudos`, `CreateKudosRequest`, `KudosWithDetails`
   - **MIGRATION**: Change `message: string` to `content: object` (Tiptap JSON) in `Kudos`, `CreateKudosRequest`, `KudosWithDetails`. The existing `message` field becomes `content` stored as `jsonb` in Supabase. This requires:
     - DB migration: `ALTER TABLE kudos ADD COLUMN title TEXT NOT NULL DEFAULT ''; ALTER TABLE kudos ADD COLUMN is_anonymous BOOLEAN NOT NULL DEFAULT false; ALTER TABLE kudos ALTER COLUMN message TYPE JSONB USING message::jsonb; ALTER TABLE kudos RENAME COLUMN message TO content;`
     - Update all references from `message` to `content` across codebase (compose dialog, feed display, mock data, etc.)
   - Update `createKudosSchema`: replace `message` string validator with `content` object validator (Tiptap JSON), add `title` (min 1, max 100 chars), add `is_anonymous` boolean
   - Add `UserSearchResult` type for search API response

2. **Create API routes** (all require Supabase Auth — return 401 if unauthenticated):
   - `GET /api/users/search?q=` — Query Supabase `profiles` table, return `KudosUserProfile[]`. Filter out current user (Q4 default: no self-send). Limit results to 10.
   - `GET /api/hashtags` — Return predefined hashtags from Supabase or config. Add `Cache-Control: public, max-age=3600` header (per constitution VI — caching).
   - `POST /api/upload` — Accept multipart file, server-side validate type (JPEG/PNG/GIF/WebP) + size (max 5MB), upload to Supabase Storage `kudos-images` bucket using server client, return public URL. Validate `Origin` header for CSRF protection (per constitution V).
   - `POST /api/kudos` — Validate with Zod, verify auth, insert into Supabase tables (kudos, kudos_hashtags, kudos_images) in a transaction, return `KudosWithDetails`. Validate `Origin` header for CSRF protection (per constitution V).

3. **Write API tests first** (TDD per constitution III):
   - Test validation (missing fields, invalid data)
   - Test auth (unauthenticated → 401)
   - Test happy path (valid data → 201)

### Phase 2: Core UI — Rework ComposeKudosDialog (US1 + US6)

**Goal**: Working form with recipient search, danh hiệu input, hashtag selection, and submit.

1. **Rework `compose-kudos-dialog.tsx`**:
   - Switch from dark to cream theme (#FFF8E1 background, #00101A text)
   - Update layout to match Figma: centered title, horizontal field rows (label | input)
   - Add modal dimensions: 752px width, 24px radius, 40px padding, 32px gap
   - Add Danh hiệu input field with helper text
   - Wire "Gửi" button (yellow #FFEA9E) and "Hủy" button (outlined)
   - Add disabled state for submit when required fields empty
   - Connect to `POST /api/kudos`

2. **Adapt `RecipientSearch`**:
   - Restyle for cream theme (dark text on light bg)
   - Connect to `GET /api/users/search` (replace mock data)
   - Add dropdown icon (chevron down) per Figma

3. **Create `HashtagInput` component**:
   - "+ Hashtag" button that opens dropdown
   - Chip display with remove button
   - Max 5 validation, min 1 required
   - Connect to `GET /api/hashtags`

4. **Add Anonymous checkbox** (US4):
   - Checkbox + label "Gửi lời cám ơn và ghi nhận ẩn danh"
   - Toggle `isAnonymous` state
   - Send `is_anonymous: true` in API request when checked

5. **Implement Cancel flow** (US5):
   - "Hủy" button calls `onClose()` → closes modal, discards all form data
   - Escape key also closes modal (native `<dialog>` behavior)
   - Backdrop click behavior per Q3 default (close without confirm)

6. **Write component tests** (TDD):
   - Test form validation states
   - Test submit disabled/enabled logic
   - Test recipient selection flow
   - Test hashtag add/remove

### Phase 3: Rich Text Editor (US2)

**Goal**: Rich text editing with formatting toolbar and @ mention.

1. **Create `KudosEditor` component** (`src/components/kudos/kudos-editor.tsx`):
   - Tiptap editor instance with extensions: StarterKit, Link, Mention, Placeholder
   - Placeholder: "Hãy gửi gắm lời cám ơn và ghi nhận đến đồng đội tại đây nhé!"
   - Content stored as Tiptap JSON (ProseMirror format)
   - Expose `getContent()` and `isEmpty()` methods

2. **Create `KudosEditorToolbar` component**:
   - 6 format buttons: Bold, Italic, Strikethrough, Ordered List, Link, Quote
   - Toggle active state (highlighted when format applied)
   - "Tiêu chuẩn cộng đồng" link (red, right-aligned on toolbar)
   - Styled per design-style.md: 40px height, border #998C5F, padding 10px 16px

3. **Implement @ Mention**:
   - Tiptap Mention extension with custom suggestion component
   - Triggers on "@" character
   - Calls `GET /api/users/search?q=` for suggestions
   - Renders mention as styled inline element

4. **Add hint text** below editor: `Bạn có thể "@ + tên" để nhắc tới đồng nghiệp khác`

5. **Write editor tests**:
   - Test toolbar button toggle
   - Test content serialization
   - Test placeholder visibility

### Phase 4: Image Upload (US3)

**Goal**: Image attachment with preview thumbnails and delete.

1. **Create `ImageUpload` component** (`src/components/kudos/image-upload.tsx`):
   - "+ Image" button with file picker (accept: image/*)
   - Thumbnail grid: 80x80px images with red delete button overlay
   - Client-side validation: file type (JPEG, PNG, GIF, WebP), max 5 files
   - Upload to `POST /api/upload`, get back URL
   - Loading state on thumbnail while uploading
   - Hide "+ Image" button when 5 images reached

2. **Write upload tests**:
   - Test file picker trigger
   - Test thumbnail display
   - Test delete functionality
   - Test max 5 limit

### Phase 5: Polish & Integration

**Goal**: Complete feature with all states, accessibility, and i18n.

1. **Accessibility**:
   - Focus trap in modal (Tab/Shift+Tab cycle)
   - Escape to close
   - `role="dialog"`, `aria-modal="true"`, `aria-labelledby`
   - `aria-required="true"` on required fields
   - `aria-live="polite"` on error messages

2. **Loading & error states**:
   - Submit loading: disable form, show spinner on "Gửi" button
   - Upload loading: skeleton on thumbnail
   - API error: Toast notification (reuse existing `Toast` component)
   - Validation errors: red border + message below field

3. **Responsive**:
   - Mobile (base): full-screen modal, vertical field layout
   - Tablet (md:): 90vw modal, horizontal field layout
   - Desktop (lg:): 752px modal as designed

4. **i18n**:
   - Add translation keys for all labels, placeholders, error messages, buttons
   - Use `getTranslations(locale)` pattern

5. **XSS Sanitization** (per constitution V):
   - Sanitize Tiptap JSON content on server before database insert
   - Strip disallowed HTML tags/attributes

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Tiptap bundle size increases page load | Medium | Medium | Tree-shake: only import needed extensions; lazy-load editor component with `dynamic(() => import(...), { ssr: false })` |
| Tiptap compatibility with React 19 | Low | High | Tiptap 2.x supports React 19; verify with `yarn build` before proceeding |
| Supabase Storage upload on Cloudflare Workers | Medium | High | Cloudflare Workers have 100MB request limit; validate file size client-side (5MB max); use `@supabase/supabase-js` upload (HTTP, no Node.js APIs) |
| Rich text XSS injection | Medium | High | Server-side sanitization with allowlist of Tiptap node types; never render raw HTML without sanitization |
| Dialog overflow on mobile with many images | Low | Medium | Add `overflow-y-auto` and `max-h-[90vh]` on modal container |
| Existing compose dialog users impacted by rework | Low | Medium | Rework in-place; ensure all existing props/behaviors preserved; add new features incrementally |
| `message` → `content` (jsonb) migration breaks existing feed display | Medium | High | Phase 1 includes updating all references; existing mock data updated; feed components must render Tiptap JSON (add a `RichTextRenderer` utility or render as plain text fallback) |
| Tiptap `@tiptap/pm` peer dependency version mismatch | Low | Medium | Pin to same major version as `@tiptap/react`; verify with `yarn build` in Phase 0 |

### Estimated Complexity

- **Frontend**: **High** — Rich text editor, image upload, complex form with many fields, responsive modal
- **Backend**: **Medium** — 4 CRUD-style endpoints, file upload to Supabase Storage
- **Testing**: **Medium** — Editor testing requires mocking Tiptap; upload testing requires mocking File API

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: Form fields → validation → submit button state → API call → success/error
- [x] **External dependencies**: Supabase Auth, Supabase Storage, Supabase DB
- [x] **Data layer**: Kudos table + kudos_hashtags + kudos_images inserts
- [x] **User workflows**: Full create-kudos flow from open modal to success toast

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Form validation flow, submit disabled/enabled, error display |
| App ↔ External API | Yes | User search autocomplete, hashtag fetch, image upload, kudos create |
| App ↔ Data Layer | Yes | Kudos insert with related hashtags/images, auth verification |

### Test Environment

- **Environment type**: Local (Vitest + jsdom)
- **Test data strategy**: Mock Supabase client responses; mock fetch for API calls
- **Isolation approach**: Fresh state per test (`vi.clearAllMocks()` in `beforeEach`)

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Supabase client | Mock (`vi.mock()`) | No real DB in unit/component tests; mock at module level |
| fetch (API calls) | Mock (`vi.fn()`) | Control API responses; test error scenarios |
| File API / FileReader | Mock | Required for image upload testing in jsdom |
| Tiptap editor | Minimal mock | Test toolbar interactions; mock editor instance |

### Test Scenarios Outline

1. **Happy Path**
   - [x] Fill all required fields → Submit → API called with correct data → Modal closes → Toast shown
   - [x] Search recipient → Select from dropdown → Field populated
   - [x] Add/remove hashtags → Chip display updates
   - [x] Upload image → Thumbnail shown → Delete → Thumbnail removed
   - [x] Toggle anonymous → Checkbox state changes

2. **Error Handling**
   - [x] Submit with empty fields → Button stays disabled
   - [x] API returns 500 → Error toast shown, form data preserved
   - [x] Upload fails → Error message at image position
   - [x] Search returns no results → "Không tìm thấy" message

3. **Edge Cases**
   - [x] Add 5 hashtags → "+ Hashtag" button hidden
   - [x] Add 5 images → "+ Image" button hidden
   - [x] Type in search → Debounce 300ms → API called once
   - [x] Click outside modal → Modal closes (or confirmation if data entered — TBD Q3)

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| Core form flow (submit, validate) | 90%+ | High |
| API route handlers | 85%+ | High |
| Rich text editor integration | 70%+ | Medium |
| Image upload | 75%+ | Medium |
| Responsive/a11y | 60%+ | Low |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved (9 clarification questions pending — can start Phase 0-1 without answers)
- [x] Codebase research completed (existing patterns understood)
- [ ] Supabase DB migration: `kudos` table — add `title` (text), `is_anonymous` (boolean), rename `message` → `content` (jsonb)
- [ ] Supabase tables exist: `kudos_hashtags`, `kudos_images` (with foreign keys to `kudos`)
- [ ] Supabase Storage bucket `kudos-images` created with public read policy
- [ ] RLS policies configured for kudos tables (per constitution V)

### External Dependencies

- Supabase project with Auth, Database, and Storage enabled
- Cloudflare Workers compatible with Tiptap (browser-only editor, SSR disabled via dynamic import)

---

## Open Questions (from spec)

These can be resolved during implementation — Phase 0-1 can start now:

| Question | Blocker For | Default Assumption |
|----------|-------------|-------------------|
| Q1: Max chars for title/content | Phase 2 | Title: 100, Content: 1000 (from existing schema) |
| Q2: Max image file size | Phase 4 | 5MB per file |
| Q3: Click outside behavior | Phase 5 | Close without confirm (matching existing pattern) |
| Q4: Self-send allowed? | Phase 2 | No (filter out current user from search results) |
| Q5: Success feedback | Phase 5 | Toast notification (reuse existing Toast component) |
| Q6: Anonymous alias text field | Phase 2 | No extra field (just hide sender name) |
| Q7: "Tiêu chuẩn cộng đồng" destination | Phase 3 | Opens in new tab (`target="_blank"`) to TBD URL |
| Q8: Rich text format | Phase 3 | Tiptap JSON (ProseMirror) |
| Q9: Hashtags predefined or custom? | Phase 2 | Predefined list from API (matching existing MOCK_HASHTAGS pattern) |

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate detailed task breakdown with dependencies
2. **Resolve** blocking questions (Q1-Q9) with stakeholders in parallel
3. **Create** Supabase tables + Storage bucket (DB prerequisite)
4. **Begin** Phase 0: Install Tiptap, download Figma assets
5. **Begin** Phase 1: Types extension + API routes (TDD)

---

## Notes

- The existing `compose-kudos-dialog.tsx` (217 lines) uses a dark theme with simple textarea. The rework is substantial but builds on the same patterns (native `<dialog>`, useState, RecipientSearch).
- The `createKudosSchema` already validates message (10-1000 chars), hashtags (1-5), and image_urls (max 5). Phase 1 extends this with `title`, `is_anonymous`, and replaces `message` (string) with `content` (Tiptap JSON object).
- Rich text content stored as Tiptap JSON means we can safely render it back without XSS risk (no raw HTML insertion).
- Image upload goes to Supabase Storage first, then URLs are saved with the kudos record — this decouples upload from form submission.
- Tiptap editor MUST be loaded with `dynamic(() => import(...), { ssr: false })` since it requires browser APIs incompatible with Cloudflare Workers SSR.
