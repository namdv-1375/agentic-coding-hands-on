# Design Style: Sun* Kudos

**Frame ID**: `2940:13431`
**Frame Name**: `Sun* Kudos - Live board`
**Figma Link**: https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/2940:13431
**Extracted At**: 2026-03-18

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|---|---|---|---|
| --color-page-bg | #00101A | 100% | Page background (rgba(0, 16, 26, 1)) |
| --color-header-bg | #101417 | 80% | Header bar background (rgba(16, 20, 23, 0.8)) |
| --color-text-gold | #FFEA9E | 100% | Primary accent text (titles, active nav, stat numbers) |
| --color-text-white | #FFFFFF | 100% | Body text, navigation links, labels |
| --color-text-secondary | #999999 | 100% | Pagination text, secondary info (var(--Details-Text-Secondary-2)) |
| --color-border-gold | #998C5F | 100% | Border color for inputs, cards, buttons (var(--Details-Border)) |
| --color-card-highlight-bg | #FFF8E1 | 100% | Highlight Kudo card & All Kudos card background |
| --color-card-highlight-border | #FFEA9E | 100% | Highlight card border (4px solid) |
| --color-sidebar-bg | #00070C | 100% | Sidebar statistics container bg (var(--Details-Container-2)) |
| --color-button-secondary-bg | rgba(255, 234, 158, 0.10) | 10% | Secondary button/input background |
| --color-button-primary-bg | #FFEA9E | 100% | Primary CTA button (e.g., "Mo qua") |
| --color-button-primary-text | #00101A | 100% | Primary CTA button text |
| --color-heart-active | #FF0000 | 100% | Active heart icon |
| --color-heart-inactive | #999999 | 100% | Inactive heart icon |
| --color-kudos-logo-text | #DBD1C1 | 100% | KUDOS logo text color |
| --color-card-text | #00101A | 100% | Card body text (message, names on light cards) |
| --color-toast-bg | #1A1A1A | 100% | Toast notification background |
| --color-toast-success | #4CAF50 | 100% | Toast success icon color |

### Gradients

| Token Name | Value | Usage |
|---|---|---|
| --gradient-cover | `linear-gradient(25deg, #00101A 14.74%, rgba(0, 19, 32, 0.00) 47.8%)` | Keyvisual overlay gradient |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| --text-hero-title | Montserrat | 36px | 700 | 44px | 0 |
| --text-kudos-logo | SVN-Gotham | 139.78px | 400 | 34.95px | -13% |
| --text-section-title | Montserrat | 57px | 700 | 64px | -0.25px |
| --text-stat-label | Montserrat | 22px | 700 | 28px | 0 |
| --text-stat-value | Montserrat | 32px | 700 | 40px | 0 |
| --text-body | Montserrat | 20px | 700 | 32px | 0 |
| --text-nav | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-nav-sm | Montserrat | 14px | 700 | 20px | 0.1px |
| --text-button-cta | Montserrat | 22px | 700 | 28px | 0 |
| --text-sidebar-content | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-spotlight-title | Montserrat | 36px | 700 | 44px | 0 |
| --text-spotlight-search | Montserrat | 10.92px | 500 | 16.38px | 0.1px |
| --text-pagination | Montserrat | 16px | 700 | 24px | 0 |
| --text-sunner-desc | Montserrat | 14px | 500 | 20px | 0.1px |
| --text-category-tag | Montserrat | 14px | 700 | 20px | 0.5px |
| --text-timestamp | Montserrat | 14px | 500 | 20px | 0 |
| --text-hashtag | Montserrat | 16px | 700 | 24px | 0 |
| --text-toast | Montserrat | 14px | 700 | 20px | 0 |

### Spacing

| Token Name | Value | Usage |
|---|---|---|
| --spacing-page-x | 144px | Page horizontal padding |
| --spacing-section-gap | 120px | Gap between major sections (Bia frame) |
| --spacing-subsection-gap | 64px | Gap between subsections within Highlight area |
| --spacing-header-padding | 12px 144px | Header vertical/horizontal padding |
| --spacing-card-padding-highlight | 24px 24px 16px 24px | Highlight Kudo card padding |
| --spacing-card-padding-allkudos | 40px 40px 16px 40px | All Kudos card padding |
| --spacing-sidebar-padding | 24px | Sidebar statistics padding |
| --spacing-sidebar-list-padding | 24px 16px 24px 24px | Sidebar list padding |
| --spacing-footer-padding | 40px 90px | Footer padding |
| --spacing-buttons-gap | 8px | Gap between filter buttons |
| --spacing-carousel-nav-gap | 32px | Pagination controls gap |
| --spacing-content-gap | 16px | Gap within content frames |
| --spacing-allkudos-sidebar-gap | 80px | Gap between All Kudos list and sidebar |

### Border & Radius

| Token Name | Value | Usage |
|---|---|---|
| --radius-none | 0px | Page, header, section containers |
| --radius-sm | 4px | Navigation buttons, text buttons |
| --radius-md | 8px | Primary CTA button ("Mo qua") |
| --radius-lg | 24px | All Kudos post cards |
| --border-input | 1px solid #998C5F | Input fields, filter buttons, sidebar containers |
| --border-highlight-card | 4px solid #FFEA9E | Highlight Kudo card border |
| --border-avatar | 1.869px solid #FFF | Avatar circle border |
| --border-spotlight | 1px solid #998C5F | Spotlight board border |
| --border-spotlight-search | 0.682px solid #998C5F | Spotlight search field border |

