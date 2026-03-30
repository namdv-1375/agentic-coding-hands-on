# Tasks: Like Kudos

**Frame**: `like-kudos`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, etc.)
- **|**: File path affected by this task

---

## Phase 1: Database Setup (Blocking Foundation)

**Purpose**: Create `kudos_hearts` table in Supabase with constraints and RLS policies. This BLOCKS all subsequent phases.

**Note**: Frontend (`HeartButton`, icons, types, toast, parent integrations) is already implemented. No setup or scaffolding tasks needed.

- [ ] T001 Verify prerequisite: confirm `kudos` table exists in Supabase (required for FK constraint). Run `SELECT * FROM kudos LIMIT 0;` via Supabase Dashboard SQL editor. If missing, STOP and resolve via parent spec `2940-13431-sun-kudos`.
- [ ] T002 Create `kudos_hearts` table with columns `id` (UUID PK, default `gen_random_uuid()`), `kudos_id` (UUID NOT NULL FK to `kudos(id)` ON DELETE CASCADE), `user_id` (UUID NOT NULL FK to `auth.users(id)` ON DELETE CASCADE), `created_at` (TIMESTAMPTZ NOT NULL DEFAULT `now()`), and `UNIQUE(kudos_id, user_id)` constraint. Execute via Supabase Dashboard SQL editor. SQL is in `plan.md` Phase 1.
- [ ] T003 Create index `idx_kudos_hearts_kudos_id` on `kudos_hearts(kudos_id)` for fast count queries. Execute via Supabase Dashboard SQL editor.
- [ ] T004 Enable RLS on `kudos_hearts` and create 3 policies: (1) SELECT for all authenticated users `USING (true)`, (2) INSERT with `WITH CHECK (user_id = auth.uid())`, (3) DELETE with `USING (user_id = auth.uid())`. Execute via Supabase Dashboard SQL editor. SQL is in `plan.md` Phase 1.
- [ ] T005 Verify database setup: run `SELECT * FROM kudos_hearts LIMIT 0;` to confirm table exists. Manually test RLS by inserting and deleting a test heart row via Supabase Dashboard.

**Checkpoint**: Database ready. API route development can begin.

---

## Phase 2: API Route -- Tests First (US1, US2, US4, US6)

**Goal**: Implement `POST /api/kudos/[id]/heart` toggle endpoint following TDD (constitution III).

**Independent Test**: Call the API with a valid kudos ID and authenticated user. Verify heart is inserted/deleted in database and response contains `{ heart_count, is_hearted }`.

### Tests (Write FIRST -- must FAIL before implementation)

- [x] T006 [US1] Create test file with mock pattern: `vi.mock("@/libs/supabase/server")`, `mockSupabase()` helper function, and `createRequest()` helper (following pattern from `src/app/api/kudos/__tests__/route.test.ts`) | `src/app/api/kudos/[id]/heart/__tests__/route.test.ts`
- [x] T007 [P] [US6] Write test: returns 401 for unauthenticated user | `src/app/api/kudos/[id]/heart/__tests__/route.test.ts`
- [x] T008 [P] [US6] Write test: returns 400 for invalid UUID format (e.g., "not-a-uuid") | `src/app/api/kudos/[id]/heart/__tests__/route.test.ts`
- [x] T009 [P] [US6] Write test: returns 404 when kudos does not exist | `src/app/api/kudos/[id]/heart/__tests__/route.test.ts`
- [x] T010 [P] [US4] Write test: returns 403 when user attempts to heart their own kudos (`sender_id === user.id`) with body `{ error: "Cannot heart your own kudos" }` | `src/app/api/kudos/[id]/heart/__tests__/route.test.ts`
- [x] T011 [P] [US1] Write test: returns 200 with `{ heart_count: N, is_hearted: true }` when user likes a kudos they haven't hearted yet (INSERT path) | `src/app/api/kudos/[id]/heart/__tests__/route.test.ts`
- [x] T012 [P] [US2] Write test: returns 200 with `{ heart_count: N, is_hearted: false }` when user unlikes a kudos they already hearted (DELETE path) | `src/app/api/kudos/[id]/heart/__tests__/route.test.ts`
- [x] T013 [P] [US6] Write test: returns 500 on database error during INSERT | `src/app/api/kudos/[id]/heart/__tests__/route.test.ts`
- [x] T014 [P] [US6] Write test: returns 500 on database error during DELETE | `src/app/api/kudos/[id]/heart/__tests__/route.test.ts`

