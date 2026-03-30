# Tasks: Language Selection Dropdown Styling Update

**Frame**: `721-4942-chon-ngon-ngu`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3, US4)
- **|**: File path affected by this task

---

## Phase 1: Setup (Asset Verification)

**Purpose**: Confirm existing assets are ready — no code changes needed

- [x] T001 Verify `FlagVnIcon` and `FlagEnIcon` exist and render correctly | src/components/ui/icons.tsx
- [x] T002 Verify `Locale` type and `LOCALE_LABELS` map are available | src/i18n/translations.ts, src/components/layout/language-selector.tsx

**Checkpoint**: All assets verified — proceed to tests

---

## Phase 2: Foundation — Update Tests (TDD RED)

**Purpose**: Update and add tests that will FAIL against current implementation. These tests define the target behavior.

**⚠️ CRITICAL**: All tests in this phase MUST fail before proceeding to Phase 3.

### Test Updates (US1 — Switch Language)

- [x] T003 [US1] Update test "selects a language and calls onLocaleChange" — change option finder from `name: /english/i` to match short code "EN" text content | src/components/layout/__tests__/language-selector.test.tsx
- [x] T004 [US1] Update test "has correct aria attributes" — change `name: /tiếng việt/i` to match short code "VN" for `aria-selected` check | src/components/layout/__tests__/language-selector.test.tsx
- [x] T005 [US1] Add test: dropdown items display short codes ("VN", "EN") not full names ("Tiếng Việt", "English") | src/components/layout/__tests__/language-selector.test.tsx
- [x] T006 [US1] Add test: selected item has gold-tinted background class `bg-[rgba(255,234,158,0.2)]` | src/components/layout/__tests__/language-selector.test.tsx

### Test Additions (US3 — Reselect Current Language)

- [x] T007 [US3] Add test: clicking already-selected locale closes dropdown without calling `onLocaleChange` | src/components/layout/__tests__/language-selector.test.tsx

### Test Additions (US4 — Keyboard Navigation)

- [x] T008 [US4] Add test: ArrowDown moves focus to next option (wrap from last to first) | src/components/layout/__tests__/language-selector.test.tsx
- [x] T009 [US4] Add test: ArrowUp moves focus to previous option (wrap from first to last) | src/components/layout/__tests__/language-selector.test.tsx
- [x] T010 [US4] Add test: Enter/Space on focused option selects it and closes dropdown | src/components/layout/__tests__/language-selector.test.tsx
- [x] T011 [US4] Add test: Tab closes dropdown | src/components/layout/__tests__/language-selector.test.tsx
- [x] T012 [US4] Add test: opening dropdown focuses the currently selected option | src/components/layout/__tests__/language-selector.test.tsx

**Checkpoint**: All new/updated tests fail (RED). Existing unmodified tests still pass.

---

## Phase 3: User Story 1 — Switch Language (Priority: P1) 🎯 MVP

**Goal**: Update dropdown styling to match Figma design — correct colors, labels, spacing, dimensions.

**Independent Test**: Open dropdown, verify VN/EN labels visible, gold border, dark bg, selected item highlighted with gold tint. Click EN, verify `onLocaleChange("en")` called.

### Implementation (US1)

- [x] T013 [US1] Change LANGUAGES array labels from full names to short codes: `"Tiếng Việt"` → `"VN"`, `"English"` → `"EN"` | src/components/layout/language-selector.tsx
- [x] T014 [US1] Update dropdown container (`<ul>`) classes: remove `min-w-[160px]` and `backdrop-blur-[12px]`; change `bg-[#0B0F12]/95` → `bg-[#00070C]`, `border-[#2E3940]` → `border-[#998C5F]`, `py-1` → `p-1.5`, `z-50` → `z-60` | src/components/layout/language-selector.tsx
- [x] T015 [US1] Update dropdown item (`<li>`) classes: change `px-4 py-3` → `p-4`, `gap-2` → `gap-1`, add `h-14`; selected state `bg-white/5` → `bg-[rgba(255,234,158,0.2)] rounded-sm`; hover `hover:bg-white/10` → `hover:bg-[rgba(255,234,158,0.3)]` for selected, `hover:bg-[rgba(255,255,255,0.1)]` for unselected | src/components/layout/language-selector.tsx
- [x] T016 [US1] Update label text (`<span>`) classes: `text-sm` → `text-base`, add `leading-6` (24px line-height) | src/components/layout/language-selector.tsx

**Checkpoint**: Tests T003–T006 pass (GREEN). Dropdown visually matches Figma. Run `yarn vitest src/components/layout/__tests__/language-selector.test.tsx` to verify.

