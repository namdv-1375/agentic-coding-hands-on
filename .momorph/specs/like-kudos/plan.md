# Implementation Plan: Like Kudos

**Frame**: `like-kudos`
**Date**: 2026-03-23
**Spec**: `specs/like-kudos/spec.md`

---

## Summary

Implement the Like Kudos feature: a heart toggle button on kudos cards that persists like/unlike state to Supabase. The frontend (`HeartButton` component) is **already implemented** with optimistic UI, debounce, animation, toast, and accessibility. The remaining work is:

1. Supabase `kudos_hearts` table + RLS policies (database layer)
2. API route `POST /api/kudos/[id]/heart` (server layer)
3. Integration tests for the API route (quality)
4. Component tests for `HeartButton` (quality)
5. Minor code quality fixes to existing `HeartButton` (polish)

---

## Technical Context

**Language/Framework**: TypeScript 5.x (strict) / Next.js 15.x (App Router)
**Primary Dependencies**: React 19.x, Tailwind CSS 4.x, `@supabase/ssr`, `zod/v4`
**Database**: Supabase (PostgreSQL) with Row Level Security
**Testing**: Vitest + @testing-library/react + @testing-library/jest-dom
**State Management**: Local component state (useState/useRef) with optimistic updates
**API Style**: Next.js Route Handlers (REST)
**Deployment**: Cloudflare Workers via `@opennextjs/cloudflare`

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] **I. Clean Code**: Functions single-purpose, files <300 lines, no dead code
- [x] **II. Organized Source Structure**: API route in `src/app/api/kudos/[id]/heart/`, types in `src/types/`, component in `src/components/kudos/`
- [x] **III. Test-First (TDD)**: Tests written before API route implementation
- [x] **IV. Responsive Design**: Touch target 44x44px (needs to be added to HeartButton code)
- [x] **V. Security (OWASP)**: RLS on `kudos_hearts`, auth check in API, UUID validation with Zod
- [x] **VI. Best Practices**: `createServerClient` in API route, `"use client"` only for HeartButton, Cloudflare Workers compatible
- [x] **VII. Simplicity (YAGNI)**: No denormalized counter, no real-time updates, compute `COUNT(*)` directly

**Violations**: None

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: `HeartButton` is a self-contained Client Component (`"use client"`) already integrated in 3 parent components (`KudoPostCard`, `HighlightKudoCard`, `KudosDetailDialog`). No new components needed.
- **Styling Strategy**: Tailwind utility classes matching design tokens from `design-style.md`. Minor fix: add `min-w-[44px] min-h-[44px]` for touch target compliance.
- **Data Fetching**: HeartButton receives initial data via props from parent Server Components. Heart toggle uses `fetch()` to the API route with optimistic local state.
- **State Pattern**: Optimistic UI with server reconciliation. No global state -- each HeartButton instance manages its own `isHearted`/`count` locally via `useState`. Debounce via `useRef<Timeout>`.

### Backend Approach

- **API Design**: Single endpoint `POST /api/kudos/[id]/heart/route.ts` -- idempotent toggle (checks current state, inserts or deletes accordingly). Follows existing pattern from `src/app/api/kudos/route.ts`.
- **Data Access**: Direct Supabase client queries (no repository abstraction per constitution VII/YAGNI). Uses `supabase.from("kudos_hearts")` for CRUD and `supabase.from("kudos_hearts").select("*", { count: "exact", head: true }).eq("kudos_id", kudosId)` for count (using `head: true` to skip fetching row data and return only the count).
- **Validation**: `heartToggleSchema` from `src/types/kudos.ts` (Zod) validates the `kudos_id` UUID parameter. No request body needed.
- **Authentication**: `supabase.auth.getUser()` pattern matching existing `POST /api/kudos` route.

### Database Approach

- **Table**: `kudos_hearts` with columns `id`, `kudos_id`, `user_id`, `created_at`
- **Constraints**: `UNIQUE(kudos_id, user_id)` prevents duplicate likes; `ON DELETE CASCADE` from both `kudos` and `auth.users`
- **RLS Policies**: SELECT for all authenticated, INSERT/DELETE only for `user_id = auth.uid()`
- **No migration files**: Project doesn't use committed migration files. Apply SQL directly via Supabase Dashboard or CLI.

### Integration Points

