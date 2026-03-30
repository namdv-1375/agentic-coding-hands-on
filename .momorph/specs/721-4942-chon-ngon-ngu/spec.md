# Feature Specification: Language Selection Dropdown (Chon Ngon Ngu)

**Frame ID**: `721:4942`
**Frame Name**: `Dropdown-ngon ngu`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-18
**Status**: Reviewed

---

## Overview

The Language Selection Dropdown allows users to switch the application interface language between Vietnamese (VN) and English (EN). It appears as a floating dropdown menu triggered from the language selector in the header navigation bar. The dropdown displays two options -- each with a country flag icon and a two-letter language code. The currently selected language is visually highlighted with a gold-tinted background. Selecting a language updates the application locale, closes the dropdown, and re-renders the UI in the chosen language.

This component is linked from the Login screen (`662:14387`) header language selector (`I662:14391;186:1601`) and is expected to be reused across all screens that include the shared header.

> **Existing Implementation**: A `LanguageSelector` component already exists at `src/components/layout/language-selector.tsx` with basic functionality (toggle, click-away, Escape key, ARIA attributes, locale cookie). However, its **dropdown styling does not match the Figma design** — it needs to be updated to use the correct colors (`#00070C` bg, `#998C5F` border, `rgba(255,234,158,0.2)` selected highlight), display short codes ("VN"/"EN") instead of full names, and match the compact dimensions from the design. The existing i18n system at `src/i18n/translations.ts` and flag icon components (`FlagVnIcon`, `FlagEnIcon`) should be reused.

![Frame Screenshot](./assets/frame.png)

---

## User Scenarios & Testing

### User Story 1 - Switch Language from Vietnamese to English (Priority: P1)

As a user viewing the application in Vietnamese, I want to switch to English so that I can read the interface in my preferred language.

**Why this priority**: Language switching is the core purpose of this component. Without it, non-Vietnamese speakers cannot use the application effectively.

**Independent Test**: Render the language dropdown with VN as the selected language, click the EN option, and verify the locale changes to English.

**Acceptance Scenarios**:

1. **Given** the dropdown is open and VN is currently selected, **When** the user clicks the EN option, **Then** the application locale changes to English, the dropdown closes, and the UI re-renders in English.
2. **Given** the dropdown is open and VN is currently selected, **When** the user clicks the EN option, **Then** the EN item becomes visually highlighted (gold-tinted background) and VN loses its highlight.
3. **Given** the language was switched to EN, **When** the page reloads, **Then** the selected language persists as EN (stored in cookie or URL path).

---

### User Story 2 - Open and Close the Language Dropdown (Priority: P1)

As a user, I want to open and close the language dropdown so that I can see and choose from the available languages.

**Why this priority**: The dropdown must be openable/closable for the language switch to function at all. This is a prerequisite for User Story 1.

**Independent Test**: Click the language trigger button in the header and verify the dropdown appears; click outside and verify it closes.

**Acceptance Scenarios**:

1. **Given** the dropdown is closed, **When** the user clicks the language selector trigger in the header, **Then** the dropdown opens with a smooth animation (150ms fade-in + translateY).
2. **Given** the dropdown is open, **When** the user clicks the language selector trigger again, **Then** the dropdown closes.
3. **Given** the dropdown is open, **When** the user clicks anywhere outside the dropdown, **Then** the dropdown closes.
4. **Given** the dropdown is open, **When** the user presses the Escape key, **Then** the dropdown closes and focus returns to the trigger button.

---

### User Story 3 - Reselect Current Language (Priority: P2)

As a user, I want to click the already-selected language without unexpected side effects.

**Why this priority**: Edge case handling to ensure robustness, but not core functionality.

**Independent Test**: Open the dropdown with VN selected, click VN again, verify the dropdown closes without any locale change or page reload.

**Acceptance Scenarios**:

1. **Given** the dropdown is open and VN is selected, **When** the user clicks the VN option, **Then** the dropdown closes without triggering a locale change or page reload.

---

### User Story 4 - Keyboard Navigation (Priority: P2)

As a keyboard user, I want to navigate the language dropdown using keyboard controls so that I can switch language without a mouse.

**Why this priority**: Accessibility requirement; important for compliance but not the primary interaction mode.

