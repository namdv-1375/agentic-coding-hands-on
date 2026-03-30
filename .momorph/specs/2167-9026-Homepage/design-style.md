# Design Style: Homepage

**Frame ID**: `2167:9026`
**Frame Name**: `Homepage SAA`
**Figma Link**: https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/2167:9026
**Extracted At**: 2026-03-12

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-primary | #00101A | 100% | Page background, dark theme base |
| --color-bg-header | #101417 | 80% | Header bar background |
| --color-bg-button-primary | #FFEA9E | 100% | CTA buttons, widget button, "Chi tiết" buttons |
| --color-bg-button-secondary | transparent | - | "ABOUT KUDOS" normal state (outline) |
| --color-bg-content | transparent | - | Content section (inherits page bg) |
| --color-bg-kudos-card | #0B1820 | ~100% | Sun* Kudos section background (dark card) |
| --color-text-primary | #FFFFFF | 100% | Body text, headings, navigation |
| --color-text-accent | #FFEA9E | 100% | Section titles ("Hệ thống giải thưởng"), award titles, active nav, event values |
| --color-text-button | #00101A | 100% | Button label text on yellow bg |
| --color-text-kudos-watermark | #DBD1C1 | 100% | "KUDOS" watermark text |
| --color-border-divider | #2E3940 | 100% | Section dividers, footer top border |
| --color-border-countdown | #FFEA9E | ~100% | Countdown digit box border |
| --color-notification-badge | #D4271D | 100% | Notification bell red badge |
| --color-bg-nav-hover | rgba(255,234,158,0.1) | 10% | Nav link hover background |
| --color-nav-selected-glow | text-shadow: 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | - | Selected nav link glow |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-nav-link | Montserrat | 14px | 700 | 20px | 0.1px |
| --text-nav-lang | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-hero-subtitle | Montserrat | 24px | 500 | 32px | 0px | "Comming soon" label above countdown |
| --text-countdown-digit | Montserrat | 48px | 700 | 63px | 0px |
| --text-countdown-label | Montserrat | 16px | 700 | 32px | 2px |
| --text-event-label | Montserrat | 16px | 400 | 24px | 0px |
| --text-event-value | Montserrat | 20px | 700 | 32px | 0px |
| --text-event-note | Montserrat | 16px | 400 | 24px | 0px |
| --text-cta-button | Montserrat | 22px | 700 | 28px | 0px |
| --text-content-body | Montserrat | 16px | 400 | 28px | 0px |
| --text-content-quote | Montserrat | 20px | 700 | 32px | 0px |
| --text-section-caption | Montserrat | 16px | 400 | 32px | 0px |
| --text-section-title | Montserrat Alternates | 40px | 700 | 64px | 0px |
| --text-award-title | Montserrat | 20px | 700 | 32px | 0px |
| --text-award-desc | Montserrat | 16px | 400 | 24px | 0px |
| --text-award-link | Montserrat | 16px | 700 | 24px | 0px |
| --text-kudos-label | Montserrat | 16px | 400 | 32px | 0px |
| --text-kudos-subtitle | Montserrat | 12px | 700 | 16px | 1px | "ĐIỂM MỚI CỦA SAA 2025" uppercase label |
| --text-kudos-title | Montserrat Alternates | 40px | 700 | 64px | 0px |
| --text-kudos-desc | Montserrat | 14px | 400 | 24px | 0px |
| --text-kudos-watermark | Montserrat | 56px | 700 | 67px | 0px |
| --text-footer-link | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-footer-copyright | Montserrat Alternates | 16px | 700 | 24px | 0px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-page-x | 144px | Page horizontal padding (desktop) |
| --spacing-page-y | 96px | Main content vertical padding |
| --spacing-header-x | 144px | Header horizontal padding |
| --spacing-header-y | 12px | Header vertical padding |
| --spacing-footer-x | 90px | Footer horizontal padding |
| --spacing-footer-y | 40px | Footer vertical padding |
| --spacing-section-gap | 120px | Gap between major sections |
| --spacing-hero-gap | 40px | Gap within hero section |
| --spacing-awards-gap | 80px | Gap between awards header and grid |
| --spacing-card-gap | 24px | Gap between award cards in grid |
| --spacing-content-padding | 104px 120px | Content section internal padding |
| --spacing-cta-gap | 24px | Gap between CTA buttons |
| --spacing-countdown-gap | 16px | Gap between countdown groups |
| --spacing-nav-gap | 24px | Gap between nav links |
| --spacing-footer-nav-gap | 80px | Gap between footer logo and links |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-button | 8px | CTA buttons ("ABOUT AWARDS") |
| --radius-button-sm | 4px | Small buttons ("Chi tiết"), nav hover, language selector |
| --radius-card | 8px | Award cards, content section |
| --radius-widget | 100px | Widget button (pill shape) |
| --radius-kudos | 16px | Sun* Kudos section card |
| --radius-avatar | 4px | User avatar, notification icon |
| --border-divider | 1px solid #2E3940 | Section dividers, footer top border |
| --border-countdown | 0.5px solid #FFEA9E | Countdown digit box border |
| --border-footer | 1px solid #2E3940 | Footer top border |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-nav-selected | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | Selected nav link text-shadow |
| --shadow-button-hover | 0 4px 12px rgba(255,234,158,0.3) | CTA button hover (predicted) |
| --shadow-card-hover | 0 8px 24px rgba(255,234,158,0.15) | Award card hover (predicted) |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 1512px | Full viewport desktop design |
| height | 4480px | Full scrollable height |
| background | #00101A | Dark theme base |

