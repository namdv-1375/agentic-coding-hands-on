# Feature Specification: Sun* Kudos

**Frame ID**: `2940:13431`
**Frame Name**: `Sun* Kudos - Live board`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-18
**Status**: Reviewed

---

## Overview

Sun* Kudos is the recognition and appreciation feature within the Sun* Annual Awards (SAA) 2025 platform. It provides a live board where Sun* employees (Sunners) can publicly send thank-you messages (kudos) to their colleagues, view highlighted kudos, explore a spotlight visualization of recognition patterns, and track personal kudos statistics.

The page consists of five major sections:
1. **KV Kudos Hero** -- Banner with the KUDOS branding and two action inputs (send kudos, search Sunners)
2. **Highlight Kudos** -- A carousel of the top 5 most-hearted kudos with hashtag/department filtering
3. **Spotlight Board** -- An interactive word-cloud/graph visualization showing Sunner names sized by kudos received
4. **All Kudos Feed** -- A chronological feed of all kudos posts with full content, images, hashtags, and interactions
5. **Sidebar** -- Personal kudos statistics, Secret Box rewards, and a leaderboard of recent gift recipients

**Target Users**: All Sun* employees with SAA 2025 platform access (authenticated users).

**Business Context**: Foster a culture of recognition and gratitude within Sun*. The kudos system encourages peer-to-peer appreciation, increases engagement during the SAA 2025 event, and provides data for identifying culturally impactful employees.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Send a Kudos (Priority: P1)

A Sunner wants to send a public thank-you message to a colleague, expressing gratitude for their contribution.

**Why this priority**: Sending kudos is the core action that generates all content on the page. Without it, the entire feature has no data.

**Independent Test**: Click the "Ghi nhan" input, fill in the kudos form dialog, submit, and verify the kudos appears in the All Kudos feed.

**Acceptance Scenarios**:

1. **Given** a logged-in Sunner on the Kudos page, **When** they click the "Hom nay, ban muon gui loi cam on va ghi nhan den ai?" input field, **Then** a dialog opens to compose a new kudos with fields for recipient, message, hashtags, and optional image attachments.
2. **Given** the kudos dialog is open, **When** the user fills all required fields (recipient, message, at least one hashtag) and submits, **Then** the system saves the kudos to the database and it appears at the top of the All Kudos feed.
3. **Given** the kudos dialog is open, **When** the user submits without selecting a recipient, **Then** the system shows a validation error and does not submit.
4. **Given** the kudos dialog is open, **When** the user selects themselves as the recipient, **Then** the system shows a validation error "You cannot send kudos to yourself" and does not submit.
5. **Given** the kudos dialog is open, **When** the user submits with a message shorter than 10 characters or longer than 1000 characters, **Then** the system shows a validation error indicating the allowed length range.
6. **Given** the kudos dialog is open, **When** the user submits without selecting at least one hashtag, **Then** the system shows a validation error "Please select at least one hashtag".
7. **Given** a kudos is successfully sent, **When** the page refreshes or the feed updates, **Then** the sender's "So Kudos ban da gui" count in the sidebar increments by 1, and the recipient's "So Kudos ban nhan duoc" count increments by 1.

---

### User Story 2 - Browse All Kudos Feed (Priority: P1)

A Sunner wants to scroll through the chronological feed of all kudos to read recognition messages.

**Why this priority**: The feed is the primary content consumption experience. It must work for the page to deliver value.

**Independent Test**: Load the Kudos page, scroll down to "ALL KUDOS" section, verify multiple kudo post cards render with sender/receiver info, message, hashtags, images, and action buttons.

**Acceptance Scenarios**:

1. **Given** the Kudos page loads, **When** the user scrolls to the "ALL KUDOS" section, **Then** a list of kudo post cards is displayed, each showing: sender avatar/name/badge, receiver avatar/name/badge, category tag, timestamp, message content (max 5 lines with "..."), image gallery (max 5 thumbnails), hashtags, heart count, and "Copy Link" button.
2. **Given** a kudo post has more than 5 lines of content, **When** it renders, **Then** the text is truncated with "..." and clicking the card opens the full detail.
3. **Given** the feed has more posts than initially displayed, **When** the user scrolls to the bottom, **Then** more posts load (infinite scroll or pagination).
4. **Given** any kudo post, **When** the user clicks the sender or receiver avatar/name, **Then** the system navigates to that person's profile page.
5. **Given** any kudo post, **When** the user hovers over the sender or receiver avatar/name, **Then** a profile preview tooltip is displayed.