**Independent Test**: Focus the trigger, press Enter to open, use arrow keys to navigate, press Enter to select.

**Acceptance Scenarios**:

1. **Given** focus is on the language selector trigger, **When** the user presses Enter or Space, **Then** the dropdown opens.
2. **Given** the dropdown is open, **When** the user presses ArrowDown, **Then** focus moves to the next language option.
3. **Given** the dropdown is open, **When** the user presses ArrowUp, **Then** focus moves to the previous language option.
4. **Given** focus is on a language option, **When** the user presses Enter or Space, **Then** that language is selected and the dropdown closes.
5. **Given** the dropdown is open, **When** the user presses Tab, **Then** the dropdown closes and focus moves to the next focusable element.

---

### Edge Cases

- What happens when the user rapidly toggles the dropdown open/close? The animation should not stack or break.
- What happens if the locale cookie/path is invalid or missing? Default to Vietnamese (VN).
- What happens on a slow network when switching language? The UI should show a loading state or instant client-side switch (i18n strings should be bundled, not fetched).

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|-----------|---------|-------------|--------------|
| Dropdown Container | `525:11713` | Dark container with gold border, holds language options | Opens/closes on trigger click |
| Vietnamese Option (VN) | `I525:11713;362:6085` | Vietnam flag + "VN" label, gold highlight when selected | Click to select Vietnamese |
| English Option (EN) | `I525:11713;362:6128` | UK flag + "EN" label, transparent bg when unselected | Click to select English |
| Flag Icon (VN) | `I525:11713;362:6085;186:1821;186:1709` | 24x24px Vietnam flag icon | Decorative |
| Flag Icon (EN) | `I525:11713;362:6128;186:1903;186:1709` | 24x24px UK flag icon | Decorative |
| Language Label | `I525:11713;362:6085;186:1821;186:1439` | "VN" / "EN" text, Montserrat 16px bold white | Decorative |

### Navigation Flow

- **From**: Language selector trigger button in the shared header (Login screen: `I662:14391;186:1601`)
- **To**: Stays on the same screen; locale changes in-place
- **Triggers**: Click on the language selector trigger in the header opens/closes the dropdown

### Visual Requirements

