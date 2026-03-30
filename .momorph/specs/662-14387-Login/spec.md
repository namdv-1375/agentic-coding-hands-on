# Feature Specification: Login

**Frame ID**: `662:14387`
**Frame Name**: `Login`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-10
**Status**: Draft

---

## Overview

Login screen for the Sun Annual Awards (SAA) 2025 application. The screen provides a single Google OAuth login method with a hero visual featuring the "ROOT FURTHER" branding. It includes a header with logo and language selector, a hero section with key visual and CTA, and a footer with copyright. Authentication is handled via Supabase Auth with Google provider.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Google Login (Priority: P1)

**As a** Sun* employee
**I want to** log in using my Google account
**So that** I can access the SAA 2025 platform

**Why this priority**: Login is the gateway to the entire application. Without authentication, no other features are accessible.

**Independent Test**: Navigate to `/login`, click "LOGIN With Google" button, complete Google OAuth flow, verify redirect to the authenticated home page.

**Acceptance Scenarios**:

1. **Given** the user is on the Login page and not authenticated, **When** the user clicks "LOGIN With Google", **Then** the system initiates the Google OAuth flow via Supabase Auth
2. **Given** the Google OAuth flow completes successfully, **When** Supabase returns the user session, **Then** the user is redirected to the protected home page with an active session cookie
3. **Given** the Google OAuth flow fails (user cancels or error occurs), **When** the flow returns to the Login page, **Then** an error message is displayed and the user can retry
4. **Given** the user is already authenticated with a valid session, **When** they navigate to `/login`, **Then** they are automatically redirected to the protected home page

---

### User Story 2 - Language Switching (Priority: P2)

**As a** user
**I want to** switch the interface language (VN/EN)
**So that** I can use the application in my preferred language

**Why this priority**: Important for user experience but not blocking for core login functionality.

**Independent Test**: Click the "VN" language selector in the header, verify a dropdown appears with language options, select a language, verify the UI updates.

**Acceptance Scenarios**:

1. **Given** the user is on the Login page with default language VN, **When** the user clicks the language selector (VN + chevron), **Then** a dropdown menu appears showing available languages: Vietnamese (VN) and English (EN)
2. **Given** the language dropdown is open, **When** the user selects EN, **Then** the dropdown closes, the selector label updates to "EN" with a corresponding flag, and all page text updates to English (hero text, button label, footer)
3. **Given** the language dropdown is open, **When** the user clicks outside the dropdown or presses Escape, **Then** the dropdown closes without changing the language
4. **Given** the user has previously selected EN, **When** they revisit `/login`, **Then** the page loads in English (language preference persisted via cookie or URL parameter)

---

### Edge Cases

1. **Given** Google OAuth returns an error (e.g., account not in allowed domain), **When** the callback redirects to `/login?error=access_denied`, **Then** the system displays an error toast/banner above the Login button with the message "Login failed. Please try again." and the button returns to its default state
2. **Given** a network interruption occurs during the OAuth flow, **When** the browser cannot complete the redirect, **Then** the user remains on the Google consent page or is returned to `/login` with an error parameter; the Login button resets to default state
3. **Given** the user has cookies disabled, **When** they attempt to log in, **Then** the session cannot be stored and the user is shown a message indicating cookies are required
4. **Given** an unauthenticated user navigates directly to a protected route (e.g., `/dashboard`), **When** the middleware detects no valid session, **Then** the user is redirected to `/login` with a `redirectTo` query parameter preserving the original URL
5. **Given** the user completes login with a `redirectTo` parameter present, **When** the OAuth callback succeeds, **Then** the user is redirected to the originally requested URL instead of the default home page

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|-----------|---------|-------------|--------------|
| A_Header | `662:14391` | Top navigation bar with logo and language selector | Fixed position, semi-transparent background |
| A.1_Logo | `I662:14391;186:2166` | Sun Annual Awards 2025 logo (top-left) | Non-interactive |
| A.2_Language | `I662:14391;186:1601` | Language selector showing "VN" with flag and chevron | Click opens dropdown |
| B_Hero | `662:14393` | Hero section with key visual and login CTA | Contains interactive login button |
| B.1_Key Visual | `662:14395` | "ROOT FURTHER" logo/image | Non-interactive, decorative |
| B.2_Content | `662:14753` | Descriptive text inviting user to login | Non-interactive |
| B.3_Login Button | `662:14425` | "LOGIN With Google" button with Google icon | Click triggers OAuth flow |
| C_Keyvisual | `662:14388` | Full-screen background artwork | Non-interactive, decorative |
| D_Footer | `662:14447` | Copyright text at bottom | Non-interactive |

### Navigation Flow

- **From**: Direct URL or redirect from protected routes
- **To**: Protected home page (after successful login), Language dropdown (on selector click)
- **Triggers**: "LOGIN With Google" button click initiates Google OAuth; successful auth redirects to home

### Visual Requirements

- Responsive breakpoints: mobile (< 768px), tablet (768px-1024px), desktop (> 1024px)
- Animations/Transitions: Button hover effect (subtle elevation/shadow), loading spinner on button during OAuth
- Accessibility: WCAG AA compliance; sufficient color contrast for text over dark background
- See `design-style.md` for all visual specifications