---

### User Story 3 - Heart a Kudos (Priority: P2)

A Sunner wants to show appreciation for a kudos post by clicking the heart button.

**Why this priority**: Hearts drive engagement and determine which kudos appear in the Highlight section.

**Independent Test**: Find a kudos post, click the heart icon, verify the count increments and the heart turns red.

**Acceptance Scenarios**:

1. **Given** a kudo post the user has not yet hearted, **When** they click the heart icon, **Then** the heart turns red (active state), the count increments by 1, and the like is saved to the database.
2. **Given** a kudo post the user has already hearted, **When** they click the heart icon again, **Then** the heart turns gray (inactive state) and the count decrements by 1 (toggle behavior).
3. **Given** a kudo post sent by the current user, **When** they view it, **Then** the heart button is disabled (users cannot heart their own kudos).
4. **Given** the user hearts a kudo, **When** the sidebar updates, **Then** the recipient's "So tim ban nhan duoc" stat reflects the new total.

---

### User Story 4 - View Highlight Kudos Carousel (Priority: P2)

A Sunner wants to see the most popular kudos that have received the most hearts.

**Why this priority**: Highlights create a sense of recognition and encourage more participation.

**Independent Test**: Verify the carousel displays 5 cards, navigation arrows work, pagination indicator updates, and filter buttons function.

**Acceptance Scenarios**:

1. **Given** the Kudos page loads, **When** the user views the "HIGHLIGHT KUDOS" section, **Then** a carousel displays the top 5 most-hearted kudos as cards, showing sender/receiver info, timestamp, category, message (max 3 lines), hashtags, heart count, "Copy Link" and "Xem chi tiet" buttons.
2. **Given** the carousel is on card 1, **When** the user clicks the right arrow, **Then** the carousel slides to card 2 and the pagination shows "2/5".
3. **Given** the carousel is on card 5, **When** the user views it, **Then** the right/forward arrow is disabled.
4. **Given** the carousel is on card 1, **When** the user views it, **Then** the left/back arrow is disabled.
5. **Given** the user clicks the "Hashtag" filter button, **When** a dropdown appears, **Then** selecting a hashtag filters the highlight carousel to show only kudos with that hashtag.
6. **Given** the user clicks the "Phong ban" filter button, **When** a dropdown appears, **Then** selecting a department filters the highlight carousel to show only kudos involving that department.

---

### User Story 5 - Copy Kudos Link (Priority: P3)

A Sunner wants to share a specific kudos post by copying its URL.

**Why this priority**: Sharing drives awareness but is not critical for core functionality.

**Independent Test**: Click "Copy Link" on any kudos, verify the URL is copied to clipboard and a toast notification appears.

**Acceptance Scenarios**:

1. **Given** any kudo post (in Highlight or All Kudos), **When** the user clicks "Copy Link", **Then** the kudos URL is copied to the clipboard and a toast notification "Link copied -- ready to share!" is displayed.

---

### User Story 6 - Search for a Sunner (Priority: P3)

A Sunner wants to find a specific colleague's profile using the search bar.

**Why this priority**: Search is a convenience feature for navigation.

**Independent Test**: Click the search input, type a name, verify search results appear.

**Acceptance Scenarios**:

1. **Given** the Kudos page, **When** the user clicks the "Tim kiem profile Sunner" input, **Then** a search interface opens (dialog or inline results).
2. **Given** the search is open, **When** the user types a name, **Then** matching Sunner profiles appear as suggestions.
3. **Given** search results are shown, **When** the user clicks a result, **Then** they navigate to that Sunner's profile page.

---

### User Story 7 - View Personal Kudos Statistics (Priority: P2)

A Sunner wants to see their personal kudos metrics in the sidebar.

**Why this priority**: Personal stats drive engagement by giving users a sense of progress and achievement.

**Independent Test**: Load the Kudos page as an authenticated user, verify the sidebar displays correct stats.