### Implementation (Make tests PASS)

- [x] T015 [US6] Implement `POST` handler in route file: authenticate user via `supabase.auth.getUser()`, return 401 if no user. Import `createClient` from `@/libs/supabase/server` and `NextRequest`/`NextResponse` from `next/server`. Use `{ params }: { params: Promise<{ id: string }> }` signature for Next.js 15 async params. | `src/app/api/kudos/[id]/heart/route.ts`
- [x] T016 [US6] Add UUID validation: parse `kudosId` with `heartToggleSchema` from `@/types/kudos`, return 400 if invalid | `src/app/api/kudos/[id]/heart/route.ts`
- [x] T017 [US6] Add kudos existence check: `supabase.from("kudos").select("sender_id").eq("id", kudosId).single()`, return 404 if not found | `src/app/api/kudos/[id]/heart/route.ts`
- [x] T018 [US4] Add self-like prevention: compare `kudos.sender_id` with `user.id`, return 403 with `{ error: "Cannot heart your own kudos" }` if equal | `src/app/api/kudos/[id]/heart/route.ts`
- [x] T019 [US1] Add heart existence check: `supabase.from("kudos_hearts").select("id").eq("kudos_id", kudosId).eq("user_id", user.id).maybeSingle()` | `src/app/api/kudos/[id]/heart/route.ts`
- [x] T020 [US2] Add toggle logic: if heart exists, DELETE via `supabase.from("kudos_hearts").delete().eq("id", heart.id)`; if not exists, INSERT via `supabase.from("kudos_hearts").insert({ kudos_id: kudosId, user_id: user.id })`. Handle errors with 500 | `src/app/api/kudos/[id]/heart/route.ts`
- [x] T021 [US1] Add count query and response: `supabase.from("kudos_hearts").select("*", { count: "exact", head: true }).eq("kudos_id", kudosId)`. Return `NextResponse.json({ heart_count: count ?? 0, is_hearted: !existingHeart })` | `src/app/api/kudos/[id]/heart/route.ts`
- [x] T022 Run all 8 API tests via `yarn vitest src/app/api/kudos/[id]/heart/__tests__/route.test.ts` and verify all pass

**Checkpoint**: API route complete. Like/unlike works end-to-end with database. US1, US2, US4, US6 backend done.

---

## Phase 3: Component Tests (US1, US2, US3, US4, US5)

**Goal**: Add component tests for the existing `HeartButton` component to verify all user stories are correctly implemented on the frontend.

**Independent Test**: Run `yarn vitest src/components/kudos/__tests__/heart-button.test.tsx` -- all 13 tests pass.

### Rendering Tests

- [x] T023 [P] [US3] Write test: renders heart count in Vietnamese format -- render with `initialCount: 1000`, assert text "1.000" is displayed (uses `Intl.NumberFormat("vi-VN")`) | `src/components/kudos/__tests__/heart-button.test.tsx`
- [x] T024 [P] [US3] Write test: renders count "0" for zero hearts -- render with `initialCount: 0`, assert "0" displayed | `src/components/kudos/__tests__/heart-button.test.tsx`
- [x] T025 [P] [US1] Write test: shows outline HeartIcon (data-testid="heart-icon") when `initialHearted: false` | `src/components/kudos/__tests__/heart-button.test.tsx`
- [x] T026 [P] [US2] Write test: shows filled HeartFilledIcon (data-testid="heart-filled-icon") when `initialHearted: true` | `src/components/kudos/__tests__/heart-button.test.tsx`

