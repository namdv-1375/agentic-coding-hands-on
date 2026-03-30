# Feature Specification: Like Kudos

**Frame ID**: N/A (sub-feature of `2940:13431` Sun* Kudos)
**Frame Name**: Like Kudos (Heart Toggle)
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-20
**Status**: Reviewed

---

## Overview

The Like Kudos feature allows authenticated users to express appreciation for kudos posts by toggling a heart (like) button. Each kudos card displays a heart icon with a like count. Users can like or unlike a kudos with a single click. The like state is persisted to Supabase via an API route, with optimistic UI updates for instant feedback.

This feature applies to three contexts: **All Kudos Post Cards** (feed), **Highlight Kudo Cards** (carousel), and **Kudos Detail Dialog** (modal). It drives engagement and determines which kudos appear in the Highlight carousel (top 5 most-hearted).

**Target Users**: All authenticated Sun* employees (Sunners) with SAA 2025 platform access.

**Business Context**: Hearts are the primary engagement metric. They determine highlighted kudos (top 5), contribute to personal stats ("So tim ban nhan duoc"), and encourage a culture of recognition.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Like a Kudos Post (Priority: P1)

A Sunner wants to show appreciation for a colleague's kudos by clicking the heart button, and the like count should update immediately.

**Why this priority**: Liking is the core interaction that drives engagement metrics, determines highlighted kudos, and feeds sidebar statistics. Without it, the Highlight carousel and stats have no data.

**Independent Test**: Render a kudos card with a heart button, click it, verify the heart turns red, count increments by 1, and an API call is made to persist the like.

**Acceptance Scenarios**:

1. **Given** a kudo post the user has NOT yet hearted, **When** they click the heart icon, **Then** the heart icon turns red (#FF0000), the count increments by 1 with optimistic UI, and a POST request is sent to `/api/kudos/[id]/heart` to persist the like.
2. **Given** a successful heart API response, **When** the server confirms, **Then** the UI state reconciles with the server values (`is_hearted: true`, `heart_count: N`).
3. **Given** the heart API call fails, **When** the error is caught, **Then** the optimistic update is reverted (heart turns gray, count decrements), and a toast notification "Khong the thuc hien. Vui long thu lai." is displayed.

---

### User Story 2 - Unlike a Kudos Post (Priority: P1)

A Sunner wants to remove their like from a previously hearted kudos.

**Why this priority**: Toggle behavior is essential for the like system to be correct. Users must be able to undo their likes.

**Independent Test**: Render a kudos card that is already hearted by the user, click the heart, verify the heart turns gray, count decrements by 1, and the unlike is persisted.

**Acceptance Scenarios**:

1. **Given** a kudo post the user HAS already hearted (heart is red), **When** they click the heart icon again, **Then** the heart turns gray (#999999), the count decrements by 1 with optimistic UI, and a POST request is sent to `/api/kudos/[id]/heart` to remove the like.
2. **Given** a successful unlike API response, **When** the server confirms, **Then** the UI state reconciles with the server values (`is_hearted: false`, `heart_count: N`).
3. **Given** the unlike API call fails, **When** the error is caught, **Then** the optimistic update is reverted (heart turns red, count increments back), and a toast notification is displayed.

---

### User Story 3 - Display Like Count (Priority: P1)

A Sunner wants to see how many likes a kudos post has received.

**Why this priority**: The like count provides social proof and is the metric used for the Highlight carousel ranking.

**Independent Test**: Render a kudos card with a known heart_count, verify the count is displayed in Vietnamese number format (e.g., "1.000" for 1000).

**Acceptance Scenarios**:

1. **Given** a kudo post with `heart_count: 1000`, **When** it renders, **Then** the count displays as "1.000" (Vietnamese number format using `Intl.NumberFormat("vi-VN")`).
2. **Given** a kudo post with `heart_count: 0`, **When** it renders, **Then** the count displays as "0".
3. **Given** a kudo post in the Highlight carousel, **When** it renders, **Then** the heart count and icon are displayed in the action bar using the same `HeartButton` component with `variant="highlight"`.
4. **Given** a kudo post in the All Kudos feed, **When** it renders, **Then** the heart count and icon are displayed in the action bar using the `HeartButton` component with `variant="feed"`.
5. **Given** a kudo post in the Kudos Detail Dialog, **When** it renders, **Then** the heart count and icon are displayed in the action bar using the `HeartButton` component with default variant (`"feed"`).

---

### User Story 4 - Prevent Self-Like (Priority: P2)

A Sunner must NOT be able to like their own kudos post.

**Why this priority**: Self-liking undermines the integrity of the recognition system.

**Independent Test**: Render a kudos card where the sender is the current user, verify the heart button is disabled and non-interactive.

**Acceptance Scenarios**:

1. **Given** a kudo post sent by the current user, **When** it renders, **Then** the heart button has `disabled` attribute, `opacity: 0.5`, and `cursor: not-allowed`.
2. **Given** a disabled heart button, **When** the user clicks it, **Then** nothing happens (no state change, no API call).
3. **Given** the API route `/api/kudos/[id]/heart`, **When** a user attempts to heart their own kudos, **Then** the server returns HTTP 403 with error message "Cannot heart your own kudos".

---

### User Story 5 - Debounce Rapid Clicks (Priority: P2)

The system must handle rapid consecutive clicks without sending multiple API requests.

**Why this priority**: Prevents race conditions, unnecessary server load, and visual flickering from rapid toggling.

**Independent Test**: Click the heart button 5 times rapidly, verify only 1 API call is made after debounce period (200ms).

**Acceptance Scenarios**:

1. **Given** the user rapidly clicks the heart button multiple times within 200ms, **When** the debounce timer expires, **Then** only one API request is sent with the final toggle state.
2. **Given** rapid clicks, **When** each click fires, **Then** the optimistic UI updates immediately on each click (no visual lag), but the API call is batched.

---

### User Story 6 - Persist Like State in Supabase (Priority: P1)

The like state must be stored in a `kudos_hearts` table in Supabase with proper RLS policies.

**Why this priority**: Without persistence, likes are lost on page refresh. RLS ensures data integrity per constitution V.

**Independent Test**: Call the heart toggle API, verify a row is inserted/deleted in `kudos_hearts`, and the `heart_count` on the kudos is updated.

**Acceptance Scenarios**:

1. **Given** a user likes a kudos, **When** the API processes the request, **Then** a new row is inserted into `kudos_hearts` with `kudos_id`, `user_id`, and `created_at`.
2. **Given** a user unlikes a kudos, **When** the API processes the request, **Then** the corresponding row is deleted from `kudos_hearts`.
3. **Given** Supabase RLS is enabled, **When** a user attempts to insert a heart for another user, **Then** the operation is denied by RLS policy.
4. **Given** a user has already hearted a kudos, **When** they attempt to insert a duplicate heart, **Then** the server detects the existing heart and performs a delete instead (toggle behavior).

---

### User Story 7 - Update Sidebar Statistics (Priority: P3)

When a user likes/unlikes a kudos, the sidebar "So tim ban nhan duoc" stat for the kudos receiver should reflect the change.

**Why this priority**: Stats consistency is important but secondary to the core like functionality.

**Independent Test**: Like a kudos, verify the receiver's `hearts_received` stat increments when the stats endpoint is re-fetched.

**Acceptance Scenarios**:

1. **Given** a user hearts a kudos, **When** the sidebar stats are re-fetched, **Then** the receiver's "So tim ban nhan duoc" count reflects the updated total.
2. **Given** a user un-hearts a kudos, **When** the sidebar stats are re-fetched, **Then** the receiver's stat decrements accordingly.

---

### Edge Cases

- What if the user double-clicks the heart button very rapidly? --> Debounce with 200ms; only final state is sent to API; optimistic UI updates on each click.
- What if the user loses network during a heart toggle? --> Optimistic update is reverted; toast error displayed; user can retry.
- What if the kudos is deleted by an admin while the user views it? --> On next API call, return 404; remove card from feed gracefully.
- What if heart_count becomes negative due to a race condition? --> Server-side count uses `COUNT(*)` from `kudos_hearts` table, never decrement below 0.
- What if the same user sends multiple heart requests concurrently? --> Use a unique constraint `(kudos_id, user_id)` on `kudos_hearts` to prevent duplicates; API uses upsert/delete pattern.
- What if the user is not authenticated? --> Middleware redirects to login; API returns 401.
- What about `prefers-reduced-motion`? --> Heart scale animation is disabled; only color change applies.
- What about anonymous kudos (`is_anonymous: true`)? --> The `sender_id` is still stored in the database even for anonymous kudos. The self-like check (`currentUserId === kudos.sender.id`) still works correctly. The sender is prevented from hearting their own anonymous kudos.
- What if `currentUserId` is undefined (unauthenticated)? --> The page is a protected route; unauthenticated users are redirected to login by middleware. The API also returns 401 for unauthenticated requests.
- What about Toast showing green CheckIcon for error messages? --> Current `Toast` component always renders a green CheckIcon (`#4CAF50`). For error messages like "Khong the thuc hien. Vui long thu lai.", this creates a misleading visual cue. **Improvement needed**: Add `variant: "success" | "error"` prop to Toast to show appropriate icon/color.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|---|---|---|---|
| HeartButton (feed) | I3127:21871;256:5175 | Heart icon + count in All Kudos card action bar | Click: toggle like |
| HeartButton (highlight) | I2940:13465;335:9462 | Heart icon + count in Highlight card action bar | Click: toggle like |
| HeartButton (detail dialog) | (within dialog) | Heart icon + count in Kudos Detail Dialog action bar | Click: toggle like |
| HeartIcon (inactive) | icon-heart | Gray heart outline | Static |
| HeartFilledIcon (active) | icon-heart | Red filled heart | Static |
| Toast (error) | (dynamic) | Error notification on failed toggle. NOTE: Current Toast component shows a green CheckIcon regardless of message type -- consider adding a `variant` prop for error vs success styling | Auto-dismiss 3s |

### Navigation Flow

- **Entry**: Heart button is inline within `KudoPostCard` (feed), `HighlightKudoCard` (carousel), and `KudosDetailDialog` (modal)
- **No navigation**: Clicking heart does not navigate; it toggles state in place
- **Error flow**: Failed toggle shows toast notification (auto-dismiss 3s)

### Visual Requirements

- **Dark theme context**: Heart button lives on light card background (#FFF8E1)
- **Responsive**: Heart button touch target minimum 44x44px on mobile
- **Animations**: Scale animation (1.0 -> 1.25 -> 1.0) over 200ms on click; respects `prefers-reduced-motion`
- **Accessibility**:
  - `aria-pressed="true/false"` reflects like state
  - `aria-label="Heart this kudos (X hearts)"` with dynamic count
  - `disabled` attribute when `isOwnKudos`
  - Keyboard accessible (Enter/Space to toggle)
  - Color is not the only indicator (filled vs outline icon shape differs)
- See `design-style.md` for complete visual specifications

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow authenticated users to like a kudos post by clicking the heart button (one like per user per kudos)
- **FR-002**: System MUST allow users to unlike a previously liked kudos by clicking the heart button again (toggle behavior)
- **FR-003**: System MUST display the current like count on each kudos card, formatted with Vietnamese number formatting (`Intl.NumberFormat("vi-VN")`)
- **FR-004**: Users MUST NOT be able to like their own kudos posts (heart button disabled for own posts)
- **FR-005**: System MUST use optimistic UI updates for instant feedback, with server reconciliation
- **FR-006**: System MUST revert optimistic updates and show an error toast if the API call fails
- **FR-007**: System MUST debounce rapid clicks (200ms) to prevent multiple concurrent API requests
- **FR-008**: System MUST persist like state in Supabase `kudos_hearts` table with RLS enabled
- **FR-009**: System MUST enforce a unique constraint on `(kudos_id, user_id)` to prevent duplicate likes
- **FR-010**: System MUST return the updated `heart_count` and `is_hearted` state from the API response

### Technical Requirements

- **TR-001**: HeartButton MUST be a Client Component (`"use client"`) since it manages interactive state
- **TR-002**: Heart toggle API response MUST complete within 500ms under normal conditions
- **TR-003**: MUST use `@supabase/ssr` `createServerClient` in the API route handler
- **TR-004**: RLS policy MUST ensure users can only insert/delete their own hearts
- **TR-005**: MUST use Tailwind CSS classes consistent with design tokens in design-style.md
- **TR-006**: MUST be compatible with Cloudflare Workers runtime (no Node.js-only APIs)
- **TR-007**: Heart count MUST be computed server-side via `COUNT(*)` on `kudos_hearts` table (not client-side increment)
- **TR-008**: Animation MUST respect `prefers-reduced-motion` media query (`motion-reduce:transition-none`)

### Key Entities *(if feature involves data)*

- **KudosHeart**: A like on a kudos post. Fields: `id` (UUID, PK), `kudos_id` (UUID, FK to kudos), `user_id` (UUID, FK to auth.users), `created_at` (timestamptz). Unique constraint on `(kudos_id, user_id)`.
- **Kudos** (existing): The kudos post being liked. Relevant computed field: `heart_count` (derived from `COUNT(*)` of related `kudos_hearts`).

---

## Data Requirements

### Database Table: `kudos_hearts`

| Column | Type | Constraints | Description |
|---|---|---|---|
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | Heart record ID |
| kudos_id | UUID | NOT NULL, FK to kudos(id) ON DELETE CASCADE | The liked kudos |
| user_id | UUID | NOT NULL, FK to auth.users(id) ON DELETE CASCADE | The user who liked |
| created_at | timestamptz | NOT NULL, DEFAULT now() | When the like was created |

**Unique constraint**: `UNIQUE(kudos_id, user_id)` -- one like per user per kudos.

**RLS Policies**:
- `SELECT`: Authenticated users can read all hearts (needed for count and `is_hearted` check)
- `INSERT`: Authenticated users can insert only where `user_id = auth.uid()`
- `DELETE`: Authenticated users can delete only where `user_id = auth.uid()`

### Display Fields per Heart Interaction

| Field | Type | Source | Description |
|---|---|---|---|
| heart_count | number | Computed from `kudos_hearts` | Total likes on this kudos |
| is_hearted | boolean | Query `kudos_hearts` where `user_id = current_user` | Whether current user has liked |

### API Request/Response

**Toggle Heart Request**: `POST /api/kudos/:id/heart`
- No request body needed (toggle based on current state)
- Authentication required (session cookie)

**Toggle Heart Response** (`HeartToggleResponse`):
```json
{
  "heart_count": 1001,
  "is_hearted": true
}
```

**Error Responses**:

| Status | Condition | Response Body |
|---|---|---|
| 401 | Not authenticated | `{ "error": "Unauthorized" }` |
| 403 | Self-like attempt | `{ "error": "Cannot heart your own kudos" }` |
| 404 | Kudos not found | `{ "error": "Kudos not found" }` |
| 500 | Server/DB error | `{ "error": "Internal server error" }` |

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|---|---|---|---|
| /api/kudos/:id/heart | POST | Toggle heart on a kudos (insert if not hearted, delete if hearted) | New |
| /api/kudos/stats | GET | Fetch current user's kudos statistics (includes hearts_received) | Exists in spec |

### API Route Implementation: `/api/kudos/[id]/heart/route.ts`

**Logic**:
1. Authenticate user via Supabase session
2. Validate `kudos_id` param (UUID format)
3. Check if kudos exists; return 404 if not
4. Check if user is the sender; return 403 if self-like attempt
5. Check if heart already exists for `(kudos_id, user_id)`
6. If exists: DELETE the heart (unlike)
7. If not exists: INSERT a new heart (like)
8. Query updated `heart_count` via `COUNT(*)`
9. Return `{ heart_count, is_hearted }`

---

## State Management

### Local Component State (HeartButton)

- `isHearted: boolean` -- Current like state (initialized from `initialHearted` prop)
- `count: number` -- Current like count (initialized from `initialCount` prop)
- `isAnimating: boolean` -- Whether scale animation is active
- `toastMessage: string` -- Error message for toast
- `showToast: boolean` -- Whether toast is visible
- `debounceRef: Ref<Timeout>` -- Debounce timer reference
- `pendingRef: Ref<boolean | null>` -- Pending toggle state for debounce

### Loading States

- **No loading indicator**: HeartButton does NOT display a spinner or loading state. Optimistic UI provides instant visual feedback, making a loading state unnecessary and potentially confusing.
- **Disabled during debounce**: Not applicable -- the button remains clickable during debounce; each click updates the optimistic UI immediately.

### Optimistic Updates

- Heart toggle: Immediately flip `isHearted` and adjust `count` (+1 or -1)
- On server error: Revert `isHearted` and `count` to previous state

### Props Interface

```typescript
type HeartButtonProps = {
  kudosId: string;
  initialCount: number;
  initialHearted: boolean;
  isOwnKudos?: boolean; // Disables heart if true
  variant?: "highlight" | "feed"; // Card context for styling
};
```

---

## Accessibility Requirements

- `role="button"` (implicit via `<button>`)
- `aria-pressed="true"` when hearted, `"false"` when not
- `aria-label="Heart this kudos (X hearts)"` with formatted count
- `disabled` attribute for own kudos (prevents interaction)
- Focus indicator: Browser default or custom outline
- Keyboard: Enter and Space trigger toggle
- `motion-reduce:transition-none` respects `prefers-reduced-motion`
- Toast uses both `role="status"` and `aria-live="polite"` for screen reader announcements
- Color contrast: Red (#FF0000) on light card (#FFF8E1) meets WCAG AA (4.6:1). **WARNING**: Gray (#999999) on light card (#FFF8E1) has ~2.3:1 contrast ratio which does NOT meet WCAG AA for any text size. Mitigation: the icon shape change (outline vs filled) provides a non-color distinction, and the heart count text uses #00101A (high contrast) regardless of state. Consider darkening the inactive heart to #666666 (~5.4:1) for better accessibility.
- Icon shape change (outline vs filled) provides non-color distinction for colorblind users

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Heart toggle responds within 200ms (optimistic UI update)
- **SC-002**: API round-trip completes within 500ms under normal load
- **SC-003**: Rapid double-clicks produce correct final state (no duplicate hearts in database)
- **SC-004**: Heart count displays correctly for values 0, 1, 999, 1000 (formatted as "1.000"), 999999
- **SC-005**: Screen readers announce heart state changes via `aria-pressed` and `aria-label`
- **SC-006**: Heart button touch target is at least 44x44px on mobile viewports

---

## Out of Scope

- Real-time live update of heart counts across users (use page refresh or re-fetch)
- "Who liked this" list or popup showing users who hearted a kudos
- Animated heart particles or confetti effects
- Heart reactions with different emoji types (only heart)
- Notification to kudos sender when their post is liked
- Heart count caching or denormalization (always compute from `kudos_hearts` table)

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [x] `HeartButton` component exists (`src/components/kudos/heart-button.tsx`)
- [x] `KudoPostCard` component integrates `HeartButton` (`src/components/kudos/kudo-post-card.tsx`)
- [x] TypeScript types defined (`KudosHeart`, `HeartToggleResponse`, `heartToggleSchema` in `src/types/kudos.ts`)
- [x] `HeartIcon` and `HeartFilledIcon` exist in `src/components/ui/kudos-icons.tsx`
- [x] `Toast` component exists (`src/components/kudos/toast.tsx`)
- [ ] API route `/api/kudos/[id]/heart/route.ts` implemented
- [ ] Supabase `kudos_hearts` table created with RLS policies
- [ ] Integration tests for heart toggle API

---

## Existing Implementation Status

The following components are **already implemented** and match this spec:

| Component | File | Status |
|---|---|---|
| HeartButton | `src/components/kudos/heart-button.tsx` | Implemented (optimistic UI, debounce, animation, toast, a11y) |
| KudoPostCard integration | `src/components/kudos/kudo-post-card.tsx` | Integrated (passes props correctly) |
| HighlightKudoCard integration | `src/components/kudos/highlight-kudo-card.tsx` | Integrated (passes `variant="highlight"`) |
| KudosDetailDialog integration | `src/components/kudos/kudos-detail-dialog.tsx` | Integrated (uses default variant `"feed"`) |
| Types | `src/types/kudos.ts` | Defined (`KudosHeart`, `HeartToggleResponse`, `heartToggleSchema`) |
| Icons | `src/components/ui/kudos-icons.tsx` | Implemented (`HeartIcon`, `HeartFilledIcon`) |

**Remaining work**:
1. Create API route: `src/app/api/kudos/[id]/heart/route.ts`
2. Create Supabase migration: `kudos_hearts` table + RLS policies + unique constraint
3. Write integration tests for the API route
4. Write component tests for `HeartButton`
5. (Improvement) Add `variant` prop to `Toast` component for error vs success styling (currently shows green CheckIcon for error messages)

---

## Notes

- The `HeartButton` component already handles all client-side logic (optimistic updates, debounce, animation, error handling, accessibility). The remaining work is primarily backend (API route + database).
- Heart count uses Vietnamese number formatting (1.000 instead of 1,000) via `Intl.NumberFormat("vi-VN")`.
- The heart toggle is a POST endpoint (not PUT/PATCH) because it's an idempotent toggle action -- the server determines whether to insert or delete based on current state.
- The `heart_count` should be computed server-side from `COUNT(*)` on `kudos_hearts` rather than maintaining a denormalized counter, to ensure accuracy and simplify the logic. This can be optimized later if performance requires it.

### Code Quality Notes (from review)

The following minor issues exist in the current `HeartButton` implementation (`heart-button.tsx`):

1. **Redundant `textColor` variable** (line 85-86): Both branches of the ternary return `"text-[#00101A]"`. Can be simplified to a constant.
2. **Unnecessary `Content-Type` header** (line 41): The fetch call sets `Content-Type: application/json` but sends no request body. Harmless but unnecessary.
3. **Missing touch target CSS** (spec vs code): The `min-w-[44px] min-h-[44px]` classes for mobile touch target compliance are specified in design-style.md but not in the current code. Should be added per constitution IV (44x44px touch targets).
4. **Debounce cleanup on unmount**: The `debounceRef` timeout is not cleaned up on component unmount. React 18+ handles `setState` on unmounted components as a no-op, but adding a cleanup `useEffect` would be best practice.