**Acceptance Scenarios**:

1. **Given** a logged-in Sunner, **When** the Kudos page loads, **Then** the sidebar displays: "So Kudos ban nhan duoc", "So Kudos ban da gui", "So tim ban nhan duoc" (with heart emoji), "So Secret Box ban da mo", and "So Secret Box chua mo" -- all with correct values from the database.
2. **Given** the user has unopened Secret Boxes (count > 0), **When** they click the "Mo Secret Box" button, **Then** a dialog opens to reveal/open a Secret Box reward.

---

### User Story 8 - Open Secret Box (Priority: P3)

A Sunner wants to open a Secret Box reward they have earned.

**Why this priority**: Gamification element that enhances engagement but is secondary to core kudos functionality.

**Independent Test**: Click "Mo Secret Box" button, verify the dialog opens and the reward is revealed.

**Acceptance Scenarios**:

1. **Given** the user has unopened Secret Boxes (count > 0), **When** they click "Mo Secret Box", **Then** the system navigates to / opens the Secret Box dialog (linked frame: 1466:7676).
2. **Given** the user has no unopened Secret Boxes (count = 0), **When** they view the sidebar, **Then** the "Mo Secret Box" button is disabled or shows "0 boxes remaining".
3. **Given** a Secret Box is opened, **When** the dialog closes, **Then** the "So Secret Box ban da mo" count increments and "So Secret Box chua mo" decrements.

---

### User Story 9 - Explore Spotlight Board (Priority: P3)

A Sunner wants to explore the interactive Spotlight Board to see who has received the most kudos.

**Why this priority**: The Spotlight Board is a visualization feature that adds engagement but is not essential for core functionality.

**Independent Test**: Scroll to the Spotlight Board section, verify the word-cloud renders with names, the total "388 KUDOS" displays correctly, and the search/zoom controls work.

**Acceptance Scenarios**:

1. **Given** the Kudos page loads, **When** the user scrolls to the "SPOTLIGHT BOARD" section, **Then** an interactive word-cloud/graph is displayed showing Sunner names sized proportionally to the number of kudos they have received.
2. **Given** the Spotlight Board is visible, **When** the user hovers over a name, **Then** the system highlights that name and shows a preview of their kudos count.
3. **Given** the Spotlight Board, **When** the user uses the search input, **Then** the board highlights/zooms to the matching Sunner.
4. **Given** the Spotlight Board, **When** the user clicks the pan/zoom toggle, **Then** the interaction mode switches between panning and zooming.

---

### User Story 10 - View Kudos Detail (Priority: P2)

A Sunner wants to view the full detail of a highlighted kudos post by clicking "Xem chi tiet".

**Why this priority**: Detail view is a key content consumption path from the Highlight carousel, enabling full message reading and interaction.

**Independent Test**: Click "Xem chi tiet" on a Highlight Kudo card, verify the full kudos detail is displayed (modal or dedicated page).

**Acceptance Scenarios**:

1. **Given** a Highlight Kudo card is displayed, **When** the user clicks the "Xem chi tiet" button, **Then** a detail view opens showing the full kudos content without truncation, all images at larger size, full hashtag list, heart count, sender/receiver info, and timestamp.
2. **Given** the kudos detail view is open, **When** the user clicks the close/back button, **Then** the detail view closes and focus returns to the "Xem chi tiet" button that triggered it.
3. **Given** the kudos detail view is open, **When** the user clicks the heart button, **Then** the heart toggle behaves the same as in the feed (see User Story 3).

---

### User Story 11 - Filter Kudos by Hashtag (Priority: P2)

A Sunner wants to filter kudos by clicking on a hashtag within a post.

**Why this priority**: Hashtag filtering enables content discovery and is an important navigation mechanism.

**Independent Test**: Click a hashtag in any kudo post, verify both Highlight and All Kudos sections update to show only matching posts.

**Acceptance Scenarios**:

1. **Given** any kudo post showing hashtags (e.g., "#Dedicated"), **When** the user clicks on a hashtag, **Then** the Hashtag filter is set to that tag and both the Highlight Kudos carousel and All Kudos feed are filtered to show only kudos containing that hashtag.
2. **Given** a hashtag filter is active, **When** the user clears the filter, **Then** all kudos are shown again (unfiltered).