- **Existing Services**: Supabase server client (`src/libs/supabase/server.ts`)
- **Shared Components**: `HeartButton` (existing), `Toast` (existing), `HeartIcon`/`HeartFilledIcon` (existing)
- **API Contracts**: `HeartToggleResponse` type defined in `src/types/kudos.ts`
- **Parent Components**: `KudoPostCard`, `HighlightKudoCard`, `KudosDetailDialog` -- no changes needed, already pass correct props

---

## Project Structure

### Documentation

```text
.momorph/specs/like-kudos/
├── spec.md              # Feature specification (Reviewed)
├── design-style.md      # Design style document
└── plan.md              # This file
```

### Source Code (affected areas)

```text
# New files
src/app/api/kudos/[id]/heart/
├── route.ts                          # API route handler (toggle heart)
└── __tests__/
    └── route.test.ts                 # Integration tests for heart API

src/components/kudos/__tests__/
└── heart-button.test.tsx             # Component tests for HeartButton

# Modified files (minor fixes only)
src/components/kudos/heart-button.tsx  # Add touch target CSS, fix textColor, cleanup debounce
```

### Dependencies

No new dependencies required. All functionality is achievable with existing packages:
- `@supabase/ssr` (Supabase client)
- `zod/v4` (validation)
- `vitest` + `@testing-library/react` (testing)

---

## Implementation Strategy

### Phase 1: Database Setup (Supabase)

**Goal**: Create the `kudos_hearts` table with RLS policies.

**SQL to execute via Supabase Dashboard/CLI**:

```sql
-- 1. Create table
CREATE TABLE kudos_hearts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kudos_id UUID NOT NULL REFERENCES kudos(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(kudos_id, user_id)
);

-- 2. Create index for fast count queries
CREATE INDEX idx_kudos_hearts_kudos_id ON kudos_hearts(kudos_id);

-- 3. Enable RLS
ALTER TABLE kudos_hearts ENABLE ROW LEVEL SECURITY;

-- 4. RLS: Authenticated users can read all hearts
CREATE POLICY "Authenticated users can read hearts"
  ON kudos_hearts FOR SELECT
  TO authenticated
  USING (true);

-- 5. RLS: Users can only insert their own hearts
CREATE POLICY "Users can insert own hearts"
  ON kudos_hearts FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- 6. RLS: Users can only delete their own hearts
CREATE POLICY "Users can delete own hearts"
  ON kudos_hearts FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());
```

**Verification**: Confirm table exists with `SELECT * FROM kudos_hearts LIMIT 0;` and test RLS by inserting/deleting a test heart.

---

### Phase 2: API Route (TDD)

**Goal**: Implement `POST /api/kudos/[id]/heart` following TDD cycle.

**Step 2.1 -- Write failing tests** (`src/app/api/kudos/[id]/heart/__tests__/route.test.ts`):

Test cases (following existing pattern from `src/app/api/kudos/__tests__/route.test.ts`):

| # | Test Case | Expected Status | Expected Behavior |
|---|---|---|---|
| 1 | Unauthenticated user | 401 | `{ error: "Unauthorized" }` |
| 2 | Invalid UUID format | 400 | `{ error: "Invalid kudos ID" }` |
| 3 | Kudos not found | 404 | `{ error: "Kudos not found" }` |
| 4 | Self-like attempt | 403 | `{ error: "Cannot heart your own kudos" }` |
| 5 | Like (not yet hearted) | 200 | `{ heart_count: N, is_hearted: true }` |
| 6 | Unlike (already hearted) | 200 | `{ heart_count: N, is_hearted: false }` |
| 7 | Database error on insert | 500 | `{ error: "Internal server error" }` |
| 8 | Database error on delete (unlike) | 500 | `{ error: "Internal server error" }` |

**Mock pattern** (matching existing codebase convention):
```typescript
vi.mock("@/libs/supabase/server", () => ({ createClient: vi.fn() }));
// Configure mock for each test via mockSupabase() helper
```

**Step 2.2 -- Implement API route** (`src/app/api/kudos/[id]/heart/route.ts`):

```typescript
// Pseudocode following existing POST /api/kudos pattern:
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return 401;

  const { id: kudosId } = await params;
  // Validate UUID with Zod (heartToggleSchema)
  // Check kudos exists via supabase.from("kudos").select("sender_id").eq("id", kudosId).single()
  // Check not self-like (kudos.sender_id !== user.id) → 403
  // Check if heart exists via supabase.from("kudos_hearts").select("id").eq("kudos_id", kudosId).eq("user_id", user.id).maybeSingle()
  // If exists: DELETE via supabase.from("kudos_hearts").delete().eq("id", heart.id)
  // If not exists: INSERT via supabase.from("kudos_hearts").insert({ kudos_id, user_id: user.id })
  // Count hearts via supabase.from("kudos_hearts").select("*", { count: "exact", head: true }).eq("kudos_id", kudosId)
  // Return NextResponse.json({ heart_count: count, is_hearted: !existingHeart })
}
```