### Screen Structure

| Property | Value | Notes |
|----------|-------|-------|
| display | flex column (implicit) | Layered layout with absolute positioning for hero |
| overflow-x | hidden | Background images clipped |

### Layout Structure (ASCII)

```
┌──────────────────────────────────────────────────────────────────┐
│  Screen (1512x4480, bg: #00101A)                                  │
│                                                                    │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  [Z0] Keyvisual BG (1512x1392, background image, absolute)  │  │
│  └──────────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  [Z1] Cover Gradient (1512x1480, 12deg gradient, absolute)   │  │
│  │  linear-gradient(12deg, #00101A 23.7%, rgba 38.34%, 0 48.92%)│  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                    │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  [Z10] A1_Header (1512x80, fixed, bg: #101417/80%)           │  │
│  │  px: 144, py: 12, flex row, justify-between                   │  │
│  │  ┌────────┐ ┌───────────────────────────┐ ┌────────────────┐ │  │
│  │  │Logo    │ │Nav: About|Awards|Kudos     │ │🔔 VN▼ 👤      │ │  │
│  │  │52x48   │ │gap:24, 14px/700           │ │gap:16          │ │  │
│  │  └────────┘ └───────────────────────────┘ └────────────────┘ │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                    │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  Bìa (1512x4220, px:144, py:96, flex col, gap:120)           │  │
│  │                                                                │  │
│  │  ┌────────────────────────── Hero ───────────────────────────┐│  │
│  │  │  (1224x596, flex col, gap:40)                              ││  │
│  │  │  ┌──────────────┐                                          ││  │
│  │  │  │ ROOT FURTHER │ (large decorative image/text)            ││  │
│  │  │  └──────────────┘                                          ││  │
│  │  │  "Coming soon"                                             ││  │
│  │  │  ┌──┐ ┌──┐   ┌──┐ ┌──┐   ┌──┐ ┌──┐                       ││  │
│  │  │  │20│ │20│   │20│ │20│   │20│ │20│   (51.2x82px each)    ││  │
│  │  │  └──┘ └──┘   └──┘ └──┘   └──┘ └──┘                       ││  │
│  │  │  DAYS         HOURS       MINUTES                          ││  │
│  │  │  Thời gian: 26/12/2025  Địa điểm: Âu Cơ Art Center       ││  │
│  │  │  Tường thuật trực tiếp qua sóng Livestream                 ││  │
│  │  │  ┌─────────────────┐ ┌───────────────────┐                ││  │
│  │  │  │ ABOUT AWARDS  ↗ │ │ ABOUT KUDOS    ↗  │  (276x60)     ││  │
│  │  │  │ bg:#FFEA9E      │ │ outline white     │                ││  │
│  │  │  └─────────────────┘ └───────────────────┘                ││  │
│  │  └────────────────────────────────────────────────────────────┘│  │
│  │                     ↕ gap: 120px                                │  │
│  │  ┌──────────────── Content (B4) ─────────────────────────────┐│  │
│  │  │  (1152x1219, px:104, py:120, radius:8, flex col, gap:32)  ││  │
│  │  │  Root Further paragraphs + quote + watermark image         ││  │
│  │  └────────────────────────────────────────────────────────────┘│  │
│  │                     ↕ gap: 120px                                │  │
│  │  ┌──────────────── Awards (C) ───────────────────────────────┐│  │
│  │  │  (1224x1353, flex col, gap:80)                             ││  │
│  │  │  "Sun* annual awards 2025" (caption)                       ││  │
│  │  │  ──────────────────── (1px #2E3940 divider)                ││  │
│  │  │  "Hệ thống giải thưởng" (40px title)                      ││  │
│  │  │  ┌─────────┐ ┌─────────┐ ┌─────────┐                      ││  │
│  │  │  │Top      │ │Top      │ │Top Proj │   Row 1 (3 cards)    ││  │
│  │  │  │Talent   │ │Project  │ │Leader   │   gap: 24px          ││  │
│  │  │  └─────────┘ └─────────┘ └─────────┘                      ││  │
│  │  │  ┌─────────┐ ┌─────────┐ ┌─────────┐                      ││  │
│  │  │  │Best     │ │Signature│ │MVP      │   Row 2 (3 cards)    ││  │
│  │  │  │Manager  │ │2025     │ │         │                       ││  │
│  │  │  └─────────┘ └─────────┘ └─────────┘                      ││  │
│  │  └────────────────────────────────────────────────────────────┘│  │
│  │                     ↕ gap: 120px                                │  │
│  │  ┌──────────────── Kudos (D) ────────────────────────────────┐│  │
│  │  │  (1224x500, flex col)                                      ││  │
│  │  │  ┌─────────────────────┐ ┌────────────────────────────┐   ││  │
│  │  │  │ Label + Title       │ │                             │   ││  │
│  │  │  │ Description         │ │   KUDOS watermark/image     │   ││  │
│  │  │  │ [Chi tiết] button   │ │                             │   ││  │
│  │  │  └─────────────────────┘ └────────────────────────────┘   ││  │
│  │  └────────────────────────────────────────────────────────────┘│  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                    │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  7_Footer (1512, py:40, px:90, border-top: 1px #2E3940)      │  │
│  │  ┌──────┐  About SAA | Awards Info | Kudos | Tiêu chuẩn     │  │
│  │  │Logo  │                          Bản quyền thuộc về Sun*   │  │
│  │  └──────┘                                                     │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                    │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │  [Fixed] 6_Widget Button (106x64, bottom-right, pill, yellow) │ │
│  └───────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### A1_Header - Navigation Bar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2167:9091` | - |
| width | 1512px (full) | `width: 100%` |
| height | 80px | `height: 80px` |
| padding | 12px 144px | `padding: 12px 144px` |
| background | rgba(16, 20, 23, 0.8) | `background-color: rgba(16, 20, 23, 0.8)` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| position | fixed, top: 0 | `position: fixed; top: 0` |
| z-index | 50 | `z-index: 50` |
| backdrop-filter | blur(12px) | `backdrop-filter: blur(12px)` |