---

### Edge Cases

- What happens when a user tries to send a kudos to themselves? --> System should prevent self-kudos with a validation message.
- What if the page loads with zero kudos in the database? --> Show empty states: "No kudos yet -- be the first to send one!" with the input prominently displayed.
- What if the Spotlight Board has very few names? --> Gracefully handle sparse word-cloud with minimum size constraints.
- How does the system handle concurrent hearts (race condition)? --> Use optimistic UI update with server reconciliation.
- What if an avatar image fails to load? --> Show fallback with user initials on a colored circle.
- What about very long messages in the feed? --> Truncate at 5 lines (All Kudos) or 3 lines (Highlight) with "..." and a "read more" option.
- What if hashtags exceed 5 per kudos? --> Display max 5 visible with "..." for overflow.
- What if images fail to load in the gallery? --> Show placeholder/broken-image icon.
- Timezone differences? --> Display timestamps in the user's local timezone, store in UTC.
- What if the "10 SUNNER NHAN QUA" list has fewer than 10 entries? --> Display however many exist without placeholder rows.
- What if the user loses network connection while browsing? --> Show offline indicator; cached content remains visible; actions (heart, send) queue and retry when reconnected.
- What if a kudos is deleted by an admin while the user is viewing it? --> On next fetch/revalidation, remove it from the feed gracefully without a jarring page jump.
- What if the user submits a kudos with an extremely long message? --> Enforce max 1000 characters on client and server; show remaining character count in the dialog.
- What if the user double-clicks the heart button rapidly? --> Debounce clicks; only send one API request; optimistic UI prevents visual flickering.
- What if the Highlight carousel has fewer than 5 kudos? --> Show however many exist; update pagination indicator accordingly (e.g., "1/3"); disable forward arrow at the last card.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|---|---|---|---|
| Keyvisual | 2940:13432 | Hero background image with gradient overlay | Static, decorative |
| Header | 2940:13433 | Sticky navigation bar with logo, nav links, language, notifications | Nav clicks, language switch |
| KV Kudos Hero | 2940:13437 | Title "He thong ghi nhan va cam on" + KUDOS logo | Static display |
| Ghi nhan Input | 2940:13449 | Pill input to open kudos dialog | Click: open send dialog |
| Tim kiem Input | 2940:13450 | Pill input to search Sunner profiles | Click/type: search |
| Highlight Header | 2940:13452 | Section title + filter buttons | Filter dropdown |
| Hashtag Filter | 2940:13459 | Dropdown button for hashtag filter | Click: open dropdown |
| Phong ban Filter | 2940:13460 | Dropdown button for department filter | Click: open dropdown |
| Highlight Carousel | 2940:13461 | Horizontal carousel of top kudos | Swipe/arrow navigation |
| Highlight Kudo Card | 2940:13465 | Featured kudos card in carousel | Heart, copy link, view detail |
| Carousel Arrows | 2940:13468/70 | Navigation arrows | Click: slide |
| Pagination | 2940:13471 | "2/5" page indicator with arrows | Click: navigate |
| Spotlight Header | 2940:13476 | "SPOTLIGHT BOARD" title | Static |
| Spotlight Board | 2940:14174 | Interactive word-cloud visualization | Hover, click, pan, zoom, search |
| All Kudos Header | 2940:14221 | "ALL KUDOS" title | Static |
| Kudo Post Card | 3127:21871 | Full kudos post in feed | Heart, copy, click hashtag, view images |
| Sidebar Stats | 2940:13489 | Personal kudos statistics box | Read-only display |
| Mo qua Button | 2940:13497 | CTA to open Secret Box | Click: open dialog |
| Sunner List | 2940:13510 | "10 SUNNER NHAN QUA MOI NHAT" | Click name: go to profile |
| Footer | 2940:13522 | Page footer with nav links | Nav clicks |

### Navigation Flow