**Step 2.3 -- Run tests, verify all pass**.

---

### Phase 3: Component Tests (TDD)

**Goal**: Add component tests for `HeartButton` (`src/components/kudos/__tests__/heart-button.test.tsx`).

Test cases:

| # | Test Case | Validates |
|---|---|---|
| 1 | Renders count in Vietnamese format (1000 -> "1.000") | US3, FR-003 |
| 2 | Renders count "0" for zero hearts | US3 edge |
| 3 | Shows outline HeartIcon when not hearted | US1 initial state |
| 4 | Shows filled HeartFilledIcon when hearted | US2 initial state |
| 5 | Click toggles icon and increments count (optimistic) | US1, FR-005 |
| 6 | Click on hearted toggles icon and decrements count | US2, FR-005 |
| 7 | Disabled state when `isOwnKudos` | US4, FR-004 |
| 8 | Click on disabled does nothing | US4 |
| 9 | aria-pressed reflects hearted state | Accessibility |
| 10 | aria-label includes formatted count | Accessibility |
| 11 | Reverts on API error and shows toast | US1.3, FR-006 |
| 12 | Debounce: rapid clicks send only 1 API call after 200ms | US5, FR-007 |
| 13 | Each rapid click updates UI immediately (no visual lag) | US5 |

**Mock strategy**: Mock `global.fetch` to simulate API responses/failures. Use `vi.useFakeTimers()` for debounce test cases. No real Supabase calls.

---

### Phase 4: Code Quality Fixes

**Goal**: Address the 4 code quality issues identified in the spec review.

**File**: `src/components/kudos/heart-button.tsx`

| # | Fix | Lines | Impact |
|---|---|---|---|
| 1 | Replace redundant `textColor` ternary with constant `"text-[#00101A]"` | 85-86 | Clean code (constitution I) |
| 2 | Remove unnecessary `Content-Type: application/json` header from fetch | 41 | Clean code (constitution I) |
| 3 | Add `min-w-[44px] min-h-[44px]` to button className | 96-102 | Touch target compliance (constitution IV) |
| 4 | Add `useEffect` cleanup for `debounceRef` on unmount | new | Best practice (prevent potential memory leak) |

**Run `yarn lint`** after all fixes to verify no linting issues (constitution workflow step 4).

---

### Phase 5: Deferred / Out of Scope for This Plan

The following spec items are acknowledged but **not implemented in this plan**:

| Item | Spec Reference | Reason | Owner |
|---|---|---|---|
| **US7 - Sidebar Stats Update** | US7 (P3) | Depends on `/api/kudos/stats` endpoint which belongs to the parent Sun* Kudos feature spec (`2940-13431-sun-kudos`). The `hearts_received` stat is computed from `kudos_hearts` table via `COUNT(*)` -- once Phase 1 (DB) is complete, the stats endpoint automatically reflects correct values on next fetch. No additional work needed in this plan. | Parent spec |
| **Toast variant prop** | Edge case, spec remaining work #5 | Adding `variant: "success" \| "error"` to Toast is a cross-cutting improvement that affects other Toast consumers (e.g., CopyLinkButton). Should be a separate refactoring task, not bundled with Like Kudos backend work. | Separate task |

---

## Integration Testing Strategy

### Test Scope

- [x] **API route ↔ Supabase**: Toggle heart inserts/deletes correctly, count computed accurately
- [x] **HeartButton ↔ API**: Optimistic update, server reconciliation, error revert
- [x] **RLS policies**: Users can only insert/delete own hearts
- [x] **Edge cases**: Self-like prevention, duplicate prevention, concurrent requests

### Test Categories

| Category | Applicable? | Key Scenarios |
|---|---|---|
| UI ↔ Logic | Yes | HeartButton click → state update → API call → reconciliation |
| App ↔ Data Layer | Yes | API route → Supabase insert/delete/count |
| Error handling | Yes | Network failure → revert → toast |

### Test Environment