### Interaction Tests

- [x] T027 [US1] Write test: clicking heart on unhearted post toggles to filled icon and increments count by 1 (optimistic). Mock `global.fetch` to return `{ ok: true, json: () => ({ heart_count: 1, is_hearted: true }) }` | `src/components/kudos/__tests__/heart-button.test.tsx`
- [x] T028 [US2] Write test: clicking heart on hearted post toggles to outline icon and decrements count by 1 (optimistic). Mock `global.fetch` to return `{ ok: true, json: () => ({ heart_count: 0, is_hearted: false }) }` | `src/components/kudos/__tests__/heart-button.test.tsx`
- [x] T029 [US4] Write test: button has `disabled` attribute when `isOwnKudos: true`, assert `opacity-50` and `cursor-not-allowed` classes present | `src/components/kudos/__tests__/heart-button.test.tsx`
- [x] T030 [US4] Write test: clicking disabled button does NOT change count, does NOT call `fetch` | `src/components/kudos/__tests__/heart-button.test.tsx`

### Accessibility Tests

- [x] T031 [P] [US1] Write test: `aria-pressed` is `"false"` when `initialHearted: false`, and `"true"` when `initialHearted: true` | `src/components/kudos/__tests__/heart-button.test.tsx`
- [x] T032 [P] [US3] Write test: `aria-label` contains formatted count (e.g., `"Heart this kudos (1.000 hearts)"` for count 1000) | `src/components/kudos/__tests__/heart-button.test.tsx`

### Error & Edge Case Tests

- [x] T033 [US1] Write test: on fetch failure (`ok: false`), optimistic update is reverted (count returns to initial, icon returns to initial state) and toast with error message is shown. Mock `global.fetch` to return `{ ok: false }` | `src/components/kudos/__tests__/heart-button.test.tsx`
- [x] T034 [US5] Write test: rapid 5 clicks within 200ms send only 1 `fetch` call after debounce. Use `vi.useFakeTimers()`, click 5 times, advance timers by 200ms, assert `fetch` called once | `src/components/kudos/__tests__/heart-button.test.tsx`
- [x] T035 [US5] Write test: each rapid click immediately updates UI count (no visual lag). Use `vi.useFakeTimers()`, click 3 times rapidly, assert count changes on each click without waiting for timers | `src/components/kudos/__tests__/heart-button.test.tsx`
- [x] T036 Run all 13 component tests via `yarn vitest src/components/kudos/__tests__/heart-button.test.tsx` and verify all pass

**Checkpoint**: Frontend fully tested. US1-US5 verified at component level.

---

## Phase 4: Code Quality Fixes (Polish)

**Purpose**: Address 4 code quality issues identified in spec review. All changes in a single file.

**Pre-condition**: Phase 3 tests pass (they serve as safety net for refactoring).

- [x] T037 [P] Replace redundant `textColor` ternary (line 85-86) with constant `const textColor = "text-[#00101A]"` -- both branches currently return the same value | `src/components/kudos/heart-button.tsx`
- [x] T038 [P] Remove unnecessary `headers: { "Content-Type": "application/json" }` from the `fetch()` call (line 41) -- no request body is sent | `src/components/kudos/heart-button.tsx`
- [x] T039 Add `min-w-[44px] min-h-[44px]` to the button's `className` to ensure 44x44px touch target on mobile (constitution IV) | `src/components/kudos/heart-button.tsx`
- [x] T040 Add `useEffect` cleanup for `debounceRef` on unmount: `useEffect(() => { return () => { if (debounceRef.current) clearTimeout(debounceRef.current); }; }, []);` | `src/components/kudos/heart-button.tsx`
- [x] T041 Run `yarn lint` and fix any linting issues (constitution workflow step 4)
- [x] T042 Re-run all component tests (`yarn vitest src/components/kudos/__tests__/heart-button.test.tsx`) and verify all 13 still pass after refactoring