- **Entry**: Authenticated user clicks "Sun* Kudos" in header nav, or navigates to `/sun-kudos` URL (route path consistent with existing codebase navigation links)
- **Internal Navigation**:
  - Click avatar/name in any kudos --> Sunner profile page
  - Click "Xem chi tiet" in Highlight --> Kudos detail page/modal
  - Click "Mo Secret Box" --> Secret Box dialog (frame 1466:7676)
  - Click "Hashtag" filter --> Dropdown list (frame 1002:13013)
  - Click "Phong ban" filter --> Dropdown list (frame 721:5684)
  - Click hashtag in post --> Filter kudos by that tag
- **External Navigation**: Header nav links to other SAA pages (About, Award Info)

### Visual Requirements

- **Dark theme**: Page background #00101A with gold (#FFEA9E) accent
- **Responsive breakpoints**: Mobile (<768px), Tablet (768-1024px), Desktop (>1024px)
- **Mobile-first approach**: Per constitution IV
- **Animations**: Carousel slide transitions, heart toggle animation, section fade-in on scroll
- **Accessibility**:
  - All images must have `alt` text; decorative images use `aria-hidden="true"`
  - Heart toggle buttons need `aria-pressed` state
  - Carousel needs `role="region"` with `aria-label` and keyboard navigation
  - Interactive Spotlight Board needs keyboard accessibility
  - Color contrast: white/gold text on dark bg meets WCAG AA (4.5:1)
  - Touch targets minimum 44x44px on mobile
  - Focus indicators on all interactive elements
- See `design-style.md` for complete visual specifications

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow authenticated users to send a kudos to another Sunner with a message, hashtags, and optional image attachments
- **FR-002**: System MUST display a chronological feed of all kudos posts with sender/receiver info, message, images, hashtags, timestamps, and heart counts
- **FR-003**: System MUST display a highlight carousel of the top 5 most-hearted kudos
- **FR-004**: Users MUST be able to heart (like) a kudos post, with exactly one heart per user per kudos
- **FR-005**: Users MUST NOT be able to heart their own kudos
- **FR-006**: System MUST display the "Copy Link" button on each kudos that copies the kudos URL to clipboard
- **FR-007**: System MUST support filtering kudos by hashtag and by department (Phong ban)
- **FR-008**: System MUST display personal kudos statistics in the sidebar: kudos received, kudos sent, hearts received, Secret Boxes opened, Secret Boxes remaining
- **FR-009**: System MUST display the "Mo Secret Box" CTA button that opens the Secret Box dialog when the user has unopened boxes
- **FR-010**: System MUST display a list of "10 SUNNER NHAN QUA MOI NHAT" in the sidebar with avatar, name, and gift description
- **FR-011**: System MUST display the Spotlight Board as an interactive word-cloud showing Sunner names proportionally sized by kudos count, with search and pan/zoom controls
- **FR-012**: Clicking a hashtag in any kudos post MUST filter both the Highlight carousel and the All Kudos feed by that hashtag
- **FR-013**: System MUST display user badges (rank text, title e.g. "Rising Hero" / "Legend Hero", star indicator) alongside names
- **FR-014**: Clicking avatar or name in any kudos MUST navigate to that Sunner's profile; hovering MUST show a profile preview
- **FR-015**: System MUST display the activity feed in the Spotlight Board showing real-time notifications like "08:30PM Nguyen Ba Chuc da nhan duoc mot Kudos moi"
- **FR-016**: System MUST display a timestamp on each kudos in format "HH:mm - MM/DD/YYYY"
- **FR-017**: Kudos message content MUST be truncated at 3 lines in Highlight cards and 5 lines in All Kudos cards, with "..." overflow indicator
- **FR-018**: Image gallery in kudos posts MUST display max 5 thumbnail images in a horizontal row; clicking opens full image view

### Technical Requirements

- **TR-001**: Page initial load MUST complete within 3 seconds on broadband connection (including above-the-fold content)
- **TR-002**: MUST use Next.js Image component for avatars and image galleries with lazy loading
- **TR-003**: MUST be compatible with Cloudflare Workers runtime
- **TR-004**: Client Components required for: carousel interaction, heart toggle, Spotlight Board visualization, infinite scroll
- **TR-005**: MUST use Tailwind CSS for styling following design tokens in design-style.md
- **TR-006**: Route segment MUST have `error.tsx` boundary and `loading.tsx` (per constitution VI)
- **TR-007**: MUST use Montserrat font (primary) and SVN-Gotham font (KUDOS logo) with appropriate fallbacks
- **TR-008**: Mobile-first CSS approach with Tailwind responsive utilities (per constitution IV)
- **TR-009**: Kudos feed MUST support infinite scroll or load-more pagination for performance
- **TR-010**: Spotlight Board visualization MUST use an efficient rendering approach (Canvas/SVG/WebGL) to handle potentially hundreds of names
- **TR-011**: Heart toggle MUST use optimistic UI updates with server-side reconciliation
- **TR-012**: All Supabase queries MUST use RLS (Row Level Security) per constitution V