### Accessibility Requirements

| Element | Requirement |
|---------|-------------|
| Login Button | `aria-label="Login with Google"`, `role="button"`, show `aria-busy="true"` during loading |
| Language Selector | `aria-haspopup="listbox"`, `aria-expanded="true/false"`, `aria-label="Select language"` |
| Language Dropdown | `role="listbox"`, each option `role="option"`, `aria-selected` on current |
| Key Visual Image | `alt="ROOT FURTHER - Sun Annual Awards 2025"` |
| Logo Image | `alt="Sun Annual Awards 2025"` |
| Background Image | `alt=""` (decorative), `aria-hidden="true"` |
| Error Message | `role="alert"`, `aria-live="assertive"` for screen reader announcement |
| Keyboard Navigation | Tab order: Logo (skip) -> Language Selector -> Login Button. Enter/Space activates buttons. Escape closes dropdown |

### Error UI Specification

- **Location**: Error message appears between B.2_Content and B.3_Login Button
- **Trigger**: OAuth callback returns with `error` query parameter
- **Display**: Inline text with error icon, red color (#EF4444) on semi-transparent dark background
- **Content**: "Dang nhap that bai. Vui long thu lai." (VN) / "Login failed. Please try again." (EN)
- **Behavior**: Dismissible after 10 seconds or on user click; disappears when user clicks Login again

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide Google OAuth login via Supabase Auth
- **FR-002**: System MUST redirect authenticated users away from the Login page to the home page
- **FR-003**: System MUST display a loading state on the Login button while the OAuth flow is in progress
- **FR-004**: System MUST handle OAuth errors gracefully and display an error message to the user
- **FR-005**: System MUST store the authentication session via `@supabase/ssr` cookies (per constitution V)
- **FR-006**: System MUST support language switching between Vietnamese (VN) and English (EN)
- **FR-007**: System MUST redirect unauthenticated users from protected routes to this Login page

### Technical Requirements

- **TR-001**: OAuth callback MUST complete within 5 seconds under normal network conditions
- **TR-002**: Authentication MUST use Supabase Auth with Google provider; no custom auth implementation
- **TR-003**: Login page MUST be a Server Component; the Login button MUST be a Client Component (for click handler)
- **TR-004**: All server-side auth logic MUST be compatible with Cloudflare Workers runtime
- **TR-005**: Background image and key visual MUST be optimized (WebP/AVIF) and lazy-loaded

### Key Entities *(if feature involves data)*

- **User Session**: Supabase session containing user ID, email, access token, refresh token
- **User Profile**: email, display name, avatar URL (from Google)

---

## State Management

### Local Component State (LoginButton - Client Component)

| State | Type | Default | Description |
|-------|------|---------|-------------|
| `isLoading` | `boolean` | `false` | True while OAuth flow is in progress (button click -> redirect) |
| `error` | `string \| null` | `null` | Error message from OAuth callback (parsed from URL `?error=`) |

### Local Component State (LanguageSelector - Client Component)

| State | Type | Default | Description |
|-------|------|---------|-------------|
| `isOpen` | `boolean` | `false` | Whether the language dropdown is open |
| `locale` | `'vi' \| 'en'` | `'vi'` | Current selected language |

### Global State

No global state required. Authentication session is managed server-side via Supabase cookies. Language preference is persisted via cookie (`locale`).

### URL State

| Parameter | Type | Description |
|-----------|------|-------------|
| `error` | `string` | OAuth error code returned from callback (e.g., `access_denied`) |
| `redirectTo` | `string` | Original protected URL the user was trying to access |

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| `/api/auth/callback` | GET | Handle OAuth callback from Google, exchange code for session | New (predicted) |
| Supabase `signInWithOAuth()` | Client-side | Initiate Google OAuth redirect (no custom API route needed) | Exists |
| Supabase Auth (external) | - | Google OAuth provider | Exists |

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users MUST be able to complete Google login within 3 clicks (button click -> Google consent -> redirect)
- **SC-002**: Login page MUST load within 2 seconds on 3G connection (LCP < 2s)
- **SC-003**: OAuth error rate MUST be below 1% (excluding user-initiated cancellations)

---

## Out of Scope

- Email/password login
- Magic link login
- Account registration (handled by Google OAuth automatically)
- User profile editing
- "Remember me" functionality (session persistence is handled by Supabase default behavior)

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/API.yml`)
- [ ] Database design completed (`.momorph/database.sql`)
- [x] Screen flow documented (`.momorph/SCREENFLOW.md`)

---

## Notes

- The design shows Vietnamese ("VN") as the default language with the Vietnam flag icon
- The "ROOT FURTHER" is an image/logo, not text - it should be rendered as an `<Image>` component with proper alt text
- The background is a dark theme (#00101A) with a gradient overlay on the key visual artwork
- The Login button uses a warm yellow (#FFEA9E) which provides strong contrast against the dark background
- Google OAuth is already enabled in the Supabase project (per commit `e6aa852`)