**Checkpoint**: All code quality issues resolved. Feature complete.

---

## Phase 5: Deferred (Out of Scope)

**Purpose**: Acknowledged spec items not implemented in this task list.

| Item | Spec Reference | Reason | Status |
|---|---|---|---|
| US7 - Sidebar Stats Update | US7 (P3) | `hearts_received` stat auto-computes from `kudos_hearts` via `COUNT(*)`. No additional work once DB exists. Depends on parent spec's `/api/kudos/stats` endpoint. | Deferred to parent spec |
| Toast variant prop | Edge case | Cross-cutting change affecting `CopyLinkButton` and other consumers. Separate refactoring task. | Deferred |

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1: Database Setup (T001-T005)
    ↓ BLOCKS all subsequent phases (table must exist)
Phase 2: API Route TDD (T006-T022)
    ↓ API must work before end-to-end verification
Phase 3: Component Tests (T023-T036)
    ↓ Tests must pass before refactoring
Phase 4: Code Quality Fixes (T037-T042)
    ↓
Done ✅
```

### Within Phase 2 (API Route)

```
T006 (test setup) → T007-T014 (write all tests, [P] parallel) → T015-T021 (implement, sequential) → T022 (verify)
```

### Within Phase 3 (Component Tests)

```
T023-T026 (rendering, [P] parallel) → T027-T030 (interaction, sequential) → T031-T032 ([P] parallel) → T033-T035 (edge cases) → T036 (verify)
```

### Within Phase 4 (Code Quality)

```
T037-T038 ([P] parallel) → T039-T040 (sequential, same className / new useEffect) → T041 (lint) → T042 (verify)
```

### Parallel Opportunities

- **Phase 2 tests** (T007-T014): All 8 test-writing tasks can run in parallel (same file, but independent test cases)
- **Phase 3 rendering tests** (T023-T026): All 4 can run in parallel
- **Phase 3 a11y tests** (T031-T032): Both can run in parallel
- **Phase 4 fixes** (T037-T038): Both can run in parallel (different lines, no overlap)
- **Phase 3 can start in parallel with Phase 2** since component tests mock `fetch` and don't depend on the real API route. However, TDD discipline (constitution III) suggests sequential.

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 (Database) + Phase 2 (API Route)
2. **STOP and VALIDATE**: Test like/unlike via curl or Postman against the live API
3. Feature is functional end-to-end (frontend already works)
4. Deploy if ready

### Full Quality

1. Phase 1 → Phase 2 → Phase 3 → Phase 4
2. All 42 tasks, all tests pass, lint clean
3. Full TDD compliance per constitution III

---

## Summary

| Metric | Value |
|---|---|
| **Total tasks** | 42 |
| **Phase 1 (Database)** | 5 tasks |
| **Phase 2 (API Route TDD)** | 17 tasks (9 test + 7 impl + 1 verify) |
| **Phase 3 (Component Tests)** | 14 tasks (13 test + 1 verify) |
| **Phase 4 (Code Quality)** | 6 tasks (4 fix + 1 lint + 1 verify) |
| **New files** | 2 (`route.ts`, `route.test.ts`, `heart-button.test.tsx`) |
| **Modified files** | 1 (`heart-button.tsx`) |
| **Parallel opportunities** | 16 tasks marked [P] |
| **MVP scope** | Phase 1 + Phase 2 (22 tasks) |
| **Deferred items** | 2 (US7, Toast variant) |

---

## Notes

- The frontend is already implemented. This task list focuses on backend (DB + API) and quality (tests + fixes).
- Constitution III (TDD) is strictly followed: tests written before implementation in both Phase 2 and Phase 3.
- Each task is specific enough to be completed independently by an LLM without additional context.
- Commit after each phase completion using conventional commits: `feat:` for Phase 2, `test:` for Phase 3, `refactor:` for Phase 4.
