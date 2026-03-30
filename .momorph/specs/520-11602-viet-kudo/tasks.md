# Tasks: Viết Kudo (Write Kudos)

**Frame**: `520:11602-viet-kudo`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3, US4, US5, US6)
- **|**: File path affected by this task

---

## Phase 1: Setup (Dependencies & Assets)

**Purpose**: Install Tiptap, download Figma assets, verify compatibility

- [x] T001 Install Tiptap packages: `yarn add @tiptap/react @tiptap/pm @tiptap/starter-kit @tiptap/extension-link @tiptap/extension-mention @tiptap/extension-placeholder`
- [x] T002 Run `yarn audit` to verify no vulnerabilities from new dependencies
- [x] T003 Run `yarn build` to verify Tiptap + React 19 + Cloudflare Workers compatibility
- [x] T004 Icons will be created as SVG components in src/components/ui/kudos-icons.tsx following existing pattern (media API unavailable)

---

## Phase 2: Foundation (Types, API Routes — blocks ALL user stories)

**Purpose**: Backend infrastructure + shared types that every user story depends on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

### Types & Schema

- [x] T005 Extend Kudos types: add `title`, `is_anonymous`; rename `message` → `content` (Tiptap JSON object) in `Kudos`, `CreateKudosRequest`, `KudosWithDetails` | src/types/kudos.ts
- [x] T006 Update `createKudosSchema`: replace `message` string validator with `content` object validator, add `title` (min 1, max 100), add `is_anonymous` boolean | src/types/kudos.ts
- [x] T007 Update mock data: add `title`, `is_anonymous`, `content` (Tiptap JSON) to mock factories and MOCK_FEED/HIGHLIGHT data | src/components/kudos/mock-data.ts
- [x] T008 [P] Add i18n translation keys for Viết Kudo: `titleLabel`, `titlePlaceholder`, `anonymousLabel`, `communityStandards`, error messages, etc. | src/i18n/translations.ts

### API Route: User Search

- [x] T009 [P] Write tests for GET /api/users/search: auth 401, empty query, valid search returns results, filters out current user | src/app/api/users/search/__tests__/route.test.ts
- [x] T010 [P] Implement GET /api/users/search route handler: query `profiles` table, filter out current user, limit 10, require Supabase Auth | src/app/api/users/search/route.ts

### API Route: Hashtags

- [x] T011 [P] Write tests for GET /api/hashtags: auth 401, returns predefined list, Cache-Control header | src/app/api/hashtags/__tests__/route.test.ts
- [x] T012 [P] Implement GET /api/hashtags route handler: return predefined hashtags, add `Cache-Control: public, max-age=3600` | src/app/api/hashtags/route.ts

### API Route: Image Upload

- [x] T013 [P] Write tests for POST /api/upload: auth 401, invalid file type 400, file too large 400, valid upload returns URL, CSRF origin check | src/app/api/upload/__tests__/route.test.ts
- [x] T014 [P] Implement POST /api/upload route handler: accept multipart, validate type (JPEG/PNG/GIF/WebP) + size (max 5MB), upload to Supabase Storage `kudos-images` bucket, return public URL, validate Origin header | src/app/api/upload/route.ts

### API Route: Create Kudos

- [x] T015 Write tests for POST /api/kudos: auth 401, Zod validation (missing fields, invalid content), valid create returns 201 + KudosWithDetails, CSRF origin check | src/app/api/kudos/__tests__/route.test.ts
- [x] T016 Implement POST /api/kudos route handler: validate with Zod, verify auth, insert into kudos + kudos_hashtags + kudos_images tables in transaction, return KudosWithDetails, validate Origin header | src/app/api/kudos/route.ts

**Checkpoint**: Foundation ready — all 4 API routes working with tests. User story implementation can begin.

---

## Phase 3: User Story 1 + 6 — Gửi Kudos + Hashtag (Priority: P1) 🎯 MVP

**Goal**: Working modal form where user can select recipient, enter title, add hashtags, and submit kudos. This is the core form without rich text editor or image upload.

**Independent Test**: Open modal → select recipient → enter title → add hashtag → click "Gửi" → verify kudos created via API