### Key Entities *(if feature involves data)*

- **Kudos**: A recognition post with sender, receiver, message, hashtags, images, timestamp, heart count
- **KudosHeart**: A like/heart on a kudos, linked to a user and a kudos post (one per user per kudos)
- **Hashtag**: A tag associated with kudos posts for categorization/filtering
- **SecretBox**: A reward box earned by receiving kudos, can be opened to reveal a prize
- **SunnerProfile**: User profile with name, avatar, department, badge/rank, star count

---

## Data Requirements

### Input/Configuration

| Field | Type | Source | Description |
|---|---|---|---|
| kudos list | array | API / Supabase | All kudos posts, ordered by created_at DESC |
| highlight kudos | array | API / Supabase | Top 5 kudos by heart count |
| user stats | object | API / Supabase | Current user's kudos stats |
| departments | array | API / Supabase | List of departments for filter dropdown |
| hashtags | array | API / Supabase | List of available hashtags for filter |
| spotlight data | array | API / Supabase | Sunner names with kudos counts for word-cloud |
| recent gifts | array | API / Supabase | 10 most recent gift recipients |

### Kudos Creation Validation Rules

| Field | Type | Required | Validation |
|---|---|---|---|
| recipient_id | UUID | Yes | Must be a valid Sunner ID; must NOT be the sender's own ID |
| message | string | Yes | Min 10 characters, max 1000 characters; must not be empty/whitespace-only |
| hashtags | string[] | Yes | At least 1, max 5 hashtags; each must start with "#" and be from predefined list |
| images | File[] | No | Max 5 images; each max 5MB; accepted formats: JPEG, PNG, WebP |
| category | string | No | Must be from predefined category list (e.g., "IDOL GIOI TRE") if provided |

### Display Fields per Kudos Post

| Field | Format | Example | Description |
|---|---|---|---|
| sender_name | string | "Huynh Duong Xuan" | Sender's full name |
| sender_avatar | URL | (Google profile image) | Sender's avatar URL |
| sender_badge | string | "CECV2" | Sender's rank/position code |
| sender_title | string | "Rising Hero" | Sender's badge title |
| receiver_name | string | "Huynh Duong Xuan" | Receiver's full name |
| receiver_avatar | URL | (Google profile image) | Receiver's avatar URL |
| receiver_badge | string | "CECV2" | Receiver's rank code |
| receiver_title | string | "Legend Hero" | Receiver's badge title |
| category | string | "IDOL GIOI TRE" | Kudos category tag |
| created_at | ISO 8601 | "2025-10-30T10:00:00Z" | Timestamp, display as "10:00 - 10/30/2025" |
| message | string | "Cam on nguoi em..." | Kudos message text |
| hashtags | string[] | ["#Dedicated", "#Inspring"] | Associated hashtags (max 5 display) |
| images | URL[] | [...] | Attached image URLs (max 5 display) |
| heart_count | number | 1000 | Total hearts received |
| is_hearted | boolean | true/false | Whether current user has hearted |

### Sidebar Statistics Fields

