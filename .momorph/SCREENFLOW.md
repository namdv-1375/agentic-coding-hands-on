# Screen Flow

Figma file: `9ypp4enmFmdK3YAFJLIu6C`

## Screens

| Screen Name | Frame ID | Entry Points | Exit Points | Key Interactions |
|---|---|---|---|---|
| Login | `662:14387` | Direct URL `/login`; Redirect from any protected route (unauthenticated users) | Successful Google OAuth login → protected home page | "LOGIN With Google" button (Google OAuth via Supabase); Language selector (A.2) opens dropdown to switch language → `721:4942` "Dropdown-ngon ngu" |
| Hệ thống giải | `313:8436` | Header nav "Award Information" tab (from any page) | Sun* Kudos page (via "Chi tiết" CTA button) | Sidebar menu (6 items) → smooth scroll to award section; IntersectionObserver updates active menu item on scroll |
| Countdown Prelaunch | `2268:35127` | Direct URL `/countdown` or redirect when event hasn't started | Auto-redirect to homepage when countdown reaches 0 | Realtime countdown timer (Days, Hours, Minutes) with LED-style digit cards; No navigation (standalone) |
| Viết Kudo | `520:11602` | "Gửi lời cảm ơn..." button on profile page; Kudos section CTA | Close modal (cancel or successful submit) | Modal form: search recipient (autocomplete), enter title, rich text editor with @ mention, hashtag chips (1-5), image upload (0-5), anonymous checkbox; "Hủy" cancels, "Gửi" validates & submits |

## Screen Details

### Login (`662:14387`)

**Components:**
- Header with logo and language selector
- Hero section with "ROOT FURTHER" key visual
- "LOGIN With Google" button (Google OAuth via Supabase)
- Footer with copyright

**Navigation Flows:**
- **Entry:** Direct URL `/login` or redirect from any protected route (unauthenticated users)
- **Exit:** After successful Google OAuth login → redirects to protected home page

**Linked Frames:**
- Language selector dropdown: `721:4942` ("Dropdown-ngon ngu")

---

### Hệ thống giải (`313:8436`)

**Components:**
- Header navigation bar (shared, fixed top, semi-transparent dark bg)
- Hero banner "ROOT FURTHER" keyvisual (1440x547px with gradient overlay)
- Title section: "Sun* Annual Awards 2025" + "Hệ thống giải thưởng SAA 2025"
- Sidebar navigation menu (6 award categories, sticky, scroll-spy active state)
- Award cards x6 (image 336x336 + content card with glass-morphism: title, description, quantity, prize value)
  - Top Talent: 10 giải, 7M VNĐ/giải
  - Top Project: 02 giải (Tập thể), 15M VNĐ
  - Top Project Leader: 03 giải (Cá nhân), 7M VNĐ
  - Best Manager: 01 giải (Cá nhân), 10M VNĐ
  - Signature 2025 - Creator: 01 giải, 5M (cá nhân) / 8M (tập thể)
  - MVP: 01 giải, 15M VNĐ
- Sun* Kudos promotional block (title, description, KUDOS graphic, "Chi tiết" CTA button)
- Footer (shared, logo, nav links, copyright)

**Navigation Flows:**
- **Entry:** Header nav "Award Information" tab from any authenticated page
- **Exit:** "Chi tiết" button → Sun* Kudos detail page; Header nav links → other pages

**Linked Frames:**
- Sun* Kudos page (via CTA "Chi tiết" button)
- Header nav links to other SAA pages (About SAA 2025, Sun* Kudos, Tiêu chuẩn chung)

---

### Countdown Prelaunch (`2268:35127`)

**Components:**
- Background image: "ROOT FURTHER" artwork (fullscreen cover)
- Gradient overlay: 18deg dark gradient
- Title: "Sự kiện sẽ bắt đầu sau" (centered, white, Montserrat 36px bold)
- Countdown timer: 3 units (DAYS, HOURS, MINUTES)
  - Each unit: 2 digit cards (glass-morphism, LED-style "Digital Numbers" font) + label
  - Digit cards: 77x123px, gradient bg, gold border (#FFEA9E), backdrop-blur, opacity 0.5
- No header, no footer, no navigation (standalone page)

**Navigation Flows:**
- **Entry:** Direct URL `/countdown`; or middleware redirect when current time < event start time
- **Exit:** Auto-redirect to homepage `/` when countdown reaches 0

**Linked Frames:**
- None (standalone prelaunch page)

---

### Viết Kudo (`520:11602`)

**Components:**
- Modal overlay (dark, rgba(0,16,26,0.8))
- Modal container (752px, bg #FFF8E1, radius 24px, padding 40px)
- Title: "Gửi lời cám ơn và ghi nhận đến đồng đội" (32px Montserrat bold)
- Người nhận: Search dropdown (autocomplete) with label + required asterisk
- Danh hiệu: Text input with helper text ("Ví dụ: Người truyền động lực cho tôi")
- Rich text editor: Toolbar (Bold, Italic, Strikethrough, List, Link, Quote) + "Tiêu chuẩn cộng đồng" link + textarea with @ mention support
- Hashtag section: Label + "+ Hashtag" button + chips (required, max 5)
- Image section: Thumbnails (80x80px) with red delete buttons + "+ Image" button (optional, max 5)
- Anonymous checkbox: "Gửi lời cám ơn và ghi nhận ẩn danh"
- Action buttons: "Hủy" (outlined + close icon) and "Gửi" (primary, bg #FFEA9E + send icon)

**Navigation Flows:**
- **Entry:** Click "Gửi lời cảm ơn và ghi nhận tới [Name]" button on user profile page; or Kudos section CTA
- **Exit:** Click "Hủy" → close modal, discard changes; Click "Gửi" → validate, submit, close on success

**Linked Frames:**
- User profile page (background behind modal)
- "Tiêu chuẩn cộng đồng" link → community standards page (TBD)
