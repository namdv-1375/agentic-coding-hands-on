# Feature Specification: Homepage

**Frame ID**: `2167:9026`
**Frame Name**: `Homepage SAA`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-12
**Status**: Draft

---

## Overview

Homepage for the Sun Annual Awards (SAA) 2025 application. The page serves as the main landing screen after authentication. It features a hero section with "ROOT FURTHER" branding and a countdown timer to the event, a content section describing the event's mission, an awards system grid showcasing 6 award categories, a Sun* Kudos promotional section, and full navigation via header/footer. The header includes navigation links, notification bell, language selector, and user profile menu.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Homepage & Countdown (Priority: P1)

**As a** Sun* employee
**I want to** see the homepage with event countdown and key information
**So that** I know when the SAA 2025 event will take place and understand the "Root Further" theme

**Why this priority**: The homepage is the primary landing page after login. Countdown and event info are the core reason users visit.

**Independent Test**: Navigate to `/` after login, verify hero section with "ROOT FURTHER" title, "Comming soon" label, countdown timer counting down to event date, event time/location info, and CTA buttons.

**Acceptance Scenarios**:

1. **Given** the user is authenticated, **When** they navigate to `/`, **Then** the homepage displays the hero section with "ROOT FURTHER" title, a "Comming soon" label above the countdown, a live countdown timer (Days/Hours/Minutes), event date/location, and two CTA buttons ("ABOUT AWARDS" and "ABOUT KUDOS")
2. **Given** the countdown timer is running, **When** time passes, **Then** the Days/Hours/Minutes values update in real-time (every minute), always displaying 2 digits with zero-padding
3. **Given** the event date has passed, **When** the user visits the homepage, **Then** the countdown shows "00" for all values and the "Comming soon" label is hidden
4. **Given** the event date is configurable, **When** the environment variable for event datetime changes, **Then** the countdown reflects the new target date (ISO-8601 format)
5. **Given** the user clicks "ABOUT AWARDS", **When** the button is clicked, **Then** the user navigates to the Awards Information page
6. **Given** the user clicks "ABOUT KUDOS", **When** the button is clicked, **Then** the user navigates to the Sun* Kudos page
7. **Given** the homepage loads, **When** the hero section renders, **Then** the "ROOT FURTHER" decorative title is displayed as a large image/text element above the countdown area

---

### User Story 2 - Browse Award Categories (Priority: P2)

**As a** Sun* employee
**I want to** browse the award categories on the homepage
**So that** I can learn about each award and navigate to detailed information

**Why this priority**: Award categories are the core content of the SAA platform. Users need to understand and navigate to specific awards.

**Independent Test**: Scroll to the awards section, verify 6 award cards are displayed in a 3-column grid, each with image, title, description, and "Chi tiết" link. Click any card to verify navigation.

**Acceptance Scenarios**:

1. **Given** the user is on the homepage, **When** they scroll to the awards section, **Then** they see a section header ("Sun* annual awards 2025" / "Hệ thống giải thưởng") followed by 6 award cards in a 3-column grid (desktop)
2. **Given** the 6 award categories are displayed (Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP (Most Valuable Player)), **When** the user hovers over a card, **Then** the card shows a subtle elevation/glow effect
3. **Given** the user clicks on a card's image, title, or "Chi tiết" link, **When** the click event fires, **Then** the user is navigated to `/awards-information#[award-slug]` where the browser auto-scrolls to the relevant award section
4. **Given** the user is on a mobile device, **When** the awards section renders, **Then** the grid displays 2 columns instead of 3
5. **Given** an award description exceeds 2 lines, **When** it renders, **Then** the text is truncated with ellipsis (...)

---

### User Story 3 - View Sun* Kudos Section (Priority: P3)

**As a** Sun* employee
**I want to** learn about the Sun* Kudos recognition program
**So that** I can understand and participate in peer recognition

**Why this priority**: Kudos is a new feature for SAA 2025 and is a secondary call-to-action.

**Independent Test**: Scroll to the Sun* Kudos section, verify promotional content and "Chi tiết" button navigates to Sun* Kudos page.

**Acceptance Scenarios**:

1. **Given** the user is on the homepage, **When** they scroll to the Sun* Kudos section, **Then** they see the "Phong trào ghi nhận" label, "ĐIỂM MỚI CỦA SAA 2025" subtitle, "Sun* Kudos" title, description text, a "Chi tiết" button, and the KUDOS illustration on the right
2. **Given** the user clicks "Chi tiết" in the Kudos section, **When** the button is clicked, **Then** the user navigates to the Sun* Kudos page

