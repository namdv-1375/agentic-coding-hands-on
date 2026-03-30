# Implementation Plan: Language Selection Dropdown Styling Update

**Frame**: `721:4942-Dropdown-ngon ngu`
**Date**: 2026-03-18
**Spec**: `specs/721-4942-chon-ngon-ngu/spec.md`

---

## Summary

Update the existing `LanguageSelector` component's dropdown styling to match the Figma design. The component already works (toggle, click-away, Escape, ARIA, cookie persistence). The changes are: correct colors (dark bg, gold border, gold-tinted selection highlight), short labels ("VN"/"EN") instead of full names in dropdown items, compact dimensions, and adding keyboard arrow navigation. No new dependencies or files are needed beyond updating the existing component and its tests.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15.x (App Router)
**Primary Dependencies**: React 19.x, Tailwind CSS 4.x (existing)
**Database**: N/A (locale stored in browser cookie)
**Testing**: Vitest + @testing-library/react (existing)
**State Management**: Local component state (`useState`)
**API Style**: N/A (client-side only)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] **Clean Code (I)**: Styling update only; component stays under 300 lines, functions under 50 lines
- [x] **Organized Source Structure (II)**: No new files outside existing structure; component stays at `src/components/layout/language-selector.tsx`
- [x] **Test-First / TDD (III)**: Tests updated first (RED), then implementation (GREEN), then refactor
- [x] **Responsive Design (IV)**: Dropdown is small enough for all breakpoints; touch targets already 56px height (exceeds 44px minimum)
- [x] **Security (V)**: No security-relevant changes; cookie handling unchanged
- [x] **Best Practices (VI)**: Already a Client Component (`"use client"`); no new dependencies; TypeScript strict
- [x] **Simplicity / YAGNI (VII)**: Minimal changes scoped to what Figma requires

**Violations**: None.

---

## Architecture Decisions

### Component Structure

No architectural changes. The existing pattern is preserved:

- `LanguageSelector` is a Client Component receiving `locale` and `onLocaleChange` props
- Used as a child of `Header` in both `LoginPageClient` and `AuthenticatedHeader`
- Locale cookie is set on selection; parent components manage locale state via `useState` + `useRouter`

### Styling Strategy

- Replace hardcoded Tailwind classes on the dropdown `<ul>` and `<li>` elements
- Use Tailwind arbitrary values for design tokens (e.g., `bg-[#00070C]`, `border-[#998C5F]`)
- No CSS modules or custom CSS needed

### What Changes

1. **Dropdown container** (`<ul>`): bg, border color, padding, z-index, remove min-width, remove backdrop-blur
2. **Dropdown items** (`<li>`): labels change from full names to short codes, padding, selected bg color, hover states
3. **Reselect guard**: `handleSelect` skips cookie write + callback when clicking already-selected locale (US3)
4. **Keyboard navigation**: Add ArrowUp/ArrowDown handling + focus management on option elements (US4)
5. **Tests**: Update assertions for new labels and add keyboard navigation + reselect tests

### What Does NOT Change

- Trigger button styling (already matches design)
- Component API (`locale`, `onLocaleChange` props)
- Cookie persistence mechanism
- Click-away and Escape key behavior
- ARIA attributes structure
- Flag icon components

---

## Project Structure

### Files to MODIFY

```text
src/components/layout/__tests__/language-selector.test.tsx   # Update tests first (TDD RED)
src/components/layout/language-selector.tsx                    # Update styling + keyboard nav (TDD GREEN)
```

### Files to CREATE

None.

### Files for REFERENCE ONLY (do not modify)

```text
src/components/ui/icons.tsx                     # FlagVnIcon, FlagEnIcon (reuse as-is)
src/i18n/translations.ts                        # Locale type (reuse as-is)
src/components/login/login-page-client.tsx       # Consumer of LanguageSelector
src/components/homepage/authenticated-header.tsx # Consumer of LanguageSelector
src/middleware.ts                                # Reads locale cookie (no changes needed)
```

