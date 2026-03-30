# Feature Specification: Countdown Prelaunch Page

**Frame ID**: `2268:35127`
**Frame Name**: `Countdown - Prelaunch page`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-16
**Status**: Draft

---

## Overview

Trang Countdown Prelaunch là trang đếm ngược hiển thị trước khi sự kiện Sun* Annual Awards (SAA) 2025 bắt đầu. Trang hiển thị fullscreen với background artwork "ROOT FURTHER", gradient overlay tối, và bộ đếm ngược realtime (Days, Hours, Minutes) dưới dạng LED digital. Đây là trang standalone — không có header, footer, hay navigation — chỉ phục vụ mục đích thông báo thời gian còn lại trước sự kiện.

**Target Users**: Toàn bộ nhân viên Sun* truy cập trước thời điểm sự kiện SAA 2025.

**Business Context**: Tạo sự kỳ vọng và hào hứng trước sự kiện; thay thế trang chính trong giai đoạn prelaunch.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Xem thời gian đếm ngược đến sự kiện (Priority: P1)

Nhân viên Sun* truy cập trang prelaunch để biết thời gian còn lại trước khi sự kiện SAA 2025 bắt đầu.

**Why this priority**: Đây là mục đích duy nhất và chính của trang — hiển thị countdown timer.

**Independent Test**: Truy cập trang, xác nhận countdown hiển thị đúng thời gian còn lại với 3 đơn vị (Days, Hours, Minutes) và cập nhật realtime.

**Acceptance Scenarios**:

1. **Given** người dùng truy cập trang prelaunch, **When** trang tải xong, **Then** hiển thị tiêu đề "Sự kiện sẽ bắt đầu sau" và bộ đếm ngược với 3 đơn vị: DAYS, HOURS, MINUTES dạng LED digital.
2. **Given** countdown đang hiển thị, **When** 1 phút trôi qua, **Then** giá trị MINUTES giảm đi 1 (hoặc reset về 59 và HOURS giảm 1).
3. **Given** countdown đang hiển thị 00 DAYS, 00 HOURS, 01 MINUTES, **When** 1 phút trôi qua, **Then** countdown hiển thị 00:00:00 và trang chuyển hướng đến trang chính (hoặc hiển thị thông báo sự kiện đã bắt đầu).
4. **Given** người dùng truy cập sau khi sự kiện đã bắt đầu (countdown ≤ 0), **When** trang tải, **Then** chuyển hướng trực tiếp đến trang chính.

---

### User Story 2 - Xem trang prelaunch trên mobile/tablet (Priority: P2)

Nhân viên truy cập trang prelaunch từ thiết bị di động hoặc tablet.

**Why this priority**: Đảm bảo countdown hiển thị đúng trên mọi thiết bị; nhiều nhân viên sử dụng điện thoại.

**Independent Test**: Truy cập trang trên viewport 375px, 768px, 1440px; xác nhận layout hiển thị đúng và countdown vẫn hoạt động.

**Acceptance Scenarios**:

1. **Given** viewport < 768px (mobile), **When** xem trang, **Then** countdown timer thu nhỏ phù hợp, digit cards nhỏ hơn, labels giảm font-size, vẫn đọc được rõ ràng.
2. **Given** viewport 768-1024px (tablet), **When** xem trang, **Then** layout co giãn trung gian, digit cards kích thước vừa phải.
3. **Given** viewport ≥ 1025px (desktop), **When** xem trang, **Then** hiển thị đúng thiết kế gốc với digit cards 77x123px.

---

### Edge Cases