| Field | Format | Example | Description |
|---|---|---|---|
| kudos_received | number | 25 | Total kudos received by current user |
| kudos_sent | number | 25 | Total kudos sent by current user |
| hearts_received | number | 25 | Total hearts received on user's kudos |
| secret_boxes_opened | number | 25 | Secret Boxes already opened |
| secret_boxes_remaining | number | 25 | Secret Boxes not yet opened |

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|---|---|---|---|
| /api/kudos | GET | Fetch paginated kudos feed. Query params: `page` (number), `limit` (number, default 10), `hashtag` (string, optional), `department` (string, optional) | New |
| /api/kudos | POST | Create a new kudos post | New |
| /api/kudos/highlights | GET | Fetch top 5 highlighted kudos | New |
| /api/kudos/:id/heart | POST | Toggle heart on a kudos (add if not hearted, remove if already hearted) | New |
| /api/kudos/:id | GET | Fetch single kudos detail by ID | New |
| /api/kudos/stats | GET | Fetch current user's kudos statistics | New |
| /api/kudos/spotlight | GET | Fetch Sunner names + kudos counts for word-cloud | New |
| /api/kudos/recent-gifts | GET | Fetch 10 most recent gift recipients | New |
| /api/hashtags | GET | Fetch list of available hashtags | New |
| /api/departments | GET | Fetch list of departments | New (or existing) |
| /api/secret-box/open | POST | Open a Secret Box | New |
| /api/profiles/search | GET | Search Sunner profiles by name (for search input) | New |
| /api/profiles/:id | GET | Fetch Sunner profile for preview | Exists (or New) |

---

## State Management

### Server State (React Query / Server Components)

- `kudosFeed`: Paginated list of kudos posts (server-fetched, client-side infinite scroll)
- `highlightKudos`: Top 5 kudos for carousel (server-fetched, refreshed periodically)
- `userStats`: Current user's statistics (server-fetched)
- `spotlightData`: Word-cloud data (server-fetched)
- `recentGifts`: 10 recent gift recipients (server-fetched)
- `hashtags`: Available hashtags (server-fetched, cached)
- `departments`: Available departments (server-fetched, cached)

### Local Component State

- `currentSlide: number` -- Current carousel index (0-4)
- `activeHashtagFilter: string | null` -- Currently selected hashtag filter
- `activeDepartmentFilter: string | null` -- Currently selected department filter
- `isKudosDialogOpen: boolean` -- Whether the send-kudos dialog is open
- `isSecretBoxDialogOpen: boolean` -- Whether the Secret Box dialog is open
- `spotlightSearchQuery: string` -- Search text in Spotlight Board
- `spotlightMode: 'pan' | 'zoom'` -- Current Spotlight interaction mode

### Optimistic Updates

- Heart toggle: Immediately update UI, reconcile with server response
- Send kudos: Show in feed immediately, confirm with server

### Loading States

- `loading.tsx` -- Dark page skeleton with section outlines
- Carousel skeleton: Shimmer cards
- Feed skeleton: Shimmer post cards
- Sidebar skeleton: Shimmer stat rows

### Error States

- `error.tsx` -- Error boundary with retry; "Khong the tai trang Kudos" message
- Individual card error: Graceful fallback with retry
- Network error on heart: Revert optimistic update, show toast

### Cache Requirements

- Kudos feed: SWR with revalidation on focus
- Highlight kudos: Cache for 30 seconds, revalidate on new kudos
- User stats: Revalidate after each heart/send action
- Spotlight data: Cache for 60 seconds
- Hashtags/Departments: Cache for 5 minutes (rarely change)

---

## Accessibility Requirements

- **WCAG AA compliance** for all text contrast ratios
- **Keyboard navigation**: Tab through all interactive elements (inputs, buttons, cards, carousel arrows)
- **Screen reader support**:
  - Carousel: `role="region"`, `aria-label="Highlight Kudos Carousel"`, `aria-roledescription="carousel"`
  - Carousel items: `role="group"`, `aria-label="Slide X of 5"`
  - Heart button: `role="button"`, `aria-pressed="true/false"`, `aria-label="Heart this kudos (X hearts)"`
  - Filters: Dropdown using `role="listbox"` with `aria-expanded`
  - Stats: Use `<dl>` (description list) for stat label-value pairs
  - Images: `alt` text describing the content
  - Decorative elements: `aria-hidden="true"`