---

## Implementation Strategy

### Phase 0: Asset Verification

Confirm existing assets are ready (no work needed, just verification):

- [x] `FlagVnIcon` exists at `src/components/ui/icons.tsx` (line 52)
- [x] `FlagEnIcon` exists at `src/components/ui/icons.tsx` (line 70)
- [x] `Locale` type exists at `src/i18n/translations.ts` (line 1)
- [x] `LOCALE_LABELS` map already defined in component (line 21): `{ vi: "VN", en: "EN" }`

### Phase 1: Update Tests (RED)

Update `src/components/layout/__tests__/language-selector.test.tsx`:

1. **Fix label assertion**: The test on line 45 looks for `name: /english/i` which matches the full label "English". After the change, dropdown items will show "EN"/"VN" as short codes. Update the test to find options by their short code text content instead.
2. **Fix aria-selected test**: Line 63 looks for `name: /tiếng việt/i`. Update to match the new short label.
3. **Add keyboard navigation tests**:
   - ArrowDown moves focus to next option
   - ArrowUp moves focus to previous option
   - Enter on focused option selects it
   - Tab closes dropdown
4. **Add focus management test**: Opening dropdown focuses the selected option.

All new/updated tests should FAIL against the current implementation.

### Phase 2: Update Dropdown Styling (GREEN)

Update `src/components/layout/language-selector.tsx`:

1. **LANGUAGES array** (line 16-19): Change `label` from full names to short codes:
   - `"Tiếng Việt"` -> `"VN"`
   - `"English"` -> `"EN"`

2. **Dropdown container** (`<ul>`, line 87-94): Replace classes:
   - `min-w-[160px]` -> remove (content-driven width)
   - `bg-[#0B0F12]/95 backdrop-blur-[12px]` -> `bg-[#00070C]`
   - `border-[#2E3940]` -> `border-[#998C5F]`
   - `py-1` -> `p-1.5`
   - Keep: `absolute right-0 top-full mt-1 rounded-lg`; update `z-50` → `z-60`
   - Keep: transition classes

3. **Dropdown items** (`<li>`, line 96-113): Replace classes:
   - `px-4 py-3` -> `p-4`
   - `gap-2` -> `gap-1`
   - `hover:bg-white/10` -> `hover:bg-[rgba(255,234,158,0.3)]`
   - Selected: `bg-white/5` -> `bg-[rgba(255,234,158,0.2)]` with `rounded-sm`
   - Unselected hover: `hover:bg-[rgba(255,255,255,0.1)]`
   - Add `rounded` for inner button styling
   - Add `h-14` for 56px height
   - Add `tabIndex={0}` for keyboard focus

4. **Label text** (`<span>`, line 106-110):
   - `text-sm` -> `text-base` (16px)
   - Add `leading-6` (24px line-height)
   - Keep: `font-bold text-white tracking-[0.15px] font-[family-name:var(--font-montserrat)]`

5. **Reselect guard** in `handleSelect`: Add early return when clicking the already-selected locale — skip cookie write and `onLocaleChange` callback, just close the dropdown:
   ```ts
   if (value === locale) { setIsOpen(false); return; }
   ```

6. **z-index**: Update `z-50` to `z-60` per design-style.md.

### Phase 3: Keyboard Navigation & Focus Management

This phase adds behavior, not just styling:

- Add `useRef` for option elements (or use `querySelectorAll('[role="option"]')`)
- Extend `handleKeyDown` on the `<ul>` listbox:
  - ArrowDown: focus next option (wrap to first)
  - ArrowUp: focus previous option (wrap to last)
  - Enter/Space on focused option: select it
  - Tab: close dropdown
- **Focus on open**: When dropdown opens, focus the currently selected option using refs
- **Focus on close**: Escape returns focus to trigger button (already works since conditional render removes dropdown)
- Add `tabIndex={0}` to each `<li role="option">` for focusability