- Người dùng truy cập sau khi sự kiện đã bắt đầu? → Redirect đến trang chính (homepage).
- Người dùng mở trang và để lâu không tương tác? → Countdown vẫn tự cập nhật realtime (setInterval hoặc requestAnimationFrame).
- Lỗi khi lấy target date? → Hiển thị "00 DAYS 00 HOURS 00 MINUTES" và thông báo lỗi.
- Múi giờ khác nhau giữa server và client? → Countdown tính toán phía client dựa trên UTC timestamp của target date.
- Font "Digital Numbers" không tải được? → Fallback sang monospace font.
- Trang tải chậm? → `loading.tsx` hiển thị dark background với skeleton cho countdown.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|---|---|---|---|
| Background Image | 2268:35129 | Artwork "ROOT FURTHER" fullscreen cover | Static, decorative |
| Gradient Overlay | 2268:35130 | 18deg gradient từ đậm (#00101A) → trong suốt | Static overlay |
| Title | 2268:35137 | "Sự kiện sẽ bắt đầu sau" — Montserrat 36px bold italic, white, center | Static text |
| Countdown Timer | 2268:35138 | Container chứa 3 countdown units (row, gap: 60px) | Auto-update realtime |
| Days Unit | 2268:35139 | 2 digit cards + "DAYS" label | Auto-update |
| Hours Unit | 2268:35144 | 2 digit cards + "HOURS" label | Auto-update |
| Minutes Unit | 2268:35149 | 2 digit cards + "MINUTES" label | Auto-update |
| Digit Card | 186:2616 (component instance, e.g., 2268:35141) | Glass-morphism card 77x123px: gradient bg, gold border, blur, opacity 0.5 | Displays one digit |

### Navigation Flow

- **Entry:** Direct URL (prelaunch URL, e.g., `/` or `/countdown`) — hiển thị khi chưa đến giờ sự kiện
- **Exit:** Tự động redirect khi countdown = 0 → trang chính (homepage `/`)
- **No manual navigation**: Không có header, footer, hay link nào trên trang

### Visual Requirements

- **Fullscreen layout**: Trang chiếm toàn bộ viewport (100vh/100svh), không scroll
- Responsive breakpoints: Mobile (<768px), Tablet (768-1024px), Desktop (>1024px)
- Mobile-first approach per constitution IV
- Animations: Digit crossfade transition (~300ms) khi giá trị thay đổi; page fade-in on load
- Accessibility:
  - `aria-live="polite"` trên countdown timer để screen readers announce updates
  - `role="timer"` trên countdown container
  - Proper heading hierarchy (h1 for title)
  - Color contrast: white text on dark bg passes WCAG AA
  - Alt text cho background image (decorative → `aria-hidden="true"`)
- See `design-style.md` for complete visual specifications

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a countdown timer showing days, hours, and minutes remaining until the target event datetime
- **FR-002**: Countdown MUST update in realtime (at minimum every 60 seconds for minute precision)
- **FR-003**: Each time unit (days, hours, minutes) MUST be displayed as two-digit format with leading zeros (e.g., "05", "00")
- **FR-004**: System MUST display the title "Sự kiện sẽ bắt đầu sau" above the countdown timer
- **FR-005**: When countdown reaches 0, system MUST redirect user to the main page (homepage)
- **FR-006**: System MUST render the background artwork image with gradient overlay
- **FR-007**: Digit cards MUST use glass-morphism effect (gradient background, border, backdrop-blur, opacity)
- **FR-008**: Page MUST be standalone — no header, footer, or navigation elements
- **FR-009**: Target event datetime MUST be configurable (not hardcoded) — via environment variable or data constant

### Technical Requirements

- **TR-001**: Page MUST load within 2 seconds on 3G connection (lightweight, no heavy data fetching)
- **TR-002**: MUST use Next.js Image component for background image with `priority` loading
- **TR-003**: MUST be compatible with Cloudflare Workers runtime
- **TR-004**: Client Component required for countdown timer (setInterval/realtime updates)
- **TR-005**: MUST use Tailwind CSS for styling following design tokens in design-style.md
- **TR-006**: Route segment MUST have `error.tsx` boundary and `loading.tsx` (per constitution VI)
- **TR-007**: Font "Digital Numbers" MUST be loaded (local font file or Google Fonts) with monospace fallback
- **TR-008**: Mobile-first CSS approach with Tailwind responsive utilities (per constitution IV)

### Key Entities *(if feature involves data)*

- **EventConfig**: Target datetime for countdown calculation (reuse existing `EventConfig` type in `src/types/homepage.ts` if applicable)

---

## Data Requirements

### Input/Configuration

| Field | Type | Source | Description |
|---|---|---|---|
| targetDatetime | ISO 8601 string | ENV var or constant | Target event start datetime (UTC) |

### Display Fields

| Field | Format | Example | Description |
|---|---|---|---|
| days | 2-digit zero-padded | "00" | Days remaining |
| hours | 2-digit zero-padded | "05" | Hours remaining (0-23) |
| minutes | 2-digit zero-padded | "20" | Minutes remaining (0-59) |

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|---|---|---|---|
| N/A | - | No API needed — countdown uses client-side calculation from static target datetime | - |

> **Note**: Target datetime can be stored as a static constant or environment variable. No server-side API is needed for this page.

---

## State Management

### Local Component State

- `timeRemaining: { days: number; hours: number; minutes: number }` — Current countdown values
- `isExpired: boolean` — Whether countdown has reached 0

### Loading State

- `loading.tsx` — Dark background with centered skeleton for countdown timer

### Error State

- `error.tsx` — Error boundary with retry; "Không thể tải trang đếm ngược" message

### Global State

- None required — standalone page

### Cache Requirements

- Background image should use `priority` (above the fold, single hero image)
- Page can be statically generated if target datetime is compile-time constant, or force-dynamic if from ENV

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Countdown timer updates correctly every minute (verified by waiting 60+ seconds)
- **SC-002**: Countdown values match expected time remaining from target datetime (±1 minute tolerance)
- **SC-003**: Page renders correctly on 375px, 768px, and 1440px viewports
- **SC-004**: Page achieves Lighthouse performance score ≥ 95 (simple page, few assets)
- **SC-005**: Redirect occurs within 5 seconds of countdown reaching 0

---

## Out of Scope

- Seconds display in countdown (design only shows Days, Hours, Minutes)
- Sound effects or advanced animations on countdown change
- User authentication (this page is shown to all visitors, pre-event)
- Multi-language support for title/labels (Vietnamese only per design)
- Admin panel to configure target datetime (set via code/ENV)

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] Background image asset available (`public/images/bg-keyvisual.webp` — reuse from homepage)
- [ ] "Digital Numbers" font file sourced and available
- [ ] Target event datetime confirmed (currently using existing `EventConfig` date: `26/12/2025`)
- [x] Screen flow documented (`.momorph/SCREENFLOW.md` — will be updated)

---

## Notes

- Trang này hiển thị trước khi sự kiện SAA 2025 bắt đầu. Cần logic điều kiện để quyết định khi nào hiển thị countdown vs. trang chính.
- Có thể triển khai dưới dạng middleware check: nếu `new Date() < eventDate` → redirect mọi request đến `/countdown`; ngược lại → hiển thị homepage bình thường.
- Font "Digital Numbers" tạo hiệu ứng LED 7-segment. Cần tìm font file phù hợp (Google Fonts có font tương tự, hoặc dùng local font).
- Countdown precision: chỉ cần cập nhật mỗi phút (không cần seconds). Tuy nhiên, setInterval mỗi 1 giây sẽ cho UX mượt hơn khi minutes chuyển đổi.
- Background image có thể reuse `/images/bg-keyvisual.webp` từ homepage — cùng artwork "ROOT FURTHER".
- Gradient overlay có góc 18deg (khác homepage 12deg).
- Existing code reference: Homepage đã có `Countdown` component (`src/components/homepage/countdown.tsx`) nhưng thiết kế khác. Countdown prelaunch page cần component riêng do layout fullscreen và style khác biệt (LED digits vs. simple text).