### Tests (US1 + US6)

- [ ] T017 Write compose dialog tests: modal open/close, form validation (disabled submit when empty), successful submit calls POST /api/kudos, error toast on API failure | src/components/kudos/__tests__/compose-kudos-dialog.test.tsx
- [ ] T018 [P] Write hashtag input tests: open dropdown, select hashtag → chip displayed, remove chip, max 5 limit hides button, min 1 required | src/components/kudos/__tests__/hashtag-input.test.tsx

### Frontend (US1 + US6)

- [x] T019 [US1] Rework compose-kudos-dialog.tsx: switch to cream theme (#FFF8E1 bg, #00101A text), centered title "Gửi lời cám ơn và ghi nhận đến đồng đội", modal 752px width/24px radius/40px padding/32px gap, flex column layout with horizontal field rows (label | input). Add Danh hiệu input with placeholder "Dành tặng một danh hiệu cho đồng đội" + helper text. Wire "Gửi" (yellow #FFEA9E, 502px, 60px height, 8px radius) and "Hủy" (outlined, border #998C5F) buttons. Add disabled state for "Gửi" when `!receiver || !title || !content || hashtags.length === 0`. Connect to POST /api/kudos | src/components/kudos/compose-kudos-dialog.tsx
- [x] T020 [US1] Adapt RecipientSearch for cream theme: dark text (#00101A) on light bg, placeholder "Tìm kiếm", border #998C5F, add dropdown chevron icon (24x24px). Connect to GET /api/users/search replacing mock data. Style dropdown per design-style.md (white bg, gold hover) | src/components/kudos/recipient-search.tsx
- [x] T021 [P] [US6] Create HashtagInput component: label "Hashtag" + required asterisk, "+ Hashtag" button (height 48px, padding 4px 8px, border #998C5F, color #999). Dropdown to select from predefined hashtags via GET /api/hashtags. Chip display with close button for removal. Max 5 hashtags (hide button at 5), no duplicates | src/components/kudos/hashtag-input.tsx

**Checkpoint**: US1 + US6 complete — user can submit a basic kudos with recipient, title, plain text content (temporary textarea), and hashtags

---

## Phase 4: User Story 2 — Rich Text Editor (Priority: P1)

**Goal**: Replace temporary textarea with Tiptap rich text editor with formatting toolbar and @ mention support

**Independent Test**: Open modal → type in editor → apply bold/italic/strike/list/link/quote → type "@name" → see mention dropdown → verify content saved as Tiptap JSON

### Tests (US2)

- [ ] T022 Write editor tests: renders with placeholder, toolbar buttons toggle active state, content serialization to JSON, isEmpty() returns correct state | src/components/kudos/__tests__/kudos-editor.test.tsx

### Frontend (US2)

- [ ] T023 [US2] Create KudosEditorToolbar component: 6 format buttons (Bold B, Italic I, Strikethrough S, Ordered List, Link, Quote) each 40px height, padding 10px 16px, border #998C5F. Toggle active/toggled-ON state (bg rgba(0,16,26,0.1)). Add "Tiêu chuẩn cộng đồng" link (color #E46060, font 16px Montserrat 700, right-aligned, target="_blank") | src/components/kudos/kudos-editor-toolbar.tsx
- [ ] T024 [US2] Create KudosEditor component: Tiptap instance with `dynamic(() => import(...), { ssr: false })`. Extensions: StarterKit, Link, Mention, Placeholder("Hãy gửi gắm lời cám ơn và ghi nhận đến đồng đội tại đây nhé!"). Expose `getContent()` (returns Tiptap JSON) and `isEmpty()`. Textarea area: min-height 200px, border #998C5F, border-top none (connected to toolbar). Font: Montserrat 16px 700. Add hint text below: "Bạn có thể '@ + tên' để nhắc tới đồng nghiệp khác" (16px #00101A) | src/components/kudos/kudos-editor.tsx
- [ ] T025 [US2] Implement @ Mention in KudosEditor: configure Tiptap Mention extension with custom suggestion component. Trigger on "@" char, call GET /api/users/search?q= for suggestions with debounce 300ms. Render mention as styled inline element | src/components/kudos/kudos-editor.tsx
- [ ] T026 [US2] Integrate KudosEditor into compose-kudos-dialog: replace temporary textarea with KudosEditor, pass content to form state, include in submit payload as Tiptap JSON | src/components/kudos/compose-kudos-dialog.tsx

**Checkpoint**: US2 complete — rich text editor with toolbar and @ mention fully working within the modal

---

## Phase 5: User Story 4 + 5 — Anonymous & Cancel (Priority: P2/P3)

**Goal**: Add anonymous checkbox toggle and finalize cancel/close behavior

**Independent Test (US4)**: Open modal → tick "Gửi ẩn danh" checkbox → submit → verify `is_anonymous: true` in API request
**Independent Test (US5)**: Open modal → enter data → click "Hủy" → verify modal closed, no API call made

### Frontend (US4 + US5)

- [x] T027 [US4] Add Anonymous checkbox to compose dialog: checkbox (24x24px, border 1px solid #999, radius 4px) + label "Gửi lời cám ơn và ghi nhận ẩn danh" (22px Montserrat 700, color #999). Toggle `isAnonymous` state. Include `is_anonymous` in POST /api/kudos request body | src/components/kudos/compose-kudos-dialog.tsx
- [x] T028 [US5] Finalize Cancel flow: "Hủy" button (padding 16px 40px, border #998C5F, 8px radius, close icon 24x24) calls `onClose()` → reset form state, close dialog. Escape key closes via native `<dialog>` behavior. Backdrop click closes without confirm (Q3 default) | src/components/kudos/compose-kudos-dialog.tsx

**Checkpoint**: US4 + US5 complete — anonymous toggle and cancel/close flow working

---

## Phase 6: User Story 3 — Image Upload (Priority: P2)

**Goal**: Image attachment with thumbnail previews, delete, and upload to Supabase Storage

**Independent Test**: Open modal → click "+ Image" → select file → thumbnail appears → click "x" → thumbnail removed. Verify max 5 limit hides button.

### Tests (US3)

- [ ] T029 Write image upload tests: file picker trigger, thumbnail display after upload, delete removes thumbnail, max 5 hides button, invalid file type shows error, upload failure shows error | src/components/kudos/__tests__/image-upload.test.tsx

### Frontend (US3)

- [ ] T030 [US3] Create ImageUpload component: label "Image" (22px Montserrat 700). "+ Image" button (height 48px, padding 4px 8px, border #998C5F, "Tối đa 5" sub-label, color #999). File picker accepts image/* (JPEG/PNG/GIF/WebP). Client-side validate type + size (5MB). Call POST /api/upload, display loading skeleton on thumbnail while uploading. Thumbnails: 80x80px grid, border #998C5F, object-fit cover. Delete button: 20x20px, bg #D4271D, rounded-full, absolute top-right (-4px). Hide "+ Image" at 5 images | src/components/kudos/image-upload.tsx
- [ ] T031 [US3] Integrate ImageUpload into compose dialog: add below hashtag section, pass image URLs to form state, include `image_urls` array in POST /api/kudos submit payload | src/components/kudos/compose-kudos-dialog.tsx

**Checkpoint**: US3 complete — image upload with thumbnails, delete, and max 5 limit working

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, responsive design, loading/error states, i18n, XSS sanitization

### Accessibility

- [ ] T032 [P] Add focus trap to modal: Tab/Shift+Tab cycles through focusable elements. Add `role="dialog"`, `aria-modal="true"`, `aria-labelledby` pointing to title. Add `aria-required="true"` on required fields. Add `aria-live="polite"` on error messages | src/components/kudos/compose-kudos-dialog.tsx

### Loading & Error States

- [ ] T033 [P] Implement submit loading state: disable entire form + show spinner replacing send icon on "Gửi" button while `isSubmitting`. On API error: show Toast notification (reuse existing Toast component), preserve form data | src/components/kudos/compose-kudos-dialog.tsx
- [ ] T034 [P] Implement validation error display: red border (#CF1322) on invalid fields + error message text (14px Montserrat 500, #CF1322, margin-top 4px) below each field. Errors appear on submit attempt | src/components/kudos/compose-kudos-dialog.tsx

### Responsive

- [ ] T035 [P] Add responsive styles to modal: base (mobile) = width 100%, height 100vh, border-radius 0, padding 16px, flex-col field layout, image thumbnails 60x60px. md: (tablet) = w-[90vw] max-w-[752px] h-auto max-h-[90vh] rounded-3xl p-6, flex-row field layout. lg: (desktop) = w-[752px] p-10 as designed. Ensure touch targets ≥ 44x44px | src/components/kudos/compose-kudos-dialog.tsx

### i18n Integration

- [ ] T036 [P] Wire i18n translations into all components: pass `locale` prop through dialog, use `getTranslations(locale)` for all labels, placeholders, error messages, button text. Replace hardcoded Vietnamese strings | src/components/kudos/compose-kudos-dialog.tsx

### Security

- [ ] T037 Add XSS sanitization for Tiptap JSON content in POST /api/kudos: validate allowed node types (paragraph, text, bold, italic, strike, orderedList, link, blockquote, mention), strip anything else before database insert | src/app/api/kudos/route.ts

### Final Verification

- [ ] T038 Run `yarn build` to verify production build succeeds with all changes
- [ ] T039 Run `yarn lint` and fix all linting issues
- [ ] T040 Run full test suite `yarn test` — verify all tests pass

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup)          → No dependencies — start immediately
    ↓
Phase 2 (Foundation)     → Depends on Phase 1 — BLOCKS all user stories
    ↓
Phase 3 (US1+US6 MVP)   → Depends on Phase 2
    ↓
Phase 4 (US2 Editor)     → Depends on Phase 3 (integrates into dialog)
    ↓
Phase 5 (US4+US5)        → Depends on Phase 3 (modifies dialog)
    ↓                         Can run PARALLEL with Phase 4
Phase 6 (US3 Images)     → Depends on Phase 3 (integrates into dialog)
    ↓                         Can run PARALLEL with Phase 4 and Phase 5
Phase 7 (Polish)         → Depends on Phases 3-6 complete
```

### Within Each Phase

- Tests MUST be written and FAIL before implementation (TDD per constitution III)
- Types/Schema before API routes
- API routes before frontend components
- Sub-components before parent integration

### Parallel Opportunities

**Phase 2 parallelism** (different files, no dependencies):
- T009+T010 (user search) ‖ T011+T012 (hashtags) ‖ T013+T014 (upload)
- T015+T016 (create kudos) depends on T005+T006 (types) but can parallel with other routes

**Phase 3 parallelism**:
- T021 (HashtagInput) can run parallel with T019+T020 (dialog+search rework)

**Cross-phase parallelism** (after Phase 3):
- Phase 4 (US2 Editor) ‖ Phase 5 (US4+US5 Anonymous/Cancel) ‖ Phase 6 (US3 Images)
- All three can be worked on simultaneously by different developers

**Phase 7 parallelism**:
- T032 (a11y) ‖ T033 (loading) ‖ T034 (errors) ‖ T035 (responsive) ‖ T036 (i18n) — all modify different aspects

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (Setup + Foundation)
2. Complete Phase 3 (US1 + US6 — core form with recipient, title, hashtags)
3. **STOP and VALIDATE**: Test end-to-end submit flow
4. Deploy MVP if ready

### Incremental Delivery

1. Setup + Foundation → verify APIs with tests
2. US1 + US6 (Core form) → Test → Deploy MVP
3. US2 (Rich text editor) → Test → Deploy
4. US4 + US5 (Anonymous + Cancel) → Test → Deploy
5. US3 (Image upload) → Test → Deploy
6. Polish (a11y, responsive, i18n, security) → Test → Deploy

---

## Notes

- Commit after each task or logical group using conventional commits (`feat:`, `test:`, `refactor:`)
- Run tests before moving to next phase
- Mark tasks complete as you go: `[x]`
- Phase 3 uses a temporary textarea for content until Phase 4 replaces it with Tiptap
- The `message` → `content` rename in T005 affects existing feed display code — verify no regressions
- All 9 open questions (Q1-Q9) from spec use default assumptions — update tasks if answers differ