---

## Phase 4: User Story 3 — Reselect Current Language (Priority: P2)

**Goal**: Clicking the already-selected language closes dropdown without triggering locale change or cookie write.

**Independent Test**: Open dropdown with VN selected, click VN, verify dropdown closes and `onLocaleChange` is NOT called.

### Implementation (US3)

- [x] T017 [US3] Add early return guard in `handleSelect`: `if (value === locale) { setIsOpen(false); return; }` — skip cookie write and callback | src/components/layout/language-selector.tsx

**Checkpoint**: Test T007 passes (GREEN).

---

## Phase 5: User Story 4 — Keyboard Navigation (Priority: P2)

**Goal**: Enable ArrowUp/ArrowDown navigation, Enter/Space selection, Tab close, and focus management.

**Independent Test**: Focus trigger, press Enter to open, ArrowDown to move to EN, Enter to select, verify locale changes.

### Implementation (US4)

- [x] T018 [US4] Add `tabIndex={0}` to each `<li role="option">` for focusability | src/components/layout/language-selector.tsx
- [x] T019 [US4] Extend `handleKeyDown` to handle ArrowDown (focus next, wrap), ArrowUp (focus previous, wrap), Enter/Space (select focused option), Tab (close dropdown) on the `<ul>` listbox | src/components/layout/language-selector.tsx
- [x] T020 [US4] Add focus management: when dropdown opens, auto-focus the currently selected option using `useEffect` + `querySelectorAll('[role="option"]')` or refs | src/components/layout/language-selector.tsx

**Checkpoint**: Tests T008–T012 pass (GREEN). Full keyboard navigation works.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Refinements affecting multiple stories

- [x] T021 [P] Add focus-visible outlines to all interactive elements: `focus-visible:outline-2 focus-visible:outline-[#998C5F] focus-visible:outline-offset-2` | src/components/layout/language-selector.tsx
- [x] T022 [P] Verify hover transitions work smoothly (150ms ease-in-out on background-color) — add `transition-colors duration-150` if missing | src/components/layout/language-selector.tsx
- [x] T023 Verify dropdown positioning on all breakpoints (mobile < 768px, tablet 768-1023px, desktop ≥ 1024px) — visual check, no code change expected | src/components/layout/language-selector.tsx
- [x] T024 Run full test suite `yarn vitest src/components/layout/__tests__/language-selector.test.tsx` and verify all tests pass | src/components/layout/__tests__/language-selector.test.tsx

**Checkpoint**: All tests green. Component visually matches Figma on all breakpoints.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — verification only
- **Phase 2 (Tests RED)**: Depends on Phase 1 — write failing tests
- **Phase 3 (US1 MVP)**: Depends on Phase 2 — make styling tests pass
- **Phase 4 (US3)**: Depends on Phase 3 — add reselect guard
- **Phase 5 (US4)**: Depends on Phase 3 — add keyboard navigation
- **Phase 6 (Polish)**: Depends on Phases 3–5

### Within Each Phase

- Tests MUST be written and FAIL before implementation (TDD)
- All phase tests run after implementation to confirm GREEN
- Story complete before moving to next priority

### Parallel Opportunities

- **Phase 4 (US3) and Phase 5 (US4)** can run in parallel — they modify different parts of `handleSelect` vs `handleKeyDown`
- **Phase 6** tasks T021 and T022 can run in parallel (different style concerns)

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (verify + write tests)
2. Complete Phase 3 (US1: styling update) — **this is the MVP**
3. **STOP and VALIDATE**: Visual check against Figma, run tests
4. Proceed to Phase 4–5 (US3 + US4: behavior additions)
5. Polish in Phase 6

### Summary

| Phase | Tasks | Focus |
|-------|-------|-------|
| Phase 1 | T001–T002 | Asset verification |
| Phase 2 | T003–T012 | Write failing tests (RED) |
| Phase 3 | T013–T016 | Styling update MVP (GREEN) |
| Phase 4 | T017 | Reselect guard |
| Phase 5 | T018–T020 | Keyboard navigation |
| Phase 6 | T021–T024 | Polish |

---

## Notes

- **Total tasks**: 24
- **Per user story**: US1 = 8 tasks (4 tests + 4 impl), US3 = 2 tasks (1 test + 1 impl), US4 = 8 tasks (5 tests + 3 impl), Polish = 4 tasks, Setup = 2 tasks
- **Only 2 files modified**: `language-selector.tsx` and `language-selector.test.tsx`
- Commit after each phase or logical group
- Run tests before moving to next phase
- Mark tasks complete as you go: `[x]`