**Nav Link States:**

| State | Style |
|-------|-------|
| Normal | color: #FFF, font: Montserrat 14px/700, bg: transparent, padding: 8px 12px |
| Hover | bg: rgba(255,234,158,0.1), border-radius: 4px, padding: 8px 12px |
| Selected | color: #FFEA9E, border-bottom: 1px solid #FFEA9E, text-shadow: 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287, padding: 8px 12px |

---

### B1_Countdown - Timer Section

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2167:9035` | - |
| layout | flex row | `display: flex; flex-direction: row` |
| gap | 16px (between groups) | `gap: 16px` |

**Digit Box:**

| Property | Value | CSS |
|----------|-------|-----|
| width | 51.2px | `width: 51.2px` |
| height | 81.92px | `height: 81.92px` |
| border | 0.5px solid #FFEA9E | `border: 0.5px solid #FFEA9E` |
| background | linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%) | Semi-transparent glass effect |
| font | Montserrat 48px/700, white | `font-size: 48px; font-weight: 700` |

**Unit Label:**

| Property | Value | CSS |
|----------|-------|-----|
| font | Montserrat 16px/700, white | `font-size: 16px; font-weight: 700` |
| letter-spacing | 2px | `letter-spacing: 2px` |
| text-transform | uppercase | `text-transform: uppercase` |

