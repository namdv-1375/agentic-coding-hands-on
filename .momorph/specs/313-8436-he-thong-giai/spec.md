# Feature Specification: Hệ thống giải thưởng SAA 2025

**Frame ID**: `313:8436`
**Frame Name**: `Hệ thống giải`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-13
**Status**: Draft

---

## Overview

Trang "Hệ thống giải thưởng" hiển thị toàn bộ thông tin về các hạng mục giải thưởng trong chương trình Sun* Annual Awards (SAA) 2025. Trang bao gồm: hero banner, tiêu đề, danh sách 6 giải thưởng (Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP) với navigation sidebar, và phần quảng bá Sun* Kudos. Đây là trang thông tin tĩnh (read-only), mục đích chính là truyền thông nội bộ về hệ thống giải thưởng.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Xem tổng quan hệ thống giải thưởng (Priority: P1)

Nhân viên Sun* truy cập trang để xem tổng quan tất cả các hạng mục giải thưởng SAA 2025, bao gồm mô tả, số lượng giải và giá trị giải thưởng.

**Why this priority**: Đây là mục đích chính của trang — cung cấp thông tin đầy đủ về hệ thống giải thưởng cho toàn bộ nhân viên.

**Independent Test**: Truy cập trang, scroll qua tất cả 6 hạng mục giải, xác nhận mỗi hạng mục hiển thị đầy đủ thông tin (hình ảnh, tiêu đề, mô tả, số lượng, giá trị).

**Acceptance Scenarios**:

1. **Given** người dùng đã đăng nhập, **When** truy cập trang "Hệ thống giải", **Then** hiển thị hero banner với artwork "ROOT FURTHER", tiêu đề "Hệ thống giải thưởng SAA 2025", và danh sách 6 hạng mục giải thưởng.
2. **Given** trang đã tải xong, **When** scroll xuống, **Then** mỗi hạng mục giải hiển thị: hình ảnh biểu tượng (336x336px), tiêu đề giải, đoạn mô tả, số lượng giải thưởng, và giá trị giải thưởng (VNĐ).
3. **Given** trang hiển thị, **When** xem hạng mục "Top Talent", **Then** hiển thị: số lượng = 10 (Đơn vị), giá trị = 7.000.000 VNĐ cho mỗi giải thưởng.
4. **Given** trang hiển thị, **When** xem hạng mục "Signature 2025 - Creator", **Then** hiển thị 2 mức giá trị: 5.000.000 VNĐ (cho cá nhân) và 8.000.000 VNĐ (cho tập thể).

---

### User Story 2 - Điều hướng nhanh giữa các giải thưởng bằng sidebar menu (Priority: P1)

Nhân viên muốn xem nhanh một hạng mục giải cụ thể mà không cần scroll toàn bộ trang.

**Why this priority**: Navigation sidebar là tính năng tương tác chính của trang, giúp người dùng truy cập nhanh thông tin cần thiết.

**Independent Test**: Click vào từng mục trong sidebar, xác nhận trang cuộn mượt đến đúng hạng mục giải tương ứng và mục đang chọn được highlight.

**Acceptance Scenarios**:

1. **Given** trang đã tải, **When** nhìn cột bên trái, **Then** hiển thị sidebar menu với 6 mục: "Top Talent", "Top Project", "Top Project Leader", "Best Manager", "Signature 2025 - Creator", "MVP".
2. **Given** sidebar hiển thị, **When** click vào mục "Best Manager", **Then** trang cuộn mượt (smooth scroll) đến phần "Best Manager" và mục "Best Manager" trong sidebar chuyển sang trạng thái active (underline vàng, text vàng #FFEA9E).
3. **Given** mục "Top Talent" đang active, **When** click vào mục "MVP", **Then** "Top Talent" mất trạng thái active, "MVP" chuyển sang active, trang cuộn đến phần MVP.
4. **Given** người dùng đang scroll thủ công qua các giải, **When** phần "Top Project Leader" xuất hiện trong viewport, **Then** sidebar tự động cập nhật trạng thái active cho mục "Top Project Leader".

---

### User Story 3 - Truy cập trang Sun* Kudos (Priority: P2)

Nhân viên quan tâm đến phong trào ghi nhận Sun* Kudos và muốn xem chi tiết.

**Why this priority**: Sun* Kudos là chương trình bổ sung, CTA "Chi tiết" là điểm tương tác duy nhất dẫn ra trang khác.

**Independent Test**: Scroll đến phần Sun* Kudos, click nút "Chi tiết", xác nhận điều hướng đến trang chi tiết Sun* Kudos.

**Acceptance Scenarios**:

1. **Given** trang đã tải, **When** scroll đến cuối danh sách giải thưởng, **Then** hiển thị khối "Sun* Kudos" với tiêu đề, mô tả, hình minh họa KUDOS, và nút "Chi tiết".
2. **Given** phần Sun* Kudos hiển thị, **When** click nút "Chi tiết", **Then** điều hướng đến trang chi tiết Sun* Kudos.
3. **Given** phần Sun* Kudos hiển thị, **When** hover nút "Chi tiết", **Then** nút có hiệu ứng hover nhẹ (thay đổi độ sáng/elevation).

---

### User Story 4 - Responsive trên mobile/tablet (Priority: P2)

Nhân viên truy cập trang từ thiết bị di động hoặc tablet để xem thông tin giải thưởng.

**Why this priority**: Đảm bảo thông tin có thể tiếp cận từ mọi thiết bị.

**Independent Test**: Truy cập trang trên các viewport khác nhau (375px, 768px, 1440px), xác nhận layout thích ứng phù hợp.

**Acceptance Scenarios**:

1. **Given** viewport < 768px (mobile), **When** xem trang, **Then** sidebar menu ẩn hoặc chuyển thành horizontal tabs, award cards hiển thị dạng stack (ảnh trên, nội dung dưới), full-width.
2. **Given** viewport 768-1024px (tablet), **When** xem trang, **Then** layout co giãn phù hợp, sidebar thu hẹp hoặc chuyển horizontal, content vẫn đọc được.
3. **Given** viewport ≥ 1025px (desktop), **When** xem trang, **Then** hiển thị đúng thiết kế gốc: sidebar bên trái, award cards bên phải dạng row.

---

### Edge Cases

- Hình ảnh giải thưởng không tải được? → Hiển thị placeholder/fallback image với alt text mô tả giải.
- Nội dung mô tả giải quá dài? → Text được justify và không bị overflow; container tự giãn chiều cao.
- Người dùng chưa đăng nhập? → Middleware redirect về `/login` (per constitution V — Authorization).
- Trang tải chậm? → `loading.tsx` hiển thị skeleton cho award cards (per constitution VI — `loading.tsx` MUST be used).
- API trả về lỗi? → `error.tsx` boundary hiển thị error message với retry button (per constitution VI — `error.tsx` MUST exist).
- Sidebar scroll-spy conflict? → Khi programmatic scroll đang diễn ra, disable IntersectionObserver updates tạm thời (dùng `isScrolling` flag).
- Browser không support `backdrop-filter`? → Fallback to solid semi-transparent background `rgba(0,16,26,0.85)`.
- Award data rỗng (0 categories)? → Hiển thị empty state message "Chưa có thông tin giải thưởng".

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|---|---|---|---|
| Header Navigation Bar | (shared) | Fixed top bar 80px: Logo, nav links ("About SAA 2025", "Award Information" [active], "Sun* Kudos"), notification bell, language selector, user avatar | Nav links → navigate to other pages; Bell → notifications; Language → dropdown; Avatar → profile |
| Hero Banner (Keyvisual) | 313:8437 | Banner artwork 1440x547px với gradient overlay, "ROOT FURTHER" text | Static, không click |
| Title Section | 313:8453 | Sub-title "Sun* Annual Awards 2025" + divider + main title "Hệ thống giải thưởng SAA 2025" | Static |
| Sidebar Navigation | 313:8459 | 6 menu items (sticky, highlight active with gold underline + text). Items: Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP | Click → smooth scroll to section; Keyboard: Tab to focus, Enter to activate, Arrow Up/Down to navigate items |
| Top Talent Card | 313:8467 | Hình + nội dung: 10 giải (Đơn vị), 7M VNĐ/giải | Static |
| Top Project Card | 313:8468 | Hình + nội dung: 02 giải (Tập thể), 15M VNĐ | Static |
| Top Project Leader Card | 313:8469 | Hình + nội dung: 03 giải (Cá nhân), 7M VNĐ | Static |
| Best Manager Card | 313:8470 | Hình + nội dung: 01 giải (Cá nhân), 10M VNĐ | Static |
| Signature 2025 Card | 313:8471 | Hình + nội dung: 01 giải, 2 mức giá: 5M (cho cá nhân) "Hoặc" 8M (cho tập thể) | Static |
| MVP Card | 313:8510 | Hình + nội dung: 01 giải (Cá nhân), 15M VNĐ | Static |
| Sun* Kudos Block | 335:12023 | Card quảng bá: sub-label "ĐIỂM MỚI CỦA SAA 2025", label "Phong trào ghi nhận", title "Sun* Kudos", description, KUDOS graphic, CTA button | Click "Chi tiết" → navigate |
| CTA Button "Chi tiết" | I335:12023;313:8426 | Nút gold 127x56px với icon arrow-right | Click → navigate to Sun* Kudos page; Hover → brightness change |
| Footer | (shared) | Logo (69x64), nav links ("About SAA 2025", "Award Information", "Sun* Kudos", "Tiêu chuẩn chung"), copyright "Bản quyền thuộc về Sun* © 2025" | Nav links → navigate to respective pages |

### Navigation Flow

- From: Header navigation (tab "Award Information" — active state) from any authenticated page
- To: Sun* Kudos page (via "Chi tiết" CTA button); Other SAA pages via header/footer nav links
- Triggers: Click sidebar menu items (smooth scroll within page), Click "Chi tiết" (navigate to Sun* Kudos), Click header/footer nav links (navigate to other pages)
- Deep link: Each award section should have an anchor ID (e.g. `/awards#top-talent`) for direct linking

### Visual Requirements

- Responsive breakpoints: Mobile (<768px), Tablet (768-1024px), Desktop (>1024px)
- Mobile-first approach: base styles target mobile, progressively enhance (per constitution IV)
- Animations/Transitions: Smooth scroll on sidebar click, hover effects on nav items and CTA button
- Accessibility:
  - WCAG AA compliance (color contrast: gold #FFEA9E on #00101A = passes AA)
  - Alt text on all images (award badges, keyvisual, logos)
  - Keyboard navigation: Tab through sidebar items, Enter to activate, Arrow keys to move between items
  - Focus states: visible focus ring on all interactive elements (sidebar items, CTA button, header nav links)
  - Screen reader: Semantic HTML (`nav`, `main`, `section`, `article`), proper heading hierarchy (h1 for page title, h2 for award names)
  - Touch targets: minimum 44x44px on mobile (per constitution IV)
- See `design-style.md` for complete visual specifications

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display 6 award categories with complete information (image, title, description, quantity, prize value)
- **FR-002**: System MUST provide a sticky sidebar navigation that scrolls to the corresponding award section on click
- **FR-003**: System MUST highlight the active sidebar menu item based on current scroll position (IntersectionObserver)
- **FR-004**: System MUST display the hero banner with "ROOT FURTHER" artwork and gradient overlay
- **FR-005**: System MUST display the "Sun* Kudos" promotional block with a functional "Chi tiết" CTA button
- **FR-006**: System MUST render award data from a data source (static or API) — NOT hardcoded in JSX
- **FR-007**: System MUST support smooth scrolling between award sections
- **FR-008**: "Signature 2025 - Creator" card MUST display two prize value tiers (cá nhân / tập thể) separated by "Hoặc"
- **FR-009**: System MUST display Header with nav links ("About SAA 2025", "Award Information" [active], "Sun* Kudos"), notification bell, language selector, and user avatar
- **FR-010**: System MUST display Footer with logo, nav links, and copyright text
- **FR-011**: Each award section MUST have an anchor ID for deep linking (e.g. `#top-talent`)
- **FR-012**: Sun* Kudos block MUST display sub-label "ĐIỂM MỚI CỦA SAA 2025" above the main title

### Technical Requirements

- **TR-001**: Page MUST load within 3 seconds on 3G connection (images lazy-loaded, optimized)
- **TR-002**: MUST use Next.js Image component for all images with proper sizing and formats
- **TR-003**: MUST be compatible with Cloudflare Workers runtime (no Node.js-only APIs)
- **TR-004**: MUST follow Server Component pattern (default); Client Component only for sidebar scroll interaction
- **TR-005**: MUST use Tailwind CSS for styling, following design tokens in design-style.md
- **TR-006**: Route segment MUST have `error.tsx` boundary and `loading.tsx` for streaming (per constitution VI)
- **TR-007**: MUST use semantic HTML elements (`nav`, `main`, `section`, `article`, proper heading hierarchy)
- **TR-008**: Mobile-first CSS approach with Tailwind responsive utilities `sm:`, `md:`, `lg:` (per constitution IV)

### Key Entities *(if feature involves data)*

- **Award**: Represents a single award category (name, description, image, quantity, unit type, prize values)
- **AwardPrize**: Prize value with type indicator (cá nhân / tập thể / mỗi giải thưởng)

---

## Data Model

### Award Category Data Structure

```typescript
interface AwardCategory {
  id: string;
  slug: string;                  // for scroll anchor (e.g. "top-talent")
  title: string;                 // e.g. "Top Talent"
  description: string;           // multi-paragraph plain text (justify-aligned, may be 5+ lines)
  imageUrl: string;              // award badge/icon image (336x336px)
  quantity: number;              // e.g. 10
  quantityUnit: string;          // "Đơn vị" | "Tập thể" | "Cá nhân"
  prizes: AwardPrize[];          // one or more prize tiers
}

interface AwardPrize {
  amount: string;                // e.g. "7.000.000 VNĐ" (displayed large, gold)
  label: string;                 // e.g. "cho mỗi giải thưởng" (displayed BELOW amount, small, white)
}

// Layout order within each prize section:
// "Giá trị giải thưởng:" (label, gold)
// "7.000.000 VNĐ" (amount, gold, large)
// "cho mỗi giải thưởng" (sub-label, white, small — below amount)
```

### Award Data

| Award | Quantity | Unit | Prize(s) |
|---|---|---|---|
| Top Talent | 10 | Đơn vị | 7.000.000 VNĐ (mỗi giải) |
| Top Project | 02 | Tập thể | 15.000.000 VNĐ (mỗi giải) |
| Top Project Leader | 03 | Cá nhân | 7.000.000 VNĐ |
| Best Manager | 01 | Cá nhân | 10.000.000 VNĐ |
| Signature 2025 - Creator | 01 | Cá nhân + Tập thể | 5.000.000 VNĐ (cá nhân), 8.000.000 VNĐ (tập thể) |
| MVP (Most Valuable Person) | 01 | Cá nhân | 15.000.000 VNĐ |

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|---|---|---|---|
| /api/awards | GET | Fetch award categories data (title, description, quantity, prizes) | Predicted/New |
| /api/awards/images/[id] | GET | Fetch award badge images | Predicted/New |

> **Note**: Given this is primarily a static informational page, data could also be stored as static JSON/constants instead of API endpoints. Decision depends on whether award data changes frequently.

---

## State Management

### Local Component State

- `activeAwardId: string` — Currently active/visible award section (for sidebar highlight)
- `isScrolling: boolean` — Flag to prevent scroll-spy conflicts during programmatic scrolling

### Loading State

- `loading.tsx` — Skeleton UI matching the award cards layout (6 skeleton cards with placeholder image + text blocks)
- Hero banner and title section can render immediately (static content)
- Award images use `Next.js Image` with `loading="lazy"` and blur placeholder

### Error State

- `error.tsx` — Error boundary with message "Không thể tải thông tin giải thưởng" and retry button
- Fallback for individual image load failure: placeholder image with award name as alt text

### Global State

- None required — this is a read-only informational page

### Cache Requirements

- Award images should be cached aggressively (immutable content)
- Page can be statically generated (SSG) or ISR if data comes from API
- Header/Footer components are shared — should be in layout.tsx

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 6 award categories render with complete information (100% data coverage)
- **SC-002**: Sidebar navigation click scrolls to correct section within 500ms
- **SC-003**: Active sidebar state matches visible section accurately (IntersectionObserver threshold ≥ 0.5)
- **SC-004**: Page achieves Lighthouse performance score ≥ 90 on desktop
- **SC-005**: Page renders correctly on viewports 375px, 768px, and 1440px wide

---

## Out of Scope

- Nomination/voting functionality for awards
- Admin panel for editing award information
- Animation effects on award images (beyond static glow shadow)
- Multi-language content translation (page content is in Vietnamese only for now; language selector in header is a shared component handled separately)
- User comments or reactions on award categories

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/API.yml`)
- [ ] Database design completed (`.momorph/database.sql`)
- [x] Screen flow documented (`.momorph/SCREENFLOW.md`)
- [ ] Award images and keyvisual artwork assets provided
- [ ] Sun* Kudos page target URL confirmed

---

## Notes

- Trang này chủ yếu là informational/static — có thể dùng SSG (Static Site Generation) để tối ưu performance
- Sidebar navigation nên dùng IntersectionObserver API để track active section, kết hợp với `scroll-behavior: smooth`
- Dữ liệu giải thưởng nên được tách thành data file/constant để dễ maintain, tránh hardcode trong component
- Font Montserrat (primary) load từ Google Fonts; SVN-Gotham (decorative, chỉ dùng cho KUDOS watermark) cần local font file
- Glass-morphism effect (`backdrop-filter: blur(32px)`) trên award content cards cần kiểm tra trên các browser cũ
- Award picture frames dùng `mix-blend-mode: screen` để tạo hiệu ứng phát sáng trên nền tối