### Phase 4: Polish

- Verify open/close animation (150ms ease-out opacity + translateY) still works correctly
- Verify hover transitions (150ms ease-in-out on bg color)
- Add focus-visible outline: `focus-visible:outline-2 focus-visible:outline-[#998C5F] focus-visible:outline-offset-2`
- Test rapid toggle doesn't break animation
- Verify dropdown positioning on all breakpoints (mobile/tablet/desktop)

---

## Testing Strategy

### Unit Tests (Vitest + Testing Library)

**File**: `src/components/layout/__tests__/language-selector.test.tsx`

| Test | Status | Phase |
|------|--------|-------|
| Renders trigger with current locale label ("VN") | Exists, passes | -- |
| Opens dropdown on trigger click | Exists, passes | -- |
| Closes on Escape key | Exists, passes | -- |
| Selects language and calls onLocaleChange | Needs label update | Phase 1 |
| ARIA attributes on dropdown and options | Needs label update | Phase 1 |
| Dropdown uses gold border and dark bg classes | New test | Phase 1 |
| Selected item has gold-tinted background | New test | Phase 1 |
| Items show short codes ("VN", "EN") not full names | New test | Phase 1 |
| ArrowDown moves focus to next option | New test | Phase 1 |
| ArrowUp moves focus to previous option | New test | Phase 1 |
| Enter on focused option selects it | New test | Phase 1 |
| Tab closes dropdown | New test | Phase 1 |
| Clicking already-selected language closes dropdown without locale change | New test | Phase 1 |
| Focus moves to selected option when dropdown opens | New test | Phase 1 |

### What NOT to Test

- Cookie persistence (already tested, not changing)
- Click-away behavior (already tested, not changing)
- Flag icon rendering internals (tested in icon component)
- Middleware locale routing (separate concern)

### Test Environment

- **Framework**: Vitest + @testing-library/react + jsdom
- **Mocking**: `document.cookie` (already mocked in beforeEach)
- **Run command**: `yarn vitest src/components/layout/__tests__/language-selector.test.tsx`

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Styling change breaks existing layout | Low | Low | Visual check after changes; dropdown is absolutely positioned and self-contained |
| Test label changes break other tests | Low | Low | Only `language-selector.test.tsx` tests this component directly |
| Keyboard navigation adds complexity | Low | Medium | Keep implementation simple using DOM focus management; function stays under 50 lines |
| Tailwind arbitrary values don't match Figma exactly | Low | Low | Use exact hex/rgba values from design-style.md |

### Estimated Complexity

- **Frontend**: Low (styling class replacements + small keyboard handler)
- **Backend**: None
- **Testing**: Low (update existing + add ~6 new test cases)

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed
- [x] `spec.md` reviewed
- [x] `design-style.md` reviewed (exact tokens extracted)
- [x] Existing component code reviewed
- [x] Existing test code reviewed
- [x] Consumer components reviewed (LoginPageClient, AuthenticatedHeader)

### External Dependencies

None. All assets (icons, i18n, types) already exist in the codebase.

---

## Open Questions

1. **Backdrop blur**: Current code has `backdrop-blur-[12px]` which is not in Figma. Remove it for spec compliance, or keep as a UX enhancement? **Recommendation**: Remove to match Figma exactly.
2. **Drop shadow**: design-style.md lists a predicted shadow (`0 4px 12px rgba(0,0,0,0.3)`) that wasn't confirmed in Figma. **Recommendation**: Skip unless visual testing reveals it's needed.
3. **Animation on first render**: Current code uses conditional rendering (`{isOpen && ...}`) which doesn't animate on open (the element appears instantly). To get the 150ms fade-in, consider switching to CSS opacity/pointer-events toggle instead of conditional mount. **Recommendation**: Address in Phase 4 if time permits; not a blocker.

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Begin** Phase 1: Update tests (RED)
3. **Proceed** through phases sequentially
