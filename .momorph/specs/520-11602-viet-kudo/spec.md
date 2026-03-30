# Feature Specification: Viết Kudo (Write Kudos)

**Frame ID**: `520:11602`
**Frame Name**: `Viết Kudo`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-19
**Status**: Draft

---

## Overview

Modal dialog cho phép người dùng gửi lời cảm ơn và ghi nhận (Kudos) đến đồng đội trong hệ thống Sun* Annual Awards 2025. Modal bao gồm form nhập liệu với các trường: chọn người nhận, đặt danh hiệu, viết nội dung (rich text editor), gắn hashtag, đính kèm ảnh, và tùy chọn gửi ẩn danh.

![Viết Kudo](https://momorph.ai/api/images/9ypp4enmFmdK3YAFJLIu6C/520:11602/2a59143b0305d622e49b962fdf2cb2c7.png)

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Gửi Kudos cho đồng đội (Priority: P1)

Người dùng đã đăng nhập muốn gửi lời cảm ơn và ghi nhận đến một đồng đội cụ thể, bao gồm chọn người nhận, đặt danh hiệu, viết nội dung, và gắn hashtag.

**Why this priority**: Đây là chức năng cốt lõi của màn hình - nếu không gửi được Kudos thì toàn bộ modal không có giá trị sử dụng.

**Independent Test**: Mở modal → điền đầy đủ các trường bắt buộc → nhấn Gửi → xác nhận Kudos được tạo thành công.

**Acceptance Scenarios**:

1. **Given** modal Viết Kudo đã mở, **When** người dùng điền đầy đủ Người nhận + Danh hiệu + Nội dung + Hashtag rồi nhấn "Gửi", **Then** hệ thống validate thành công, gửi dữ liệu, hiển thị loading, và đóng modal khi thành công.
2. **Given** modal Viết Kudo đã mở, **When** người dùng nhấn "Gửi" mà chưa điền đủ trường bắt buộc, **Then** nút "Gửi" bị disabled hoặc hiển thị thông báo lỗi tại các trường còn thiếu.
3. **Given** modal Viết Kudo đã mở, **When** người dùng gõ vào trường Người nhận, **Then** hệ thống hiển thị dropdown gợi ý lọc theo ký tự nhập (autocomplete).

---

### User Story 2 - Soạn nội dung Kudos với rich text (Priority: P1)

Người dùng muốn viết lời cảm ơn có định dạng (in đậm, in nghiêng, gạch ngang, danh sách, liên kết, trích dẫn) và nhắc đến đồng nghiệp bằng "@".

**Why this priority**: Nội dung là phần quan trọng nhất của Kudos - cần có rich text để tạo bài viết có ý nghĩa.

**Independent Test**: Mở modal → nhập nội dung với định dạng khác nhau → sử dụng @ mention → xác nhận nội dung được lưu đúng.

**Acceptance Scenarios**:

1. **Given** đang ở trường nhập nội dung, **When** người dùng chọn text và nhấn nút Bold/Italic/Strikethrough, **Then** text được áp dụng định dạng tương ứng.
2. **Given** đang nhập nội dung, **When** người dùng gõ "@" + tên, **Then** hệ thống hiển thị dropdown gợi ý danh sách đồng nghiệp để mention.
3. **Given** đang nhập nội dung, **When** người dùng nhấn nút list/link/quote trên toolbar, **Then** định dạng tương ứng được áp dụng.

---

### User Story 3 - Đính kèm ảnh cho Kudos (Priority: P2)

Người dùng muốn thêm ảnh minh họa vào bài Kudos để tăng tính sinh động.

**Why this priority**: Ảnh là tùy chọn, không bắt buộc, nhưng tăng trải nghiệm sử dụng.

**Independent Test**: Mở modal → nhấn "+ Image" → chọn ảnh → xác nhận thumbnail hiển thị → xóa ảnh → xác nhận ảnh bị loại bỏ.

**Acceptance Scenarios**:

1. **Given** chưa có ảnh nào, **When** người dùng nhấn "+ Image", **Then** mở file picker để chọn ảnh, sau đó hiển thị thumbnail.
2. **Given** đã thêm 5 ảnh, **When** nhìn vào phần Image, **Then** nút "+ Image" bị ẩn.
3. **Given** đã có ảnh đính kèm, **When** người dùng nhấn "x" trên thumbnail, **Then** ảnh bị xóa khỏi danh sách.

---

### User Story 4 - Gửi Kudos ẩn danh (Priority: P2)

Người dùng muốn gửi lời cảm ơn mà không hiển thị danh tính của mình.

**Why this priority**: Tính năng bổ sung giúp người dùng thoải mái hơn khi gửi Kudos.

**Independent Test**: Mở modal → tick checkbox "Gửi ẩn danh" → điền form → gửi → xác nhận Kudos không hiển thị tên người gửi.

**Acceptance Scenarios**:

1. **Given** modal đang mở, **When** người dùng tick checkbox "Gửi lời cám ơn và ghi nhận ẩn danh", **Then** chế độ ẩn danh được bật.
2. **Given** chế độ ẩn danh đang bật, **When** người dùng bỏ tick, **Then** chế độ ẩn danh bị tắt.

---

### User Story 5 - Hủy viết Kudos (Priority: P3)

Người dùng muốn hủy bỏ thao tác viết Kudos và đóng modal.

**Why this priority**: Chức năng hỗ trợ UX cơ bản, đơn giản nhưng cần thiết.

**Independent Test**: Mở modal → điền nội dung → nhấn "Hủy" → xác nhận modal đóng và dữ liệu không được gửi.

**Acceptance Scenarios**:

1. **Given** modal đang mở với dữ liệu đã nhập, **When** người dùng nhấn "Hủy", **Then** modal đóng lại và mọi thay đổi bị hủy bỏ.

---

### User Story 6 - Gắn Hashtag cho Kudos (Priority: P1)

Người dùng muốn gắn hashtag để phân loại Kudos.

**Why this priority**: Hashtag là trường bắt buộc, cần thiết cho việc phân loại và tìm kiếm Kudos.

**Independent Test**: Mở modal → nhấn "+ Hashtag" → chọn/nhập hashtag → xác nhận chip hiển thị → xóa chip.

**Acceptance Scenarios**:

1. **Given** chưa có hashtag nào, **When** người dùng nhấn "+ Hashtag", **Then** mở dropdown để chọn hoặc nhập hashtag mới, tạo chip khi hoàn thành.
2. **Given** đã có hashtag, **When** người dùng nhấn "x" trên chip, **Then** hashtag bị xóa.
3. **Given** đã có 5 hashtag, **When** người dùng cố thêm, **Then** không cho phép thêm (tối đa 5).

---

### Edge Cases

- Khi mạng bị lỗi giữa lúc gửi Kudos → hiển thị thông báo lỗi, giữ nguyên dữ liệu form.
- Khi người nhận không tồn tại trong hệ thống → dropdown hiển thị "Không tìm thấy kết quả".
- Khi nội dung quá dài → cần xác định giới hạn ký tự (xem Clarification Q1).
- Khi file ảnh không hợp lệ (định dạng không hỗ trợ) → hiển thị thông báo lỗi, không thêm vào danh sách.
- Khi file ảnh vượt quá kích thước cho phép → hiển thị thông báo lỗi (xem Clarification Q2).
- Khi người dùng nhấn ngoài modal → xác định có đóng modal hay không (xem Clarification Q3).
- Khi người dùng thêm hashtag trùng → không cho phép thêm, hiển thị thông báo hashtag đã tồn tại.
- Khi người dùng tự gửi Kudos cho chính mình → xác định có cho phép không (xem Clarification Q4).
- Khi gửi thành công → hiển thị toast/notification thành công trước khi đóng modal (xem Clarification Q5).
- Khi ẩn danh được bật → xác định có hiển thị thêm trường nhập tên ẩn danh không (design item G mô tả: "Bật: Hiển thị text field điền tên ẩn danh") (xem Clarification Q6).

---

## Data Requirements

### Input Fields

| Field | Type | Required | Validation | Max Length | Default |
|-------|------|----------|------------|-----------|---------|
| Người nhận (Receiver) | autocomplete select | Yes | Must select from dropdown; min 1 char to trigger search | - | Empty |
| Danh hiệu (Title) | text input | Yes | Non-empty string | TBD (Q1) | Empty |
| Nội dung (Content) | rich text (HTML/JSON) | Yes | Non-empty; supports bold, italic, strikethrough, list, link, quote, @ mention | TBD (Q1) | Empty |
| Hashtag | tag select/input | Yes | Min 1, Max 5; no duplicates | - | Empty |
| Image | file upload | No | Max 5 files; JPEG, PNG, GIF, WebP; max size TBD (Q2) | - | Empty |
| Gửi ẩn danh (Anonymous) | boolean checkbox | No | - | - | false (unchecked) |

### Display Fields

| Field | Source | Description |
|-------|--------|-------------|
| Modal title | Static | "Gửi lời cám ơn và ghi nhận đến đồng đội" |
| Danh hiệu helper text | Static | "Ví dụ: Người truyền động lực cho tôi.\nDanh hiệu sẽ hiển thị làm tiêu đề Kudos của bạn." |
| Content hint | Static | Bạn có thể "@ + tên" để nhắc tới đồng nghiệp khác |
| "Tiêu chuẩn cộng đồng" link | Static/Navigation | Link đỏ dẫn đến trang tiêu chuẩn cộng đồng |

---

## State Management

### Local Component State

| State | Type | Initial | Description |
|-------|------|---------|-------------|
| selectedReceiver | User \| null | null | Người nhận đã chọn |
| title | string | "" | Danh hiệu |
| content | RichTextContent | empty | Nội dung rich text |
| hashtags | string[] | [] | Danh sách hashtag đã chọn |
| images | File[] | [] | Danh sách ảnh đính kèm |
| isAnonymous | boolean | false | Chế độ ẩn danh |
| searchQuery | string | "" | Từ khóa tìm kiếm người nhận |

### Loading & Error States

| State | Trigger | UI Behavior |
|-------|---------|-------------|
| isSearching | Gõ vào trường Người nhận (debounce 300ms) | Hiển thị loading spinner trong dropdown |
| isSubmitting | Nhấn nút "Gửi" | Disable nút "Gửi", hiển thị loading indicator, disable toàn bộ form |
| isUploading | Chọn ảnh từ file picker | Hiển thị loading trên thumbnail slot |
| submitError | API trả lỗi khi gửi Kudos | Hiển thị toast/alert lỗi, giữ nguyên form data |
| uploadError | Upload ảnh thất bại | Hiển thị thông báo lỗi tại vị trí ảnh |
| validationErrors | Nhấn "Gửi" khi form không hợp lệ | Highlight trường lỗi với border đỏ (#CF1322) + error message |

### Form Validation State

- Nút "Gửi" MUST bị disabled khi: `!selectedReceiver || !title || !content || hashtags.length === 0`
- Validation chạy real-time (on change) cho trạng thái enabled/disabled nút Gửi
- Validation chi tiết (error messages) chạy on submit

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| Modal Overlay | Lớp phủ tối phía sau modal (bg: rgba(0,16,26,0.8)) | Click ngoài có thể đóng modal |
| Modal Container | Hộp thoại chính (752x1012px, bg cream #FFF8E1, radius 24px) | Scroll nếu nội dung dài |
| Title | "Gửi lời cám ơn và ghi nhận đến đồng đội" (32px, bold) | Chỉ hiển thị, không tương tác |
| Người nhận (Search) | Dropdown tìm kiếm autocomplete | Gõ để lọc, click để chọn |
| Danh hiệu (Input) | Text input với placeholder và helper text | Gõ để nhập danh hiệu |
| Rich Text Editor | Toolbar (B, I, S, List, Link, Quote) + Textarea | Các nút format, @ mention |
| "Tiêu chuẩn cộng đồng" Link | Link đỏ trên toolbar | Click mở tiêu chuẩn cộng đồng |
| Hashtag Section | Label + "+ Hashtag" button + chips | Thêm/xóa hashtag |
| Image Section | Thumbnails 80x80 + nút xóa đỏ + "+ Image" button | Upload/xóa ảnh |
| Anonymous Checkbox | Checkbox + label text | Toggle ẩn danh |
| "Hủy" Button | Nút outlined với icon close | Click đóng modal |
| "Gửi" Button | Nút primary vàng (#FFEA9E) với icon send | Click submit form |

> **Visual specs**: Xem chi tiết trong [design-style.md](./design-style.md)

### Navigation Flow

- **From**: Trang profile đồng đội → nút "Gửi lời cảm ơn và ghi nhận tới [Tên]"
- **To**: Đóng modal (quay lại trang trước) khi gửi thành công hoặc hủy
- **Triggers**: Click nút "Gửi lời cảm ơn...", hoặc nút Kudos trên trang khác

### Visual Requirements

- Responsive breakpoints: Mobile (< 768px), Tablet (768-1024px), Desktop (> 1024px) — per constitution IV
- Animations/Transitions: Modal fade-in/out (200ms), dropdown slide-down (150ms)
- Mobile-first approach: Base styles target mobile, progressively enhance for larger screens (per constitution IV)

### Accessibility Requirements

- **Focus trap**: Modal MUST trap focus within itself when open; Tab/Shift+Tab cycles through focusable elements
- **Keyboard**: Escape key MUST close modal; Enter MUST submit when focus on "Gửi" button
- **ARIA roles**: Modal container `role="dialog"` + `aria-modal="true"` + `aria-labelledby` pointing to title
- **Labels**: Every form field MUST have an associated `<label>` with `htmlFor`; required fields MUST have `aria-required="true"`
- **Screen reader**: Error messages MUST use `aria-live="polite"` for dynamic announcements
- **Touch targets**: All buttons and interactive elements MUST be at least 44x44px on mobile (per constitution IV)
- **Color contrast**: Text on #FFF8E1 background MUST meet WCAG AA 4.5:1 ratio — #00101A on #FFF8E1 passes (ratio ~18:1)

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST hiển thị modal Viết Kudo khi người dùng trigger hành động gửi Kudos
- **FR-002**: System MUST cho phép tìm kiếm và chọn người nhận thông qua autocomplete dropdown
- **FR-003**: System MUST cho phép nhập danh hiệu (title) cho Kudos
- **FR-004**: System MUST cung cấp rich text editor với Bold, Italic, Strikethrough, Ordered List, Link, Quote
- **FR-005**: System MUST hỗ trợ @ mention để nhắc tới đồng nghiệp trong nội dung
- **FR-006**: System MUST cho phép thêm tối đa 5 hashtag (bắt buộc tối thiểu 1)
- **FR-007**: System MUST cho phép đính kèm tối đa 5 ảnh (tùy chọn)
- **FR-008**: System MUST cho phép gửi ẩn danh thông qua checkbox
- **FR-009**: System MUST validate tất cả trường bắt buộc (Người nhận, Danh hiệu, Nội dung, Hashtag) trước khi gửi
- **FR-010**: System MUST disable nút "Gửi" khi các trường bắt buộc chưa điền đủ
- **FR-011**: System MUST đóng modal và hủy thay đổi khi nhấn "Hủy"
- **FR-012**: System MUST lưu nội dung rich text ở định dạng có cấu trúc (HTML hoặc JSON) để hiển thị lại đúng định dạng
- **FR-013**: System MUST sanitize nội dung rich text trước khi lưu để ngăn XSS (per constitution V)
- **FR-014**: System MUST hiển thị "Tiêu chuẩn cộng đồng" như link có thể click trên toolbar editor

### Technical Requirements

- **TR-001**: Rich text editor phải hỗ trợ real-time formatting (< 100ms phản hồi)
- **TR-002**: Autocomplete search phải debounce input (300ms) và trả kết quả trong < 500ms
- **TR-003**: Upload ảnh phải hỗ trợ các định dạng phổ biến (JPEG, PNG, GIF, WebP)
- **TR-004**: Dữ liệu form phải được gửi qua Server Action hoặc API Route Handler (theo constitution)
- **TR-005**: Supabase Auth phải được sử dụng để xác định người gửi
- **TR-006**: Rich text editor cần thư viện hỗ trợ (e.g. Tiptap, Lexical) — phải justify theo constitution VII (YAGNI) và VI (new dependencies)
- **TR-007**: Upload ảnh phải validate file type và size trên cả client và server (per constitution V — Input Validation)
- **TR-008**: Modal component phải là Client Component ("use client") vì cần client-side interactivity (per constitution VI)
- **TR-009**: API calls phải sử dụng Server Actions hoặc Route Handlers (per constitution VI)

### Key Entities *(if feature involves data)*

- **Kudo**: Bản ghi lời cảm ơn — gồm sender, receiver, title (danh hiệu), content (rich text), hashtags, images, is_anonymous
- **User**: Người dùng trong hệ thống — dùng cho sender và receiver
- **Hashtag**: Thẻ phân loại — liên kết many-to-many với Kudo
- **KudoImage**: Ảnh đính kèm — thuộc về một Kudo, tối đa 5

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| /api/kudos | POST | Tạo mới Kudos (gửi toàn bộ form data) | Predicted |
| /api/users/search | GET | Tìm kiếm người dùng cho autocomplete người nhận VÀ @ mention trong editor (query param: q) | Predicted |
| /api/hashtags | GET | Lấy danh sách hashtag có sẵn | Predicted |
| /api/upload | POST | Upload ảnh đính kèm (multipart/form-data) | Predicted |

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Người dùng có thể gửi Kudos thành công trong < 30 giây (không tính thời gian viết nội dung)
- **SC-002**: 100% trường bắt buộc được validate trước khi gửi - không có Kudos thiếu thông tin
- **SC-003**: Autocomplete search trả kết quả trong < 500ms với > 95% độ chính xác

---

## Out of Scope

- Chỉnh sửa Kudos đã gửi
- Xóa Kudos đã gửi
- Draft / Lưu nháp Kudos
- Thông báo realtime cho người nhận (xử lý ở feature khác)
- Quản lý hashtag (CRUD hashtag riêng)

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/API.yml`)
- [ ] Database design completed (`.momorph/database.sql`)
- [x] Screen flow documented (`.momorph/SCREENFLOW.md`)

---

## Clarification Needed

**Business Logic:**
- **Q1**: Giới hạn ký tự cho trường Danh hiệu và Nội dung là bao nhiêu? (Đề xuất: Danh hiệu 100 chars, Nội dung 2000 chars)
- **Q4**: Người dùng có được phép tự gửi Kudos cho chính mình không?
- **Q5**: Sau khi gửi Kudos thành công, có hiển thị toast/notification không? Nội dung gì?
- **Q6**: Design item G (Gửi ẩn danh) mô tả: khi bật ẩn danh sẽ "Hiển thị text field điền tên ẩn danh" — nhưng Figma frame hiện tại không thể hiện trường này. Có cần trường nhập tên ẩn danh không, hay chỉ đơn giản là ẩn tên người gửi?

**Design / Visual:**
- **Q2**: Giới hạn kích thước file ảnh upload là bao nhiêu MB? (Đề xuất: 5MB/file)
- **Q3**: Khi nhấn ngoài modal (vào overlay), có đóng modal không? Nếu có, có cần confirm dialog khi đã nhập dữ liệu?
- **Q7**: Link "Tiêu chuẩn cộng đồng" dẫn đến trang nào? Mở cùng tab hay tab mới?

**Technical:**
- **Q8**: Rich text content lưu ở định dạng nào? (HTML, Markdown, hay JSON như ProseMirror/Tiptap?)
- **Q9**: Hashtag là chọn từ danh sách có sẵn (predefined) hay người dùng có thể tạo mới?

---

## Notes

- Font chính: Montserrat (700 weight cho labels, headings) — xem design-style.md
- Màu nền modal: #FFF8E1 (cream/vàng nhạt) — tone ấm áp phù hợp theme cảm ơn
- "Tiêu chuẩn cộng đồng" là link đỏ (#E46060) trên toolbar → cần xác định nội dung và điểm đến (Q7)
- Danh hiệu hiển thị làm tiêu đề Kudos → cần thiết kế hiển thị ở trang Kudos feed
- Trường Danh hiệu có trên Figma frame — cần xác nhận schema backend đã hỗ trợ
- Constitution compliance notes: mobile-first CSS (base = mobile), "use client" required, Server Actions for data ops, XSS sanitization for rich text