### Shadows

| Token Name | Value | Usage |
|---|---|---|
| (none) | - | No box-shadows used in this design |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|---|---|---|
| width | 1440px | Page canvas width (scales to viewport) |
| height | 5862px | Total page height (scrollable) |
| background | #00101A | Dark page background |
| overflow-x | hidden | Prevent horizontal scroll |

### Main Content ("Bia")

| Property | Value | Notes |
|---|---|---|
| width | 1440px (100%) | Full page width |
| height | auto (5894px in design) | Flexible height |
| padding | 96px 0 120px 0 | Top/bottom padding |
| display | flex | Main layout |
| flex-direction | column | Vertical stack |
| align-items | center | Center content horizontally |
| gap | 120px | Between major sections |

### Layout Structure (ASCII)

```
+------------------------------------------------------------------+
|  Page (1440px, bg: #00101A)                                       |
|                                                                    |
|  +--------------------------------------------------------------+ |
|  |  Keyvisual (1440x512, absolute, z:1)                          | |
|  |  [Background image + gradient overlay]                        | |
|  +--------------------------------------------------------------+ |
|                                                                    |
|  +--------------------------------------------------------------+ |
|  |  Header (1440x80, absolute, z:1, bg: rgba(16,20,23,0.8))     | |
|  |  [Logo] [About SAA] [Award Info] [Sun* Kudos] | [Lang][Bell] | |
|  +--------------------------------------------------------------+ |
|                                                                    |
|  +--------------------------------------------------------------+ |
|  |  Bia / Main Content (px:0, py:96/120, flex-col, gap:120px)   | |
|  |                                                                | |
|  |  +----------------------------------------------------------+ | |
|  |  |  Section A: KV Kudos (px:144, gap:40px)                   | | |
|  |  |  "He thong ghi nhan va cam on"                            | | |
|  |  |  [KUDOS LOGO]                                             | | |
|  |  |  [Input: Ghi nhan] [Input: Tim kiem]                      | | |
|  |  +----------------------------------------------------------+ | |
|  |                                                                | |
|  |  +----------------------------------------------------------+ | |
|  |  |  Section B: HIGHLIGHT KUDOS (gap:40px)                    | | |
|  |  |  [Header: "HIGHLIGHT KUDOS" + Filters]                    | | |
|  |  |  [Carousel: 5 Kudo cards, arrows]                         | | |
|  |  |  [Pagination: < 2/5 >]                                    | | |
|  |  +----------------------------------------------------------+ | |
|  |                                                                | |
|  |  +----------------------------------------------------------+ | |
|  |  |  Section B.6-B.7: SPOTLIGHT BOARD                         | | |
|  |  |  [Header: "SPOTLIGHT BOARD"]                               | | |
|  |  |  [Word cloud / interactive names board]                    | | |
|  |  +----------------------------------------------------------+ | |
|  |                                                                | |
|  |  +----------------------------------------------------------+ | |
|  |  |  Section C: ALL KUDOS (gap:40px)                          | | |
|  |  |  [Header: "ALL KUDOS"]                                    | | |
|  |  |  +----------------------------------+  +----------------+ | | |
|  |  |  |  Kudos Feed (680px, gap:40px)     |  |  Sidebar (422px)| | | |
|  |  |  |  [KudoPost card]                  |  |  [Stats box]   | | | |
|  |  |  |  [KudoPost card]                  |  |  [10 Sunner]   | | | |
|  |  |  |  [KudoPost card]                  |  |                | | | |
|  |  |  |  [KudoPost card]                  |  |                | | | |
|  |  |  +----------------------------------+  +----------------+ | | |
|  |  +----------------------------------------------------------+ | |
|  |                                                                | |
|  +--------------------------------------------------------------+ |
|                                                                    |
|  +--------------------------------------------------------------+ |
|  |  Footer (1440px, px:90, py:40)                                | |
|  |  [About SAA] [Award Info] [Sun* Kudos] [Tieu chuan] [Copy]   | |
|  +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

---

## Component Style Details

### Keyvisual Background

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2940:13432 | - |
| width | 1440px | `width: 100%` |
| height | 512px | `height: 512px` |
| position | absolute | `position: absolute; top: 0; left: 0` |
| z-index | 1 | `z-index: 0` |

**Sub-layers:**
- **BG Image** [I2940:13432;2167:5141]: `background: url(...) center/cover no-repeat`; 1440x512px
- **Gradient Overlay** [I2940:13432;1210:12612]: `background: linear-gradient(25deg, #00101A 14.74%, rgba(0,19,32,0) 47.8%)`; 1440x957px

---

### Header

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2940:13433 | - |
| width | 1440px | `width: 100%` |
| height | 80px | `height: 80px` |
| display | flex | `display: flex` |
| padding | 12px 144px | `padding: 12px 144px` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| background | rgba(16,20,23,0.8) | `background: rgba(16,20,23,0.8)` |
| position | absolute / sticky | `position: sticky; top: 0; z-index: 50` |
| gap | 238px | (auto spacing via space-between) |

**Left group** [I2940:13433;186:2166]: flex, gap: 64px, items-center
- **Logo** [I2940:13433;178:1033]: 52x48px
- **Nav links** [I2940:13433;178:653]: flex, gap: 24px
  - "About SAA 2025" [I2940:13433;186:1579]: Montserrat 16px/24px 700, white, padding: 16px
  - "Award Information" [I2940:13433;186:1587]: Montserrat 14px/20px 700, white, padding: 16px
  - "Sun* Kudos" (active) [I2940:13433;186:1593]: color: #FFEA9E (gold, active state)

**Right group** [I2940:13433;186:1601]: flex, gap: 16px, items-center
- **Language** [I2940:13433;186:1696]: 108x56px, flex, gap: 2px, [Flag icon + "VN" + chevron]
- **Notification** [I2940:13433;186:2101]: 40x40px icon button with badge dot
- **User Avatar** [I2940:13433;186:1597]: 40x40px, border: 1px solid #998C5F

---

### Section A: KV Kudos Hero

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2940:13437 | - |
| width | 1152px | `max-width: 1152px` |
| height | 160px | `height: auto` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 10px | `gap: 10px` |

**Title** [2940:13439]: "He thong ghi nhan va cam on"
- font: Montserrat 36px/44px 700, color: #FFEA9E

**KUDOS Logo** [2940:13440]: 593x104px group
- "KUDOS" text [2940:13441]: SVN-Gotham 139.78px/34.95px 400, color: #DBD1C1, letter-spacing: -13%
- Sun* logo icon within group

---

### Action Buttons Bar

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2940:13448 | - |
| width | 1440px | `width: 100%` |
| height | 72px | `height: 72px` |
| display | flex | (implicitly side-by-side) |

**Button "Ghi nhan"** [2940:13449]:
| Property | Value | CSS |
|---|---|---|
| width | 738px | `flex: 1` or `width: 738px` |
| height | 72px | `height: 72px` |
| padding | 24px 16px | `padding: 24px 16px` |
| gap | 8px | `gap: 8px` |
| border | 1px solid #998C5F | `border: 1px solid var(--color-border-gold)` |
| background | rgba(255,234,158,0.1) | `background: rgba(255,234,158,0.1)` |
| border-radius | 9999px | `border-radius: 9999px` (pill shape) |
| text | Montserrat 16px/24px 700, white | Placeholder text |
| icon | Pen icon left | `<PenIcon />` |

**Button "Tim kiem"** [2940:13450]:
| Property | Value | CSS |
|---|---|---|
| width | 381px | `width: 381px` |
| height | 72px | `height: 72px` |
| padding | 24px 16px | `padding: 24px 16px` |
| gap | 8px | `gap: 8px` |
| border | 1px solid #998C5F | `border: 1px solid var(--color-border-gold)` |
| background | rgba(255,234,158,0.1) | `background: rgba(255,234,158,0.1)` |
| border-radius | 9999px | `border-radius: 9999px` (pill shape) |
| text | Montserrat 16px/24px 700, white | Placeholder text |
| icon | Search icon left | `<SearchIcon />` |

**States:**
| State | Changes |
|---|---|
| Hover | background opacity increase, border brightness increase |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Section B: HIGHLIGHT KUDOS

#### Section Header

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2940:13452 | - |
| width | 1440px | `width: 100%` |
| padding | 0 144px | `padding: 0 144px` |
| display | flex-col | `display: flex; flex-direction: column` |
| gap | 16px then inner gap | Structured layout |

**Subtitle** [2940:13454]: "Sun* Annual Awards 2025"
- Montserrat, small, white/gold (section label)

**Title** [2940:13457]: "HIGHLIGHT KUDOS"
- Montserrat 57px/64px 700, color: #FFEA9E, letter-spacing: -0.25px

**Filter Buttons** [2940:13458]: flex, gap: 8px
- **Hashtag button** [2940:13459]: border: 1px solid #998C5F, bg: rgba(255,234,158,0.1), padding: 16px, gap: 8px, [text + chevron-down icon]
- **Phong ban button** [2940:13460]: Same style as Hashtag button

---

#### Highlight Kudo Carousel

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2940:13461 | - |
| width | 1440px | `width: 100%; overflow: hidden` |
| height | 525px | `height: auto` |

**Carousel Content** [2940:13463]: flex, gap: 24px, row direction

**Highlight Kudo Card** (component, e.g. [2940:13465]):
| Property | Value | CSS |
|---|---|---|
| width | 528px | `width: 528px` |
| border | 4px solid #FFEA9E | `border: 4px solid var(--color-card-highlight-border)` |
| border-radius | 0px | `border-radius: 0` (rectangular, no rounding) |
| background | #FFF8E1 | `background: var(--color-card-highlight-bg)` |
| padding | 24px 24px 16px 24px | `padding: 24px 24px 16px 24px` |
| display | flex-col | `display: flex; flex-direction: column` |
| gap | 16px | `gap: 16px` |

**Card Inner Elements:**
- **Sender/Receiver Info** [I2940:13465;335:9443]: flex-col, gap: 13px, items-center, 235x123px
  - Avatar [I2940:13465;335:9443;256:4734]: 64x64px circle, border: 1.869px solid #FFF, `object-fit: cover`
  - Name: Montserrat, bold, dark
  - Badge row: rank text + badge component + star indicator
- **Arrow icon** [I2940:13465;335:9444]: Direction indicator between sender and receiver
- **Content area** [I2940:13465;335:9448]: flex-col, gap: 16px, 480x240px
  - Time [I2940:13465;335:9449]: "10:00 - 10/30/2025"
  - Category tag [I2940:13465;1810:19718]: "IDOL GIOI TRE"
  - Message [I2940:13465;335:9450]: max 3 lines, text-overflow ellipsis
  - Hashtags [I2940:13465;335:9458]: flex-row, gap: ~30px, max 1 line, overflow "..."
- **Action bar** [I2940:13465;335:9461]: flex, space-between
  - Hearts [I2940:13465;335:9462]: flex, gap: 4px, [count "1,000" + heart icon]
  - Buttons [I2940:13465;335:9672]: flex, gap: 8px
    - "Copy Link" button: Montserrat 16px/24px 700, color: #00101A, borderRadius: 4px
    - "Xem chi tiet" button: Same style

**Carousel Navigation:**
- **Left arrow** [2940:13470]: 80x80px, transparent bg, contains chevron-left icon
- **Right arrow** [2940:13468]: 80x80px, transparent bg, contains chevron-right icon

**Pagination** [2940:13471]: flex, gap: 32px, items-center, justify-center, padding: 0 144px
- Left button [2940:13472]: 48x48px icon button
- Page text [2940:13473]: "2/5", color: #999
- Right button [2940:13474]: 48x48px icon button

---

### Section B.6-B.7: SPOTLIGHT BOARD

#### Section Header

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2940:13476 | - |
| width | 1440px | `width: 100%` |
| padding | 0 144px | `padding: 0 144px` |
| gap | 16px | `gap: 16px` |

**Title** [2940:13480]: "SPOTLIGHT BOARD"
- Montserrat 57px/64px 700, color: #FFEA9E, letter-spacing: -0.25px

**Background rectangle** [2940:14169]: 1440x903px, bg: #00101A (section background)

#### Spotlight Board

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2940:14174 | - |
| width | 1157px | `width: 1157px` (centered within 1440 with padding) |
| height | 548px | `height: 548px` |
| border | 1px solid #998C5F | `border: 1px solid var(--color-border-gold)` |
| overflow | hidden | `overflow: hidden` |

**Elements:**
- **Background images** [2940:14178, 2940:14181, 2940:14173]: Decorative artwork layers
- **Title** [3007:17482]: "388 KUDOS", Montserrat 36px/44px 700, white
- **Search** [2940:14833]: 219x39px, border: 0.682px solid #998C5F, bg: rgba(255,234,158,0.1), placeholder "Tim kiem"
- **Name texts**: Multiple name labels scattered (word-cloud style), various opacities (0.1 to 1.0), white text
- **Activity feed**: Scrolling text items like "08:30PM Nguyen Ba Chuc da nhan duoc mot Kudos moi", white, varying opacity (0.1, 0.3, 0.5, 0.7, 1.0)

---

### Section C: ALL KUDOS

#### Section Header

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2940:14221 | - |
| width | 1440px | `width: 100%` |
| padding | 0 144px | `padding: 0 144px` |

**Title** [2940:14225]: "ALL KUDOS"
- Montserrat 57px/64px 700, color: #FFEA9E, letter-spacing: -0.25px

#### Content Layout

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2940:13481 | - |
| width | 1440px | `width: 100%` |
| padding | 0 144px | `padding: 0 144px` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| gap | 80px | `gap: 80px` |
| justify-content | space-between | `justify-content: space-between` |

---

#### Kudo Post Card (All Kudos)

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 3127:21871 (first instance) | - |
| width | 680px | `width: 680px` |
| padding | 40px 40px 16px 40px | `padding: 40px 40px 16px 40px` |
| background | #FFF8E1 | `background-color: #FFF8E1` |
| border-radius | 24px | `border-radius: 24px` |
| display | flex-col | `display: flex; flex-direction: column` |
| gap | 16px | `gap: 16px` |

**Card Elements:**
- **Sender Info** [I3127:21871;256:4858]: flex-col, gap: 13px, 235x123px, items-center
  - Avatar: 64x64px circle, border: 1.869px solid #FFF
  - Name + Badge + Stars
- **Arrow icon** [I3127:21871;256:5161]: Sent direction indicator
- **Receiver Info** [I3127:21871;256:4860]: Same layout as sender
- **Category tag** [I3127:21871;2234:33038]: Hashtag badge, 600x32px
- **Time** [I3127:21871;256:5229]: "10:00 - 10/30/2025", format HH:mm - MM/DD/YYYY
- **Content** [I3127:21871;256:5155]: 552px wide
  - Message text [I3127:21871;256:5156]: Montserrat 20px/32px 700, color: #00101A, text-align: justified, max 5 lines with "..."
- **Image gallery** [I3127:21871;256:5176]: Horizontal row of thumbnail images, max 5 images
- **Hashtags** [I3127:21871;256:5158]: Flex row, tags like "#Dedicated #Inspring", max 1 line
- **Action bar** [I3127:21871;256:5194]: flex, gap: 24px, space-between, 600x56px
  - Hearts [I3127:21871;256:5175]: "1,000" + heart icon, flex, gap: 4px
  - Copy Link [I3127:21871;256:5216]: Montserrat 16px/24px 700, color: #00101A, borderRadius: 4px, padding: 16px

**States:**
| State | Changes |
|---|---|
| Default | As described above |
| Heart (inactive) | Heart icon gray (#999), count shown |
| Heart (active) | Heart icon red (#FF0000), count incremented |
| Hover on avatar/name | Show profile preview tooltip |
| Click on hashtag | Filter All Kudos and Highlight by this tag |

---

#### Sidebar (Right Column)

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2940:13488 | - |
| width | 422px | `width: 422px` |
| display | flex-col | `display: flex; flex-direction: column` |
| gap | 24px | `gap: 24px` |

##### Statistics Box

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2940:13489 | - |
| border | 1px solid #998C5F | `border: 1px solid var(--color-border-gold)` |
| background | #00070C | `background: var(--color-sidebar-bg)` |
| padding | 24px | `padding: 24px` |
| gap | 10px | `gap: 10px` |

**Stat rows** (each: flex, gap: 8px, space-between, 374x40px):
- [2940:13491] "So Kudos ban nhan duoc:" label (Montserrat 22px/28px 700, white) + value "25" (Montserrat 32px/40px 700, #FFEA9E)
- [2940:13492] "So Kudos ban da gui:" same style
- [3241:14882] "So tim ban nhan duoc:" same style (with heart emoji in design)
- [2940:13494] Divider: horizontal line separator
- [2940:13495] "So Secret Box ban da mo:" same style
- [2940:13496] "So Secret Box chua mo:" same style

**CTA Button "Mo Secret Box"** [2940:13497]:
| Property | Value | CSS |
|---|---|---|
| width | 374px | `width: 100%` |
| height | 60px | `height: 60px` |
| padding | 16px | `padding: 16px` |
| background | #FFEA9E | `background: var(--color-button-primary-bg)` |
| border-radius | 8px | `border-radius: 8px` |
| text | Montserrat 22px/28px 700, #00101A | Center aligned |
| icon | Gift box icon right | `<GiftIcon />` |

**States:**
| State | Changes |
|---|---|
| Hover | Slight brightness/scale change |
| Active | Darker gold background |
| Disabled (no boxes) | Opacity 0.5, cursor: not-allowed |

##### 10 SUNNER List

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2940:13510 | - |
| border | 1px solid #998C5F | `border: 1px solid var(--color-border-gold)` |
| background | #00070C | `background: var(--color-sidebar-bg)` |
| padding | 24px 16px 24px 24px | `padding: 24px 16px 24px 24px` |
| gap | 10px | `gap: 10px` |

**Title** [2940:13513]: "10 SUNNER NHAN QUA MOI NHAT", Montserrat, bold, gold/white

**List item** (e.g. [2940:13516]):
| Property | Value | CSS |
|---|---|---|
| width | 364px | `width: 100%` |
| height | 64px | `height: 64px` |
| display | flex | `display: flex` |
| gap | 8px | `gap: 8px` |
| align-items | center | `align-items: center` |
| avatar | 64x64px circle | border: 1.869px solid #FFF |
| name | Montserrat 16px/24px 700, white | Bold, single line, text-overflow: ellipsis |
| description | Montserrat 14px/20px 500, #999999 | Gift description, single line, text-overflow: ellipsis |

---

### Footer

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2940:13522 | - |
| width | 1440px | `width: 100%` |
| padding | 40px 90px | `padding: 40px 90px` |
| display | flex | `display: flex` |

**Nav links** [I2940:13522;342:1407]: flex, gap: 80px, items-center
- Multiple nav links: Montserrat 16px/24px 700, white
- Active link ("Sun* Kudos"): bg: rgba(255,234,158,0.1), color: #FFF
- Copyright text: Right-aligned

---

## Component Hierarchy with Styles

```
Page (w: 1440px, bg: #00101A, relative)
|-- Keyvisual (absolute, z:0, 1440x512)
|   |-- BG Image (1440x512, object-fit: cover)
|   +-- Gradient Overlay (1440x957, linear-gradient 25deg)
|
|-- Header (sticky, z:50, 1440x80, bg: rgba(16,20,23,0.8), px:144, flex, space-between)
|   |-- Left: Logo (52x48) + NavLinks (flex, gap:24)
|   +-- Right: Language + Notification + UserAvatar
|
+-- Bia / Main Content (flex-col, gap:120, py:96/120, items-center)
    |
    |-- Section A: KV Kudos (w:1440, px:144, flex-col, gap:40)
    |   |-- Hero Title "He thong ghi nhan va cam on" (Montserrat 36px 700, #FFEA9E)
    |   |-- KUDOS Logo (593x104, SVN-Gotham 140px)
    |   +-- Action Bar (flex-row)
    |       |-- Input "Ghi nhan" (738x72, pill, border: #998C5F, bg: rgba(FFEA9E,0.1))
    |       +-- Input "Tim kiem" (381x72, pill, same style)
    |
    |-- Section B: HIGHLIGHT KUDOS (w:1440, flex-col, gap:40)
    |   |-- Header (px:144, flex-col, gap:16)
    |   |   |-- Subtitle "Sun* Annual Awards 2025"
    |   |   |-- Title "HIGHLIGHT KUDOS" (57px 700, #FFEA9E)
    |   |   +-- Filters: [Hashtag btn] [Phong ban btn] (flex, gap:8)
    |   |
    |   |-- Carousel (1440px, flex-row, gap:24, overflow:hidden)
    |   |   |-- [< Arrow 80x80]
    |   |   |-- KudoHighlightCard x5 (528px, border:4px #FFEA9E, bg:#FFF8E1, radius:0, p:24)
    |   |   |   |-- SenderInfo (avatar 64px + name + badge)
    |   |   |   |-- Arrow icon
    |   |   |   |-- ReceiverInfo (same)
    |   |   |   |-- Content (time + category + message 3lines + hashtags)
    |   |   |   +-- Actions (hearts + copy-link + xem-chi-tiet)
    |   |   +-- [Arrow > 80x80]
    |   |
    |   +-- Pagination (flex, gap:32, center)
    |       [< 48x48] "2/5" [> 48x48]
    |
    |-- Section B.6-B.7: SPOTLIGHT (w:1440)
    |   |-- BG Rectangle (1440x903, #00101A)
    |   |-- Header "SPOTLIGHT BOARD" (57px 700, #FFEA9E, px:144)
    |   +-- SpotlightBoard (1157x548, border: 1px #998C5F)
    |       |-- "388 KUDOS" title (36px 700, white)
    |       |-- Search input (219x39)
    |       |-- Name word-cloud (scattered text, various opacities)
    |       +-- Activity feed (scrolling notifications, fading)
    |
    |-- Section C: ALL KUDOS (w:1440, flex-col, gap:40)
    |   |-- Header "ALL KUDOS" (57px 700, #FFEA9E, px:144)
    |   +-- Content (px:144, flex-row, gap:80, space-between)
    |       |
    |       |-- Feed Column (680px, flex-col, gap:40)
    |       |   +-- KudoPostCard (680px, bg:#FFF8E1, radius:24, p:40/40/16/40)
    |       |       |-- Header (sender avatar+info, arrow, receiver avatar+info)
    |       |       |-- Category tag badge
    |       |       |-- Time label
    |       |       |-- Content (20px 700, #00101A, max 5 lines)
    |       |       |-- Image gallery (row, max 5 thumbnails)
    |       |       |-- Hashtags row
    |       |       +-- Actions (hearts + copy-link)
    |       |
    |       +-- Sidebar (422px, flex-col, gap:24)
    |           |-- StatsBox (border: 1px #998C5F, bg: #00070C, p:24)
    |           |   |-- StatRow x6 (label 22px + value 32px #FFEA9E)
    |           |   |-- Divider
    |           |   +-- "Mo Secret Box" button (bg:#FFEA9E, radius:8, 60px h)
    |           |
    |           +-- SunnerList (border: 1px #998C5F, bg: #00070C, p:24)
    |               |-- Title "10 SUNNER NHAN QUA MOI NHAT"
    |               +-- SunnerItem x5+ (avatar 64px + name + desc, flex, gap:8)
    |
    +-- Footer (w:1440, px:90, py:40, flex)
        +-- NavLinks (flex, gap:80) + Copyright
```

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Max Width |
|---|---|---|
| Mobile | 0 | 767px |
| Tablet | 768px | 1024px |
| Desktop | 1025px | infinity |

### Responsive Changes

#### Mobile (< 768px)

| Component | Changes |
|---|---|
| Header | padding: 12px 16px; hamburger menu for nav; hide text labels |
| KV Kudos section | padding: 0 16px; title: 24px; KUDOS logo scales down |
| Action buttons | Stack vertically; full width each; height: 56px |
| Section titles | font-size: 36px; line-height: 44px |
| Highlight Carousel | Single card view; card width: 100%; arrows overlay on card |
| Kudo Highlight Card | width: 100%; padding: 16px |
| Spotlight Board | width: 100%; height: 300px; simplified view |
| ALL KUDOS layout | Single column; sidebar moves below feed |
| Kudo Post Card | width: 100%; padding: 24px 16px 12px 16px |
| Sidebar | width: 100%; order: -1 (stats on top) or below feed |
| Stats box | padding: 16px; stat label: 16px; stat value: 24px |
| Footer | padding: 24px 16px; flex-wrap; gap: 24px |
| Container padding | 16px horizontal |

#### Tablet (768px - 1024px)

| Component | Changes |
|---|---|
| Header | padding: 12px 48px |
| Container padding | 48px horizontal |
| Section titles | font-size: 48px |
| Highlight Carousel | 2 cards visible; card width: 400px |
| ALL KUDOS layout | Single column or reduced sidebar (300px) |
| Kudo Post Card | width: 100%; padding: 32px 32px 16px 32px |
| Sidebar | width: 100% below feed, or 300px side |
| Footer | padding: 32px 48px |

#### Desktop (>= 1025px)

| Component | Changes |
|---|---|
| All | As designed (default state) |
| Max content width | 1440px centered |

---

## Icon Specifications

| Icon Name | Size | Color | Usage | Node Reference |
|---|---|---|---|---|
| icon-pen | 20x20 | #FFFFFF | Ghi nhan input prefix | I2940:13449;186:2759 |
| icon-search | 20x20 | #FFFFFF | Tim kiem input prefix | I2940:13450;186:2759 |
| icon-chevron-down | 20x20 | #FFFFFF | Filter dropdown indicator | I2940:13459;186:2761 |
| icon-chevron-left | 24x24 | #FFFFFF | Carousel/pagination prev | I2940:13470;186:1420 |
| icon-chevron-right | 24x24 | #FFFFFF | Carousel/pagination next | I2940:13468;186:1420 |
| icon-heart | 20x20 | #FF0000 / #999 | Like toggle | I2940:13464;335:9464 |
| icon-link | 16x16 | #00101A | Copy link button | (within button instance) |
| icon-arrow-right | 16x16 | #00101A / #FFF | Sender to receiver indicator | I2940:13465;335:9445 |
| icon-bell | 20x20 | #FFFFFF | Notification button | I2940:13433;186:2101;186:2020;186:1420 |
| icon-gift | 20x20 | #00101A | Mo qua button | (within 2940:13497) |
| icon-flag-vn | 20x15 | (flag colors) | Language selector | I2940:13433;186:1696;186:1821;186:1709 |
| icon-pan-zoom | 20x20 | #FFFFFF | Spotlight pan/zoom toggle | 3007:17479 |

---

## Interactive States (All Components)

### Filter Buttons (Hashtag / Phong ban)

| State | Changes |
|---|---|
| Default | border: 1px solid #998C5F, bg: rgba(255,234,158,0.1), text: white |
| Hover | bg: rgba(255,234,158,0.2), border: 1px solid #FFEA9E |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |
| Active (filter selected) | bg: rgba(255,234,158,0.3), border: 1px solid #FFEA9E, text: #FFEA9E |
| Disabled | opacity: 0.5, cursor: not-allowed |

### Carousel Arrows

| State | Changes |
|---|---|
| Default | opacity: 0.7, cursor: pointer |
| Hover | opacity: 1.0 |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |
| Disabled (at boundary) | opacity: 0.3, cursor: not-allowed, pointer-events: none |

### Pagination Buttons

| State | Changes |
|---|---|
| Default | opacity: 0.7, cursor: pointer |
| Hover | opacity: 1.0, color: #FFEA9E |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |
| Disabled | opacity: 0.3, cursor: not-allowed |

### Sunner List Items

| State | Changes |
|---|---|
| Default | As described |
| Hover | bg: rgba(255,234,158,0.05), cursor: pointer |
| Focus | outline: 2px solid #FFEA9E, outline-offset: -2px |

### Copy Link Button

| State | Changes |
|---|---|
| Default | bg: transparent, text: #00101A, border: none |
| Hover | bg: rgba(0,16,26,0.1), text: #00101A |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |
| Active (clicked) | brief scale(0.95) feedback |

### Toast Notification

| Property | Value | CSS |
|---|---|---|
| position | fixed bottom-right | `position: fixed; bottom: 24px; right: 24px; z-index: 100` |
| width | auto (max 360px) | `max-width: 360px` |
| padding | 12px 24px | `padding: 12px 24px` |
| background | #1A1A1A | `background: #1A1A1A` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| border-radius | 8px | `border-radius: 8px` |
| text | Montserrat 14px/20px 700, white | White text |
| icon | Check icon, 16x16, #4CAF50 | Green checkmark left of text |
| duration | 3000ms auto-dismiss | Fade out after 3 seconds |
| aria | role="status" | For screen reader announcement |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---|---|---|---|---|
| Carousel slide | transform (translateX) | 400ms | ease-in-out | Arrow click / swipe |
| Heart toggle | transform (scale), color | 200ms | ease-out | Click |
| Button hover | background-color, opacity | 150ms | ease-in-out | Hover |
| Card hover | box-shadow, transform | 200ms | ease-out | Hover |
| Spotlight names | opacity, transform | continuous | linear | Auto-animation (word cloud) |
| Activity feed | opacity, translateY | 500ms | ease-in-out | Auto-scroll (new items) |
| Page sections | opacity, translateY | 300ms | ease-out | Scroll into view (intersection observer) |
| Filter dropdown | opacity, max-height | 200ms | ease-out | Toggle open/close |
| Toast notification | opacity, translateY | 200ms | ease-out | Copy link success |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|---|---|---|---|
| Page container | 2940:13431 | `min-h-screen bg-[#00101A] relative` | `<KudosPage />` |
| Keyvisual BG | 2940:13432 | `absolute top-0 left-0 w-full h-[512px] z-0` | `<Keyvisual />` |
| Header | 2940:13433 | `sticky top-0 z-50 w-full h-20 flex items-center justify-between px-36 bg-[rgba(16,20,23,0.8)]` | `<Header />` (shared) |
| KV Kudos hero | 2940:13437 | `max-w-[1152px] flex flex-col gap-2.5` | `<KudosHero />` |
| Ghi nhan input | 2940:13449 | `flex-1 h-[72px] px-4 py-6 rounded-full border border-[#998C5F] bg-[rgba(255,234,158,0.1)]` | `<KudosInput />` |
| Tim kiem input | 2940:13450 | `w-[381px] h-[72px] rounded-full border border-[#998C5F] bg-[rgba(255,234,158,0.1)]` | `<SearchInput />` |
| Section title | 2940:13457 etc | `text-[57px] leading-[64px] font-bold font-montserrat text-[#FFEA9E] tracking-tight` | `<SectionTitle />` |
| Filter buttons | 2940:13459-60 | `flex gap-2 items-center px-4 py-4 border border-[#998C5F] bg-[rgba(255,234,158,0.1)]` | `<FilterButton />` |
| Highlight card | 2940:13465 | `w-[528px] border-4 border-[#FFEA9E] bg-[#FFF8E1] p-6 pt-6 pb-4 flex flex-col gap-4` | `<HighlightKudoCard />` |
| Carousel | 2940:13461 | `w-full overflow-hidden` | `<KudosCarousel />` |
| Carousel arrows | 2940:13468/70 | `w-20 h-20 flex items-center justify-center` | `<CarouselArrow />` |
| Pagination | 2940:13471 | `flex items-center justify-center gap-8 px-36` | `<Pagination />` |
| Spotlight section | 2940:14170 | `w-full bg-[#00101A]` | `<SpotlightSection />` |
| Spotlight board | 2940:14174 | `w-[1157px] h-[548px] border border-[#998C5F] relative overflow-hidden` | `<SpotlightBoard />` |
| All Kudos section | 2940:13475 | `w-full flex flex-col gap-10` | `<AllKudosSection />` |
| Content layout | 2940:13481 | `px-36 flex gap-20 justify-between` | `<AllKudosLayout />` |
| Kudo post card | 3127:21871 | `w-[680px] bg-[#FFF8E1] rounded-3xl p-10 pt-10 pb-4 flex flex-col gap-4` | `<KudoPostCard />` |
| Sidebar | 2940:13488 | `w-[422px] flex flex-col gap-6` | `<KudosSidebar />` |
| Stats box | 2940:13489 | `border border-[#998C5F] bg-[#00070C] p-6 flex flex-col gap-2.5` | `<StatsBox />` |
| Stat row | 2940:13491 etc | `flex items-center justify-between w-full h-10` | `<StatRow />` |
| Mo qua button | 2940:13497 | `w-full h-[60px] bg-[#FFEA9E] rounded-lg flex items-center justify-center` | `<Button variant="primary">` |
| Sunner list | 2940:13510 | `border border-[#998C5F] bg-[#00070C] p-6 pr-4 flex flex-col gap-2.5` | `<SunnerList />` |
| Sunner item | 2940:13516 etc | `flex items-center gap-2 h-16` | `<SunnerItem />` |
| Avatar | (various) | `w-16 h-16 rounded-full border-[1.869px] border-white object-cover` | `<Avatar />` |
| Footer | 2940:13522 | `w-full px-[90px] py-10 flex` | `<Footer />` (shared) |
| Hearts | I3127:21871;256:5175 | `flex items-center gap-1` | `<HeartButton />` |
| Copy link | I3127:21871;256:5216 | `flex items-center gap-1 px-4 py-4 rounded` | `<CopyLinkButton />` |
| Toast | (dynamic) | `fixed bottom-6 right-6 z-[100] max-w-[360px] px-6 py-3 bg-[#1A1A1A] border border-[#998C5F] rounded-lg` | `<Toast />` |
| Empty state | (dynamic) | `flex flex-col items-center gap-4 py-16 text-white text-center` | `<EmptyState />` |
| Filter button | 2940:13459-60 | `flex items-center gap-2 px-4 py-4 border border-[#998C5F] bg-[rgba(255,234,158,0.1)] rounded-sm` | `<FilterButton />` |

---

## Notes

- All text uses `font-family: Montserrat` throughout the page. The KUDOS logo uses `SVN-Gotham` as a custom display font.
- Colors use CSS variables from the Figma design system: `--Details-Border: #998C5F`, `--Details-Text-Primary-1: #FFEA9E`, `--Details-Container-2: #00070C`, `--Details-SecondaryButton-Normal: rgba(255,234,158,0.1)`, `--Details-PrimaryButton-Hover: #FFF8E1`.
- The page has a dark theme (#00101A background) with gold (#FFEA9E) as the primary accent color.
- Avatar images use Google profile pictures. Placeholder/fallback should show initials on a colored circle.
- The Spotlight Board is an interactive word-cloud/graph visualization showing Sunner names sized by kudos count. Implementation may require a canvas/SVG library (e.g., D3.js or react-force-graph).
- All icons **MUST BE** in **Icon Component** instead of SVG files or img tags (per design-style template).
- Heart toggle: Each user gets exactly one heart per kudos. The sender cannot heart their own kudos.
- Ensure color contrast meets WCAG AA: white/gold text on dark background passes; dark text (#00101A) on light card (#FFF8E1) passes.
- The Highlight Kudo cards do NOT have border-radius (rectangular with 4px border); All Kudos cards have 24px border-radius.
- Font `SVN-Gotham` is a custom Vietnamese font. Must be loaded locally with fallback to `sans-serif`.