- Responsive breakpoints: Mobile (< 768px), Tablet (768px-1023px), Desktop (>= 1024px)
- Animations/Transitions: 150ms ease-out for open/close (opacity + translateY); 150ms ease-in-out for hover background changes
- Accessibility: WCAG AA compliance; all items must be keyboard-navigable; focus indicators visible (2px solid #998C5F outline)
- See `design-style.md` for complete visual specifications

---

## Requirements

### Functional Requirements

- **FR-001**: System MUST display a dropdown with exactly two language options: Vietnamese (VN) and English (EN)
- **FR-002**: System MUST visually highlight the currently selected language with a gold-tinted background (`rgba(255, 234, 158, 0.2)`)
- **FR-003**: Users MUST be able to switch languages by clicking a language option in the dropdown
- **FR-004**: System MUST close the dropdown after a language is selected
- **FR-005**: System MUST close the dropdown when clicking outside of it (click-away behavior)
- **FR-006**: System MUST persist the selected language across page navigations and reloads (via cookie or URL path prefix)
- **FR-007**: System MUST update the application UI text to the selected language without a full page reload (client-side locale switch preferred)
- **FR-008**: System MUST display the correct country flag icon for each language option (Vietnam flag for VN, UK flag for EN)
- **FR-009**: System MUST default to Vietnamese (VN) when no language preference is stored

### Technical Requirements

- **TR-001**: Language switching MUST complete within 100ms perceived response time (i18n strings bundled client-side)
- **TR-002**: The dropdown component MUST be implemented as a Client Component (`"use client"`) since it requires interactivity
- **TR-003**: Language preference MUST be stored in a cookie accessible by the Next.js middleware for server-side locale routing
- **TR-004**: The component MUST use the existing i18n system at `src/i18n/translations.ts` (custom bundled translations with `Locale` type). Do NOT introduce `next-intl` or other third-party i18n libraries — per constitution: "Prefer platform/framework built-ins over third-party libraries"
- **TR-005**: Flag icons MUST reuse the existing SVG Icon Components at `src/components/ui/icons` (`FlagVnIcon`, `FlagEnIcon`)

### Key Entities

- **Locale**: Represents a supported language (`"vi"` or `"en"`), stored as a cookie and used for i18n routing
- **Language Option**: Display model containing `locale`, `label` (e.g., "VN"), and `flagComponent` reference

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| N/A | - | Language switching is handled client-side via cookies and i18n middleware | - |

No server API is required for this feature. Language preference is stored in a browser cookie and read by Next.js middleware for locale-based routing. All translation strings are bundled at build time.

---

## State Management

### Component State

| State | Type | Default | Description |
|-------|------|---------|-------------|
| `isOpen` | `boolean` | `false` | Whether the dropdown is currently visible |
| `selectedLocale` | `"vi" \| "en"` | `"vi"` | The currently active locale |

### State Transitions

```
[Closed] --click trigger--> [Open]
[Open]   --click option-->  [Closed] (locale updated)
[Open]   --click outside--> [Closed]
[Open]   --press Escape-->  [Closed]
[Open]   --click trigger--> [Closed]
```

### Locale Persistence

- **Write**: When a language is selected, update the `locale` cookie (existing implementation uses `document.cookie = 'locale=${value};path=/;max-age=...'`)
- **Read**: On mount, read the current locale from the cookie; the `locale` prop is passed from the parent layout
- **Middleware**: Next.js middleware reads the locale cookie for routing decisions

---

## Accessibility Requirements

- **A11Y-001**: The dropdown trigger MUST have `aria-haspopup="listbox"` and `aria-expanded` reflecting open/closed state
- **A11Y-002**: The dropdown container MUST have `role="listbox"` and `aria-label="Select language"`
- **A11Y-003**: Each language option MUST have `role="option"` and `aria-selected` reflecting its selection state
- **A11Y-004**: Keyboard navigation MUST be supported: Enter/Space to toggle, ArrowUp/ArrowDown to navigate options, Escape to close
- **A11Y-005**: Focus MUST be trapped within the dropdown when open and returned to the trigger when closed
- **A11Y-006**: All interactive elements MUST have visible focus indicators (outline: 2px solid #998C5F, outline-offset: 2px)
- **A11Y-007**: Color contrast MUST meet WCAG AA: white text (#FFFFFF) on #00070C background provides ratio > 18:1 (passes AAA)

---

## Success Criteria

### Measurable Outcomes

- **SC-001**: Language switch completes within 100ms (no perceptible delay)
- **SC-002**: Selected language persists across 100% of page navigations within the same session
- **SC-003**: All acceptance scenarios pass in automated tests (unit + integration)
- **SC-004**: Keyboard-only users can complete a language switch without a mouse
- **SC-005**: Component renders correctly on all three breakpoints (mobile, tablet, desktop)

---

## Out of Scope

- Adding support for more than two languages (VN and EN only for now)
- Language auto-detection based on browser settings (future enhancement)
- Per-user language preference stored server-side in the database
- Translation of user-generated content (only UI strings are translated)

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] Screen flow documented (`.momorph/SCREENFLOW.md`) — language dropdown is referenced
- [ ] Login screen spec (`.momorph/specs/662-14387-Login/`) — this dropdown is a sub-component of the Login header
- [x] i18n system configured (`src/i18n/translations.ts` with `Locale` type and bundled strings)
- [x] Translation files created for Vietnamese and English (both in `translations.ts`)
- [x] LanguageSelector component exists (`src/components/layout/language-selector.tsx`) — needs styling update
- [x] Flag icon components exist (`FlagVnIcon`, `FlagEnIcon` in `src/components/ui/icons`)

---

## Notes

- This frame (`721:4942`) represents the dropdown in its **open state with VN selected**. The closed state is represented by the language selector trigger in the header (see Login screen).
- The dropdown is a shared component used across multiple screens (Login, Homepage, Award Information, etc.) wherever the header is present.
- The component set in Figma (`563:8216`) may contain additional variants not visible in this single frame. Check the component set for collapsed/closed states if available.
- Per the SCREENFLOW, clicking the language selector (A.2) on the Login screen opens this dropdown (`721:4942`).