---

### User Story 4 - Header Navigation (Priority: P1)

**As a** Sun* employee
**I want to** navigate between pages using the header
**So that** I can access different sections of the SAA platform

**Why this priority**: Navigation is essential for accessing all parts of the application.

**Independent Test**: Verify header shows logo, nav links (About SAA 2025, Awards Information, Sun* Kudos), notification bell, language selector, and user profile icon. Click each to verify navigation.

**Acceptance Scenarios**:

1. **Given** the user is on the homepage, **When** the header renders, **Then** it displays: logo (left), navigation links (center-left), and controls (notification bell, language selector "VN", user avatar) on the right
2. **Given** the current page is "About SAA 2025", **When** the header renders, **Then** the "About SAA 2025" link is highlighted with yellow text (#FFEA9E), underline, and text-shadow glow
3. **Given** the user hovers over a nav link, **When** the hover state activates, **Then** the link shows a highlight background
4. **Given** the user clicks the logo, **When** the click event fires, **Then** the page scrolls to the top (if on homepage) or navigates to the homepage
5. **Given** the user clicks the notification bell, **When** the click event fires, **Then** the notification panel opens; a red badge (8px) is visible when there are unread notifications
6. **Given** the user clicks the user avatar, **When** the click event fires, **Then** a profile dropdown opens with options: Profile, Sign out, and Admin Dashboard (for admin role)

---

### User Story 5 - Widget Button (Priority: P3)

**As a** Sun* employee
**I want to** access quick actions via a floating widget button
**So that** I can quickly perform common actions without navigating away

**Why this priority**: Enhancement for convenience, not blocking core functionality.

**Independent Test**: Verify a pill-shaped yellow button (106x64px) is fixed at the bottom-right of the screen. Click to open quick action menu.

**Acceptance Scenarios**:

1. **Given** the user is on any page, **When** the page renders, **Then** a floating widget button appears fixed at the bottom-right corner with a pencil icon, "/" separator, and SAA icon on a yellow background
2. **Given** the user clicks the widget button, **When** the click event fires, **Then** a quick action menu opens

---

### Edge Cases

1. **Given** the event datetime environment variable is not set, **When** the homepage loads, **Then** the countdown section shows "00" for all values or is hidden gracefully
2. **Given** a slow network connection, **When** award card images are loading, **Then** placeholder/skeleton states are shown
3. **Given** the user's session expires, **When** any authenticated API call is made, **Then** the user is redirected to the login page
4. **Given** the user resizes the browser, **When** the width crosses a breakpoint, **Then** the layout adapts smoothly (3→2→1 column grids, stacking sections)

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|-----------|---------|-------------|--------------|
| A1_Header | `2167:9091` | Fixed top navigation with logo, nav links, notification, language, user avatar | Fixed position, semi-transparent bg, nav states |
| A1.1_Logo | `I2167:9091;178:1033` | SAA 2025 logo (52x48px in header, 69x64px in footer) | Click → homepage/scroll top |
| A1.2_NavLink (Selected) | `I2167:9091;186:1579` | "About SAA 2025" - selected state | Yellow text, underline, glow |
| A1.3_NavLink (Hover) | `I2167:9091;186:1587` | "Awards Information" - hover state | Highlight bg |
| A1.5_NavLink (Normal) | `I2167:9091;186:1593` | "Sun* Kudos" - normal state | White text |
| A1.6_Notification | `I2167:9091;186:2101` | Bell icon (40x40px) with badge | Click → notification panel |
| A1.7_Language | `I2167:9091;186:1696` | Language selector "VN" | Click → language dropdown |
| A1.8_UserMenu | `I2167:9091;186:1597` | User avatar icon (40x40px) | Click → profile dropdown |
| B_Keyvisual | `2167:9027` | Hero section with background artwork | Non-interactive |
| B1_Countdown | `2167:9035` | Countdown timer section | Real-time updates |
| B2_EventInfo | `2167:9053` | Event time, location, livestream note | Static display |
| B3_CTAButtons | `2167:9062` | "ABOUT AWARDS" and "ABOUT KUDOS" | Click → navigate |
| B4_Content | `5001:14827` | "Root Further" description paragraphs with quote "A tree with deep roots fears no storm" | Static display |
| C1_AwardsHeader | `2167:9069` | Awards section title | Static display |
| C2_AwardsList | `5005:14974` | 6 award cards in grid (3x2) | Click → award detail |
| D1_SunKudos | `3390:10349` | Kudos promotional section | Click "Chi tiết" → Kudos page |
| 6_WidgetButton | `5022:15169` | Floating action button (bottom-right) | Click → quick actions |
| 7_Footer | `5001:14800` | Footer with logo, nav links, copyright | Click links → navigate |

### Navigation Flow

- **From**: Login page (after successful authentication)
- **To**: Awards Information page (via nav links, CTA button, or award cards), Sun* Kudos page (via nav links, CTA button, or Kudos section), Profile dropdown (sign out, profile, admin)
- **Triggers**: Nav link clicks, CTA button clicks, award card clicks, footer link clicks

### Visual Requirements

- Responsive breakpoints: mobile (< 768px), tablet (768px-1024px), desktop (> 1024px)
- Animations/Transitions: Button hover effects, card hover elevation, countdown digit transitions, dropdown open/close
- Accessibility: WCAG AA compliance; keyboard navigation for all interactive elements; proper ARIA roles for navigation, countdown, and cards
- See `design-style.md` for all visual specifications

### Accessibility Requirements

| Element | Requirement |
|---------|-------------|
| Header Nav | `role="navigation"`, `aria-label="Main navigation"` |
| Nav Links | `aria-current="page"` on active link |
| Countdown | `aria-live="polite"`, `aria-label="Countdown to event"`, each unit labeled |
| Award Cards | Clickable area wrapped in `<a>` or `<Link>`, descriptive `alt` for images |
| Notification Bell | `aria-label="Notifications"`, badge announces unread count |
| User Menu | `aria-haspopup="menu"`, `aria-expanded` |
| Language Selector | Same as Login page (existing `<LanguageSelector>`) |
| Widget Button | `aria-label="Quick actions"` |
| Footer Nav | `role="contentinfo"` on footer, `role="navigation"` for links |
| Keyboard | Tab order: Header nav → Hero CTAs → Award cards → Kudos CTA → Footer nav |

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a real-time countdown timer to the configurable event date (env var, ISO-8601)
- **FR-002**: System MUST display 6 award categories in a responsive grid (3 cols desktop, 2 cols mobile/tablet)
- **FR-003**: Each award card MUST link to `/awards-information#[award-slug]`
- **FR-004**: System MUST display the Sun* Kudos promotional section with CTA
- **FR-005**: Header MUST show active page state (selected link styling)
- **FR-006**: Header MUST include notification bell with unread badge, language selector, and user profile menu
- **FR-007**: Footer MUST include logo, nav links (About SAA 2025, Awards Information, Sun* Kudos, Tiêu chuẩn chung), and copyright
- **FR-008**: Widget button MUST float fixed at bottom-right
- **FR-009**: Award card descriptions MUST truncate to 2 lines with ellipsis
- **FR-010**: "Coming soon" label MUST hide when event date has passed

### Technical Requirements

- **TR-001**: Countdown MUST update every minute via client-side interval
- **TR-002**: Event datetime MUST be configurable via `NEXT_PUBLIC_EVENT_DATETIME` environment variable
- **TR-003**: Homepage MUST be a Server Component with countdown as Client Component
- **TR-004**: All server-side logic MUST be compatible with Cloudflare Workers runtime
- **TR-005**: Award card images MUST be optimized (WebP) and lazy-loaded
- **TR-006**: Background hero image MUST use `priority` for LCP optimization
- **TR-007**: Page MUST create an `<AuthenticatedHeader>` component that extends the existing Login `<Header>` base (logo + language selector) with nav links, notification bell, and user profile menu. Footer MUST reuse the existing `<Footer>` component with an additional "Tiêu chuẩn chung" link

### Key Entities *(if feature involves data)*

- **Award Category**: name, slug, description, image URL (static data or CMS)
- **Event Config**: datetime (ISO-8601), location, livestream info
- **User Session**: for header user menu (email, role, avatar)

---

## State Management

### Local Component State (Countdown - Client Component)

| State | Type | Default | Description |
|-------|------|---------|-------------|
| `days` | `number` | `0` | Days remaining until event |
| `hours` | `number` | `0` | Hours remaining |
| `minutes` | `number` | `0` | Minutes remaining |
| `isExpired` | `boolean` | `false` | True when event date has passed |

### Local Component State (Header - Client Components)

| State | Type | Default | Description |
|-------|------|---------|-------------|
| `notificationOpen` | `boolean` | `false` | Notification panel open state |
| `profileOpen` | `boolean` | `false` | Profile dropdown open state |

### Loading & Error States

| Component | Loading State | Error State |
|-----------|--------------|-------------|
| HomePage (Server) | `loading.tsx` skeleton with dark bg | `error.tsx` boundary with retry |
| Countdown (Client) | Shows "00" for all values initially | Shows "00" if env var parsing fails |
| Award Card Images | Skeleton placeholder (aspect-square, bg-gray shimmer) | Fallback placeholder image |
| Header User Avatar | Skeleton circle (40x40) | Default user icon |

### Global State

No global state required beyond authentication session (managed by Supabase cookies) and locale (managed by cookie).

---

## Data Requirements

### Award Categories (Static Data)

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| name | string | Yes | Non-empty, max 50 chars | Award display name (e.g., "Top Talent") |
| slug | string | Yes | kebab-case, unique | URL-friendly ID (e.g., "top-talent") |
| description | string | Yes | Non-empty, max 200 chars | Brief award description |
| imageUrl | string | Yes | Valid URL or asset path | Award category image (WebP, 1:1 aspect) |

### Event Configuration

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| datetime | string | Yes | ISO-8601 format | Event date/time from `NEXT_PUBLIC_EVENT_DATETIME` |
| location | string | Yes | Non-empty | Venue name (e.g., "Âu Cơ Art Center") |
| date | string | Yes | DD/MM/YYYY | Display date (e.g., "26/12/2025") |

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| Supabase `auth.getUser()` | Server-side | Verify user session, get user info for header | Exists |
| `/awards-information` | Page | Awards detail page (navigation target) | New (predicted) |
| `/sun-kudos` | Page | Sun* Kudos page (navigation target) | New (predicted) |

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Homepage MUST load within 2 seconds on 3G connection (LCP < 2s)
- **SC-002**: Countdown timer MUST be accurate to within 1 minute of the actual remaining time
- **SC-003**: All 6 award categories MUST be visible without horizontal scrolling on all breakpoints

---

## Out of Scope

- Notification panel content and API (just the bell UI with badge)
- Admin Dashboard page
- User Profile page
- Award detail page content (only navigation to it)
- Sun* Kudos page content (only navigation to it)
- Widget button quick action menu content
- "Tiêu chuẩn chung" page

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/API.yml`)
- [ ] Database design completed (`.momorph/database.sql`)
- [ ] Screen flow documented (`.momorph/SCREENFLOW.md`)
- [x] Login screen implemented (shared Header, Footer, LanguageSelector components)

---

## Notes

- The header on the Homepage differs significantly from the Login header: it adds nav links (About SAA 2025, Awards Information, Sun* Kudos), notification bell with badge, and user avatar menu. The Login header only has logo + language selector. A new `<AuthenticatedHeader>` component MUST be created.
- Award categories data (6 categories: Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP) appears static in the design. Store as a constant array for now.
- The "ROOT FURTHER" title in the hero is a large decorative image/text, same asset as login page.
- The gradient overlay on the homepage hero uses a different angle (12deg) than the login page (90deg).
- The content section (B4) uses the same dark background with a decorative "ROOT FURTHER" watermark image beside the text.
- Footer on homepage includes an extra link "Tiêu chuẩn chung" not present in the login footer.
- The widget button is a new component not seen on the login page.
- The B4_Content section contains multiple Vietnamese paragraphs about "Root Further" philosophy and a centered quote: "A tree with deep roots fears no storm" / "(Cây sâu bén rễ, bão giông chẳng nề - Ngạn ngữ)". Content text should be extracted from Figma frame text nodes or stored as static i18n content.
- The "Comming soon" label above the countdown appears to have a typo in the Figma design ("Comming" instead of "Coming"). Implement as shown in the design.
- The Kudos section includes a "ĐIỂM MỚI CỦA SAA 2025" subtitle visible in the design screenshot.
- Header logo in the homepage is 52x48px (smaller than spec originally stated); footer logo is 69x64px.