- **Focus management**: Return focus to trigger element when dialogs close
- **Touch targets**: Minimum 44x44px for all interactive elements on mobile
- **Reduced motion**: Respect `prefers-reduced-motion` for carousel slide transitions, heart toggle animations, section fade-in on scroll, spotlight word-cloud animations, and activity feed auto-scroll. When reduced motion is preferred, use instant transitions or simple opacity fades instead.
- **Skip navigation**: Provide a skip-to-content link for keyboard users to bypass the header
- **Live regions**: Toast notifications (e.g., "Link copied") MUST use `role="status"` or `aria-live="polite"` so screen readers announce them

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can successfully send a kudos post and see it appear in the feed within 2 seconds
- **SC-002**: Heart toggle responds within 200ms (optimistic UI)
- **SC-003**: Carousel navigation is smooth (no jank, <16ms frame time)
- **SC-004**: Page renders correctly on 375px, 768px, and 1440px viewports
- **SC-005**: Lighthouse accessibility score >= 90
- **SC-006**: All filter operations (hashtag, department) complete within 1 second
- **SC-007**: Spotlight Board renders smoothly with up to 500 names
- **SC-008**: Copy Link shows toast confirmation within 200ms

---

## Out of Scope

- Real-time live updates via WebSocket (use polling or manual refresh for now)
- Admin panel for managing kudos content
- Kudos reporting/flagging system
- Advanced analytics dashboard for kudos trends
- Push notifications for new kudos received
- Multi-language support for kudos page UI labels beyond existing i18n keys (Vietnamese is primary per current design; existing vi/en translation infrastructure in `src/i18n/translations.ts` should be extended with kudos-page-specific keys when implementing)
- Editing or deleting a kudos after submission
- Comment/reply threads on kudos posts
- Video attachments in kudos

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications finalized
- [ ] Database schema for kudos, hearts, hashtags, secret_boxes tables
- [ ] Supabase RLS policies for kudos tables
- [ ] Background keyvisual image asset available
- [ ] SVN-Gotham and Montserrat font files loaded
- [x] Shared Header and Footer components implemented (`AuthenticatedHeader`, `HomepageFooter` exist in `src/components/homepage/`)
- [x] Authentication/session management working (Supabase auth with Google OAuth in place)
- [ ] Sunner profile page exists (for navigation from avatar/name clicks)
- [ ] Secret Box dialog/page implemented (frame 1466:7676)
- [ ] Hashtag dropdown component (frame 1002:13013)
- [ ] Department dropdown component (frame 721:5684)

---

## Route File Structure

Per constitution VI, the Sun* Kudos page route MUST include the following files under `src/app/(protected)/sun-kudos/`:

| File | Purpose |
|---|---|
| `page.tsx` | Main page component (Server Component); fetches initial data |
| `loading.tsx` | Streaming loading skeleton (dark theme with shimmer sections) |
| `error.tsx` | Error boundary with retry; displays "Khong the tai trang Kudos" message |
| `layout.tsx` | Optional layout wrapper if needed for sidebar sticky behavior |

This follows the existing pattern established by `src/app/(protected)/awards-information/` which has `page.tsx`, `loading.tsx`, and `error.tsx`.

---

## Notes

- The page is accessible only to authenticated users. Unauthenticated access should redirect to the login page.
- The Spotlight Board is the most technically complex component. Consider using a library like `d3-cloud`, `react-force-graph`, or a custom Canvas/SVG solution. The word-cloud shows names at different sizes based on kudos count, with interactive hover/click/search capabilities.
- The "KUDOS" logo uses the custom `SVN-Gotham` font. This is a Vietnamese-specific font that must be bundled locally. Fallback to a sans-serif font if loading fails.
- Heart count display uses Vietnamese number formatting (1.000 instead of 1,000 for thousands separator).
- The Highlight Kudos carousel shows exactly 5 cards. If fewer than 5 kudos exist with hearts, show however many are available.
- The category tag (e.g., "IDOL GIOI TRE") appears to be a predefined set of categories for kudos. The data source for categories needs clarification.
- The sidebar is sticky/fixed on desktop while the feed scrolls. On mobile, it collapses below the feed or moves to a separate tab.
- The "10 SUNNER NHAN QUA MOI NHAT" list shows Sunners who most recently received gift rewards, not necessarily kudos. This is tied to the Secret Box / reward system.
- Image gallery thumbnails in kudos posts should open a full-screen image viewer/lightbox when clicked.
- The activity feed in the Spotlight Board shows real-time notifications with fading opacity (newest = full opacity, older = lower opacity). This creates a "live ticker" effect.