---

### B3_CTA Buttons

**"ABOUT AWARDS" (Primary/Hover state):**

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2167:9063` | - |
| width | 276px | `min-width: 276px` |
| height | 60px | `height: 60px` |
| padding | 16px 24px | `padding: 16px 24px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| border-radius | 8px | `border-radius: 8px` |
| gap | 8px | `gap: 8px` |
| font | Montserrat 22px/700/28px, #00101A | Dark text on yellow |

**"ABOUT KUDOS" (Normal/Outline state):**

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2167:9064` | - |
| width | 276px | `min-width: 276px` |
| height | 60px | `height: 60px` |
| padding | 16px 24px | `padding: 16px 24px` |
| background | transparent | `background: transparent` |
| border | 1px solid #FFFFFF | `border: 1px solid white` |
| border-radius | 8px | `border-radius: 8px` |
| font | Montserrat 22px/700/28px, #FFF | White text |

**"ABOUT AWARDS" Button States (Primary):**

| State | Changes |
|-------|---------|
| Normal | Filled style (bg: #FFEA9E, dark text #00101A) |
| Hover | bg: #FFD54F, box-shadow: 0 4px 12px rgba(255,234,158,0.3) |
| Active | bg: #FFC107, translateY(1px) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

**"ABOUT KUDOS" Button States (Outline):**

| State | Changes |
|-------|---------|
| Normal | Outline style (transparent bg, white border, white text) |
| Hover | Filled style (bg: #FFEA9E, dark text #00101A, no border) |
| Active | bg: #FFD54F, translateY(1px) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### C2_Award Card

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2167:9075` (Top Talent example) | - |
| width | 336px (1/3 of 1224px grid - gaps) | `flex: 1` in grid |
| layout | flex column | `display: flex; flex-direction: column` |
| gap | 16px | `gap: 16px` |

**Card Image:**

| Property | Value | CSS |
|----------|-------|-----|
| aspect-ratio | 1:1 | `aspect-ratio: 1` |
| border-radius | 8px | `border-radius: 8px` |
| overflow | hidden | `overflow: hidden` |

**Card Title:**

| Property | Value | CSS |
|----------|-------|-----|
| font | Montserrat 20px/700/32px, #FFEA9E | Yellow accent text |

**Card Description:**

| Property | Value | CSS |
|----------|-------|-----|
| font | Montserrat 16px/400/24px, #FFF | White body text |
| max-lines | 2 | `display: -webkit-box; -webkit-line-clamp: 2; overflow: hidden` |

**Card Link ("Chi tiết"):**

| Property | Value | CSS |
|----------|-------|-----|
| font | Montserrat 16px/700/24px, #FFF | White bold text |
| icon | Arrow ↗ (24x24) | Inline SVG after text |

**Card States:**