- **Environment type**: Local (Vitest + jsdom for components, Vitest for API routes)
- **Test data strategy**: Mock Supabase client (matching existing codebase pattern in `src/app/api/kudos/__tests__/`)
- **Isolation approach**: `vi.clearAllMocks()` in `beforeEach()`, fresh mock configuration per test

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|---|---|---|
| Supabase server client | **Mock** | Matches existing test pattern; no real DB in unit/integration tests |
| `global.fetch` (HeartButton) | **Mock** | Component tests shouldn't make real API calls |
| Toast component | **Real** | Test that toast renders on error |
| HeartIcon/HeartFilledIcon | **Real** | Test correct icon renders based on state |

### Test Scenarios Outline

1. **Happy Path**
   - [x] Like a kudos → heart inserted → count incremented → `{ is_hearted: true }`
   - [x] Unlike a kudos → heart deleted → count decremented → `{ is_hearted: false }`
   - [x] Heart count displayed in Vietnamese format

2. **Error Handling**
   - [x] Unauthenticated → 401
   - [x] Self-like → 403
   - [x] Kudos not found → 404
   - [x] DB error → 500, optimistic revert, toast displayed

3. **Edge Cases**
   - [x] Invalid UUID → 400
   - [x] Rapid clicks → debounced to single API call
   - [x] Disabled button for own kudos → no interaction

### Coverage Goals

| Area | Target | Priority |
|---|---|---|
| API route (`route.ts`) | 95%+ | High |
| HeartButton component | 90%+ | High |
| Edge cases (debounce, disabled) | 80%+ | Medium |

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| `kudos` table doesn't exist yet in Supabase | Medium | High | Verify table exists before applying `kudos_hearts` migration. If missing, create `kudos` table first. |
| Cloudflare Workers runtime incompatibility | Low | High | All code uses standard Web APIs (`fetch`, `Response`). Supabase client is Workers-compatible. No Node.js-only APIs. |
| RLS policy blocks legitimate operations | Medium | Medium | Test RLS policies manually via Supabase Dashboard before coding. Write integration test for RLS behavior. |
| `COUNT(*)` performance at scale | Low | Low | Acceptable for current scale. Out of scope to optimize (per spec). Can add materialized view later if needed. |
| Heart toggle race condition (concurrent requests) | Low | Medium | `UNIQUE(kudos_id, user_id)` constraint prevents duplicates. Server-side check-then-act pattern. Debounce on client. |

### Estimated Complexity

- **Frontend**: **Low** -- Component already implemented, only minor fixes needed
- **Backend**: **Medium** -- New API route with toggle logic, auth, validation, Supabase queries
- **Testing**: **Medium** -- 8 API test cases + 13 component test cases following existing patterns

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved (status: Reviewed)
- [x] `design-style.md` complete
- [ ] Supabase `kudos` table exists (prerequisite for FK constraint)
- [ ] Supabase project accessible with admin credentials (for DDL)

### External Dependencies

- Supabase Dashboard or CLI access for DDL execution (table creation, RLS policies)

---

## Execution Order

The phases should be executed in this order due to dependencies:

```
Phase 1: Database Setup (Supabase DDL)
    ↓ (table must exist before API can use it)
Phase 2: API Route (TDD: tests first, then implementation)
    ↓ (API must work before component tests that mock fetch)
Phase 3: Component Tests (HeartButton)
    ↓ (all tests green before refactoring)
Phase 4: Code Quality Fixes (HeartButton)
    ↓ (verify tests still pass after refactoring)
Done
```

**Parallelization opportunity**: Phase 3 (component tests) can be started in parallel with Phase 2 since HeartButton tests mock `fetch` and don't depend on the real API route. However, the TDD discipline of the constitution suggests sequential execution.

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate detailed task breakdown
2. **Review** tasks.md for task dependencies and parallelization
3. **Begin** Phase 1 (Database Setup) -- apply SQL via Supabase Dashboard
4. **Begin** Phase 2 (API Route TDD) -- write tests first, then implement

---

## Notes

- The frontend is ~80% complete. This plan focuses on the backend (API + DB) and quality (tests + fixes).
- No new npm dependencies are needed.
- The plan follows vertical slice delivery: each phase produces a testable, working increment.
- Phase 2 (API route) is the highest-risk, highest-effort phase. The test-first approach ensures correctness before integration.
- The `kudos` table is assumed to exist. If it doesn't, that's a blocker for Phase 1 and should be resolved first (potentially by running the Sun* Kudos parent spec's database setup).