| State | Changes |
|-------|---------|
| Default | No elevation |
| Hover | Subtle elevation (-translate-y-1), border glow (#FFEA9E/20%) |

---

### D1_Sun Kudos Section

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `3390:10349` | - |
| width | 1224px | `width: 100%` (within container) |
| height | 500px | `height: auto; min-height: 500px` |
| layout | flex row (content left, image right) | `display: flex` |
| background | dark card (#0B1820 approx) | Dark bg with rounded corners |
| border-radius | 16px | `border-radius: 16px` |
| padding | 48px | Internal padding |

**"Chi tiết" Button:**

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I3390:10349;313:8426` | - |
| width | 127px | `width: auto` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| border-radius | 4px | `border-radius: 4px` |
| font | Montserrat 16px/700, #00101A | Dark text |

---

### 6_Widget Button

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `5022:15169` | - |
| width | 106px | `width: 106px` |
| height | 64px | `height: 64px` |
| padding | 16px | `padding: 16px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| border-radius | 100px | `border-radius: 9999px` |
| position | fixed, bottom-right | `position: fixed; bottom: 24px; right: 24px` |
| z-index | 40 | `z-index: 40` |
| display | flex row, gap: 8px | Icons + "/" separator |

---

### 7_Footer

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `5001:14800` | - |
| width | 1512px (full) | `width: 100%` |
| padding | 40px 90px | `padding: 40px 90px` |
| border-top | 1px solid #2E3940 | `border-top: 1px solid #2E3940` |
| display | flex row | `display: flex; align-items: center; justify-content: space-between` |
| gap (nav links) | 80px (logo to links), 24px (between links) | Flex spacing |

**Footer links:** Montserrat 16px/700/24px, white, letter-spacing: 0.15px
**Copyright:** Montserrat Alternates 16px/700, white

---

## Component Hierarchy with Styles

```
Screen (w: 100vw, min-h: 100vh, bg: #00101A, overflow-x: hidden)
├── Keyvisual BG (absolute, inset: 0, z-0, h: 1392px)
│   └── BackgroundImage (object-fit: cover, 100%)
├── Cover Gradient (absolute, inset: 0, z-1, h: 1480px)
│   └── linear-gradient(12deg, #00101A 23.7%, rgba(0,18,29,0.46) 38.34%, rgba(0,19,32,0) 48.92%)
│
├── A1_Header (fixed, top:0, w:100%, h:80px, z-50, bg: rgba(16,20,23,0.8), backdrop-blur)
│   │  px: 144, py: 12, flex row, justify-between
│   ├── LeftGroup (flex row, gap: 64)
│   │   ├── A1.1_Logo (52x48px, clickable)
│   │   └── NavLinks (flex row, gap: 24)
│   │       ├── "About SAA 2025" (selected: #FFEA9E, underline, glow)
│   │       ├── "Awards Information" (hover state: bg highlight)
│   │       └── "Sun* Kudos" (normal: white)
│   └── RightGroup (flex row, gap: 16)
│       ├── A1.6_Notification (40x40, bell icon, red badge 8px)
│       ├── A1.7_Language (LanguageSelector component from Login)
│       └── A1.8_UserMenu (40x40, avatar icon, click → dropdown)
│
├── Bìa (relative, z-10, px: 144, py: 96, flex col, gap: 120, items-center)
│   │
│   ├── Hero (1224px, flex col, gap: 40)
│   │   ├── ROOT FURTHER (large decorative image)
│   │   ├── B1_Countdown (flex col, gap: 12)
│   │   │   ├── "Coming soon" (24px/500, white)
│   │   │   ├── DigitGroups (flex row, gap: 16)
│   │   │   │   ├── Days (2 digit boxes 51.2x82px + label "DAYS")
│   │   │   │   ├── Hours (2 digit boxes + label "HOURS")
│   │   │   │   └── Minutes (2 digit boxes + label "MINUTES")
│   │   │   └── B2_EventInfo (flex col, gap: 8)
│   │   │       ├── "Thời gian: 26/12/2025" (label white + value #FFEA9E)
│   │   │       ├── "Địa điểm: Âu Cơ Art Center" (label white + value #FFEA9E)
│   │   │       └── "Tường thuật trực tiếp qua sóng Livestream" (white)
│   │   └── B3_CTAButtons (flex row, gap: 24)
│   │       ├── "ABOUT AWARDS ↗" (276x60, bg: #FFEA9E, radius: 8px)
│   │       └── "ABOUT KUDOS ↗" (276x60, outline white, radius: 8px)
│   │
│   ├── B4_Content (1152px, px: 104, py: 120, radius: 8, flex col, gap: 32)
│   │   ├── ROOT FURTHER watermark image (right side)
│   │   ├── Paragraphs (16px/400/28px, white)
│   │   └── Quote (20px/700/32px, white, italic centered)
│   │
│   ├── C_Awards (1224px, flex col, gap: 80)
│   │   ├── C1_Header (flex col, gap: 16)
│   │   │   ├── "Sun* annual awards 2025" (16px caption, white)
│   │   │   ├── Divider (1px #2E3940)
│   │   │   └── "Hệ thống giải thưởng" (40px title, #FFEA9E, Montserrat Alternates)
│   │   └── C2_Grid (grid 3-col, gap: 24px)
│   │       ├── Top Talent Card
│   │       ├── Top Project Card
│   │       ├── Top Project Leader Card
│   │       ├── Best Manager Card
│   │       ├── Signature 2025 - Creator Card
│   │       └── MVP Card
│   │       Each card: Image (1:1, rounded) + Title (#FFEA9E) + Desc (white, 2-line clamp) + "Chi tiết ↗"
│   │
│   └── D_SunKudos (1224x500, dark card bg, flex row)
│       ├── Left (flex col, gap: 16)
│       │   ├── "Phong trào ghi nhận" (label)
│       │   ├── "ĐIỂM MỚI CỦA SAA 2025" (subtitle, small caps)
│       │   ├── "Sun* Kudos" (40px title, #FFEA9E)
│       │   ├── Description (14px body)
│       │   └── "Chi tiết" button (127x56, bg: #FFEA9E, radius: 4px)
│       └── Right
│           └── KUDOS watermark/illustration (310x67, #DBD1C1)
│
├── 7_Footer (w: 100%, py: 40, px: 90, border-top: 1px #2E3940, flex row, justify-between)
│   ├── LeftGroup (flex row, gap: 80, items-center)
│   │   ├── Logo (69x64px)
│   │   └── NavLinks (flex row, gap: 24)
│   │       ├── "About SAA 2025"
│   │       ├── "Award Information"
│   │       ├── "Sun* Kudos"
│   │       └── "Tiêu chuẩn chung"
│   │       (Active link matches current page; on homepage = none or "About SAA 2025")
│   └── "Bản quyền thuộc về Sun* © 2025" (Montserrat Alternates 16px/700)
│
└── 6_Widget Button (fixed, bottom: 24px, right: 24px, 106x64, pill, bg: #FFEA9E, z-40)
    ├── PencilIcon
    ├── "/" (text separator)
    └── SAAIcon
```

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Max Width |
|------|-----------|-----------|
| Mobile | 0 | 767px |
| Tablet | 768px | 1023px |
| Desktop | 1024px | - |

### Responsive Changes

#### Mobile (< 768px)

| Component | Changes |
|-----------|---------|
| A1_Header | px: 16, h: 64; nav links hidden (hamburger menu); controls shrink |
| Hero | px: 16, py: 24; gap: 24; ROOT FURTHER scales down |
| Countdown | Digit boxes scale to ~40x64px; font-size: 32px |
| CTA Buttons | Stack vertically (flex-col), full width |
| B4_Content | px: 16, py: 40; font-size: 14px |
| C2_Grid | 2 columns (or 1 column), gap: 16px |
| D_SunKudos | Stack vertically (image below text), px: 16 |
| Footer | px: 16, py: 24; stack vertically, center-aligned |
| Widget Button | Slightly smaller, bottom: 16px, right: 16px |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| A1_Header | px: 48, nav links may truncate or use smaller font |
| Hero | px: 48, gap: 32 |
| C2_Grid | 2 columns, gap: 20px |
| D_SunKudos | px: 32 |
| Footer | px: 48 |

#### Desktop (>= 1024px)

| Component | Changes |
|-----------|---------|
| All | As designed (1512px reference) |
| Container | max-width: 1512px; margin: 0 auto for larger screens |

---

## Icon Specifications

| Icon Name | Node ID | Size | Color | Usage |
|-----------|---------|------|-------|-------|
| Logo (SAA 2025) | `I2167:9091;178:1033;178:1030` | 52x48px (header), 69x64px (footer) | Image | Header/Footer logo |
| Notification Bell | `I2167:9091;186:2101` | 40x40px (container), 20x20 (icon) | #FFFFFF | Header notification |
| Notification Badge | `I2167:9091;186:2101;186:2090` | 8x8px | #D4271D | Unread notification dot |
| Arrow ↗ | Used in CTA buttons + "Chi tiết" links | 24x24px | Inherits text color | Navigation indicator |
| Pencil Icon | Widget button left | 24x24px | #00101A | Quick action |
| SAA Mini Icon | Widget button right | 24x24px | #00101A | Branding |
| Vietnam Flag | `I2167:9091;186:1696;186:1821;186:1709` | 24x24px | Multicolor | Language selector |
| Chevron Down | Language selector | 24x24px | #FFFFFF | Dropdown toggle |
| User Avatar | `I2167:9091;186:1597` | 40x40px | Image/icon | Profile menu |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| CTA Buttons | background-color, color, border, box-shadow, transform | 150ms | ease-in-out | Hover |
| Nav Links | background-color | 150ms | ease-in-out | Hover |
| Award Cards | transform, box-shadow | 200ms | ease-out | Hover |
| Countdown Digits | Content change (number flip) | - | - | Every minute |
| Widget Button | transform (scale) | 150ms | ease-in-out | Hover |
| Dropdown (profile/notification) | opacity, transform (translateY) | 150ms | ease-out | Open/Close |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind Classes | React Component |
|----------------|---------------|-----------------|-----------------|
| Screen bg | `2167:9026` | `min-h-screen bg-[#00101A] overflow-x-hidden` | `<HomePage>` (Server Component) |
| Background image | `2167:9028` | `absolute inset-0 z-0 h-[1392px]` | `<Image>` (next/image) |
| Cover gradient | `2167:9029` | `absolute inset-0 z-[1] h-[1480px]` | `<div>` (CSS gradient) |
| Header | `2167:9091` | `fixed top-0 w-full h-20 z-50 bg-[#101417]/80 backdrop-blur-[12px]` | `<AuthenticatedHeader>` (Client) |
| Nav link (selected) | `I2167:9091;186:1579` | `text-[#FFEA9E] border-b border-[#FFEA9E]` + text-shadow | `<NavLink active>` |
| Nav link (hover) | `I2167:9091;186:1587` | `hover:bg-[#FFEA9E]/10 rounded` | `<NavLink>` |
| Countdown | `2167:9035` | `flex gap-4` | `<Countdown>` (Client Component) |
| Digit box | `I2167:9040;186:2616` | `w-[51.2px] h-[81.92px] border-[0.5px] border-[#FFEA9E] rounded` | `<CountdownDigit>` |
| CTA primary | `2167:9063` | `min-w-[276px] h-[60px] bg-[#FFEA9E] rounded-lg px-6 py-4` | `<CTAButton variant="primary">` |
| CTA secondary | `2167:9064` | `min-w-[276px] h-[60px] border border-white rounded-lg px-6 py-4` | `<CTAButton variant="outline">` |
| Content section | `5001:14827` | `max-w-[1152px] px-[104px] py-[120px] rounded-lg` | `<ContentSection>` |
| Awards section | `2167:9068` | `max-w-[1224px] flex flex-col gap-20` | `<AwardsSection>` |
| Award card | `2167:9075` etc. | `flex flex-col gap-4 group cursor-pointer` | `<AwardCard>` |
| Card image | `I2167:9075;214:1019` | `aspect-square rounded-lg overflow-hidden` | `<Image>` |
| Kudos section | `3390:10349` | `max-w-[1224px] min-h-[500px] rounded-lg flex` | `<KudosSection>` |
| Widget button | `5022:15169` | `fixed bottom-6 right-6 w-[106px] h-16 bg-[#FFEA9E] rounded-full z-40` | `<WidgetButton>` (Client) |
| Footer | `5001:14800` | `w-full border-t border-[#2E3940] py-10 px-[90px] flex justify-between` | `<HomepageFooter>` |

---

## Notes

- All colors use CSS variables where possible for theming support
- Prefer Tailwind utility classes (project uses Tailwind CSS v4)
- Font "Montserrat" and "Montserrat Alternates" already loaded from Login page implementation
- Background artwork image MUST be optimized (WebP) and served with priority for LCP
- Ensure color contrast meets WCAG AA: white text (#FFF) on #00101A provides ratio > 17:1
- All interactive elements MUST have visible focus indicators for keyboard navigation
- All icons MUST BE implemented as Icon Components, not raw SVG files or img tags
- The header on homepage is an extension of the login header — adds nav links, notification, user profile
- Countdown digit boxes use a gradient background from white to transparent white — this creates a glass-like effect
- The "ROOT FURTHER" watermark in content section is decorative and should use `aria-hidden="true"`
- Award card grid uses CSS Grid for responsive 3→2→1 column layout
