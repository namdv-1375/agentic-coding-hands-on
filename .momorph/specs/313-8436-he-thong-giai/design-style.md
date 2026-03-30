# Design Style: Hệ thống giải thưởng SAA 2025

**Frame ID**: `313:8436`
**Frame Name**: `Hệ thống giải`
**Figma Link**: https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/313:8436
**Extracted At**: 2026-03-13

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|---|---|---|---|
| --color-brand-gold | #FFEA9E | 100% | Primary text, award titles, active nav, CTA button bg |
| --color-brand-gold-10 | #FFEA9E | 10% | Active navigation button background (translucent) |
| --color-brand-glow | #FAE287 | 100% | Glow effect in box-shadow and text-shadow |
| --color-page-bg | #00101A | 100% | Page background |
| --color-header-bg | #101417 | 80% | Header/navigation bar background (semi-transparent) |
| --color-text-primary | #FFFFFF | 100% | Body text, descriptions, inactive nav text, sub-labels, footer copyright |
| --color-divider | #2E3940 | 100% | Horizontal dividers, footer top border |
| --color-border-accent | #998C5F | 100% | User profile button border |
| --color-notification | #D4271D | 100% | Notification badge dot |
| --color-kudos-bg | #0F0F0F | 100% | SunKudos card base background |
| --color-kudos-watermark | #DBD1C1 | 100% | KUDOS decorative watermark text |

### Gradients

| Token Name | Value | Usage |
|---|---|---|
| --gradient-cover-fade | `linear-gradient(0deg, #00101A -4.23%, rgba(0, 19, 32, 0.00) 52.79%)` | Keyvisual bottom fade overlay |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| --text-hero | Montserrat | 57px | 700 | 64px | -0.25px |
| --text-heading-section | Montserrat | 24px | 700 | 32px | 0px |
| --text-award-count | Montserrat | 36px | 700 | 44px | 0px |
| --text-body | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-body-description | Montserrat | 16px | 700 | 24px | 0.5px |
| --text-nav-label | Montserrat | 14px | 700 | 20px | 0.25px |
| --text-nav-sublabel | Montserrat | 14px | 700 | 20px | 0.10px |
| --text-award-label | Montserrat | 24px | 700 | 32px | 0px |
| --text-award-sublabel | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-separator | Montserrat | 14px | 700 | 20px | 0px |
| --text-footer | Montserrat Alternates | 16px | 700 | 24px | 0% |
| --text-footer-nav | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-kudos-watermark | SVN-Gotham | 96.16px | 400 | 24.04px | -13% |

### Spacing

| Token Name | Value | Usage |
|---|---|---|
| --spacing-page-x | 144px | Main content horizontal padding |
| --spacing-page-y | 96px | Main content vertical padding |
| --spacing-header-x | 144px | Header horizontal padding |
| --spacing-header-y | 12px | Header vertical padding |
| --spacing-footer-x | 90px | Footer horizontal padding |
| --spacing-footer-y | 40px | Footer vertical padding |
| --spacing-section-gap | 120px | Gap between major sections |
| --spacing-award-gap | 80px | Gap between award categories |
| --spacing-card-gap | 40px | Gap between image and content in award card |
| --spacing-content-gap | 32px | Gap within content cards |
| --spacing-nav-gap | 16px | Gap between navigation menu items |
| --spacing-element | 16px | Default element padding |
| --spacing-button-gap | 8px | Button internal gap |

### Border & Radius

| Token Name | Value | Usage |
|---|---|---|
| --radius-card | 16px | Award content cards, SunKudos card |
| --radius-picture | 24px | Award picture frame |
| --radius-button | 4px | Buttons, navigation items |
| --radius-badge | 100px | Notification badge dot |
| --border-divider | 1px solid #2E3940 | Section dividers, footer top |
| --border-accent | 1px solid #998C5F | User profile button |
| --border-picture | 0.955px solid #FFEA9E | Award picture frame border |
| --border-nav-active | 1px solid #FFEA9E | Active navigation item bottom border |

### Shadows

| Token Name | Value | Usage |
|---|---|---|
| --shadow-gold-glow | 0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287 | Award picture frame |
| --shadow-text-glow | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | Active navigation link text |
| --blur-glass | blur(32px) | Award content card backdrop-filter |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|---|---|---|
| full-width | 1440px | Page canvas width |
| content-width | 1152px | Inner content max-width |
| padding-x | 144px | Horizontal padding (main) |
| padding-y | 96px | Vertical padding (main) |

### Grid/Flex Layout

| Property | Value | Notes |
|---|---|---|
| display | flex | Main layout |
| flex-direction | column | Page vertical stack |
| gap | 120px | Between major sections |
| align-items | flex-start | Content alignment |

### Layout Structure (ASCII)

```
┌─────────────────────────────────────────────────────────────────┐
│  Page (1440px, bg: #00101A)                                     │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Header (1440px x 80px, bg: rgba(16,20,23,0.80))         │  │
│  │  px: 144px, py: 12px, flex-row, justify-between          │  │
│  │  [Logo 52x48] [Nav Links] [Actions: bell, lang, avatar]  │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Keyvisual (1440px x 547px)                               │  │
│  │  [Hero Image with gradient overlay at bottom]             │  │
│  │  "ROOT FURTHER" title text                                │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Main Content (Bìa) (1440px, px: 144px, py: 96px)        │  │
│  │  gap: 120px                                               │  │
│  │                                                           │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │  A_Title (1152px x 129px, gap: 16px)                │  │  │
│  │  │  "Sun* Annual Awards 2025" (24px, white, center)    │  │  │
│  │  │  ─── divider (1px, #2E3940) ───                     │  │  │
│  │  │  "Hệ thống giải thưởng SAA 2025" (57px, gold)      │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  │                                                           │  │
│  │  ┌──────────┬──────────────────────────────────────────┐  │  │
│  │  │ C_Menu   │  D. Award List (853px)                   │  │  │
│  │  │ (178px)  │  gap: 80px                               │  │  │
│  │  │ gap:16px │                                          │  │  │
│  │  │          │  ┌────────────────────────────────────┐  │  │  │
│  │  │ ● Top    │  │ D.1 Top Talent                     │  │  │  │
│  │  │   Talent │  │ [Img 336x336] [Content 480px]      │  │  │  │
│  │  │ ○ Top    │  │ gap: 40px, flex-row                │  │  │  │
│  │  │   Project│  │ ── divider ──                      │  │  │  │
│  │  │ ○ Top PL │  │ Số lượng: 10 | Giá trị: 7M VNĐ   │  │  │  │
│  │  │ ○ Best   │  └────────────────────────────────────┘  │  │  │
│  │  │   Mgr    │                                          │  │  │
│  │  │ ○ Sig    │  ┌────────────────────────────────────┐  │  │  │
│  │  │   2025   │  │ D.2 Top Project (same layout)      │  │  │  │
│  │  │ ○ MVP    │  └────────────────────────────────────┘  │  │  │
│  │  │          │  ... D.3 - D.6 (same pattern)            │  │  │
│  │  └──────────┴──────────────────────────────────────────┘  │  │
│  │                                                           │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │  D1_Sunkudos (1152px x 500px, radius: 16px)        │  │  │
│  │  │  [Content 470px]          [KUDOS graphic 272x219]   │  │  │
│  │  │  "Phong trào ghi nhận"                              │  │  │
│  │  │  "Sun* Kudos" (57px, gold)                          │  │  │
│  │  │  [Description]                                      │  │  │
│  │  │  [CTA Button "Chi tiết" 127x56, gold bg]            │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  │                                                           │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Footer (1440px, px: 90px, py: 40px)                      │  │
│  │  border-top: 1px solid #2E3940                            │  │
│  │  [Logo group + Nav links] ←space-between→ [Copyright]     │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Header Navigation Bar

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 313:8436 (child) | - |
| width | 1440px | `width: 100%` |
| height | 80px | `height: 80px` |
| padding | 12px 144px | `padding: 12px 144px` |
| background | rgba(16,20,23,0.80) | `background-color: rgba(16,20,23,0.80)` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| justify-content | space-between | `justify-content: space-between` |
| align-items | center | `align-items: center` |
| position | fixed (top) | `position: fixed; top: 0` |

**States (Header Nav Links):**
| State | Changes |
|---|---|
| Active | border-bottom: 1px solid #FFEA9E; color: #FFEA9E; text-shadow: 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 |
| Inactive | background: rgba(255,234,158,0.10); color: #FFF; border-radius: 4px |
| Hover | color: #FFEA9E; background: rgba(255,234,158,0.05) |
| Focus | outline: 2px solid #FFEA9E; outline-offset: 2px |

---

### Keyvisual / Hero Banner

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 313:8437 | - |
| width | 1440px | `width: 100%` |
| height | 547px | `height: 547px` |
| background | cover image | `background: url(...) center/cover no-repeat` |
| overlay | gradient | `linear-gradient(0deg, #00101A -4.23%, rgba(0,19,32,0) 52.79%)` |

---

### Title Section (A_Title)

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 313:8453 | - |
| width | 1152px | `max-width: 1152px` |
| gap | 16px | `gap: 16px` |
| flex-direction | column | `flex-direction: column` |

**Sub-title "Sun* Annual Awards 2025":**
| Property | Value |
|---|---|
| font | Montserrat 24px/32px 700 |
| color | #FFFFFF |
| text-align | center |

**Main title "Hệ thống giải thưởng SAA 2025":**
| Property | Value |
|---|---|
| font | Montserrat 57px/64px 700, letter-spacing: -0.25px |
| color | #FFEA9E (gold) |
| text-align | left |

---

### Navigation Menu (C_Menu list) — Sidebar

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 313:8459 | - |
| width | 178px | `width: 178px` |
| height | 448px | `height: auto` |
| gap | 16px | `gap: 16px` |
| flex-direction | column | `flex-direction: column` |
| position | sticky | `position: sticky; top: 80px` |

**Menu Item (Active — e.g. Top Talent):**
| Property | Value |
|---|---|
| **Node ID** | 313:8460 |
| border-bottom | 1px solid #FFEA9E |
| padding | 16px |
| font | Montserrat 14px/20px 700, letter-spacing: 0.10px |
| color | #FFEA9E |
| display | flex; align-items: center; gap: 4px |
| indicator | 8x8px circle, background: #FFEA9E, border-radius: 100%, margin-right via gap |

**Menu Item (Default):**
| Property | Value |
|---|---|
| **Node IDs** | 313:8461 – 313:8465 |
| border-radius | 4px |
| padding | 16px |
| font | Montserrat 14px/20px 700, letter-spacing: 0.25px |
| color | #FFFFFF |
| display | flex; align-items: center; gap: 4px |

**States:**
| State | Changes |
|---|---|
| Active | border-bottom: 1px solid #FFEA9E; color: #FFEA9E |
| Default | no border; color: #FFF |
| Hover | background: rgba(255,234,158,0.10); color: #FFEA9E |
| Focus | outline: 2px solid #FFEA9E; outline-offset: -2px |

---

### Award Card (D.1 – D.6)

| Property | Value | CSS |
|---|---|---|
| **Node IDs** | 313:8467 – 313:8510 | - |
| container width | 856px | `width: 100%` |
| layout | flex row | `display: flex; flex-direction: row` |
| gap | 40px | `gap: 40px` |
| section gap | 80px | vertical gap between award categories |

**Award Picture (D.x.1):**
| Property | Value | CSS |
|---|---|---|
| **Node ID** | I313:8467;214:2525 (example) | - |
| width | 336px | `width: 336px` |
| height | 336px | `height: 336px` |
| border | 0.955px solid #FFEA9E | `border: 1px solid var(--color-brand-gold)` |
| border-radius | 24px | `border-radius: 24px` |
| box-shadow | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | `box-shadow: var(--shadow-gold-glow)` |
| mix-blend-mode | screen | `mix-blend-mode: screen` |

**Award Content Card (D.x.2):**
| Property | Value | CSS |
|---|---|---|
| **Node ID** | I313:8467;214:2526 (example) | - |
| width | 480px | `width: 480px` |
| background | rgba(0,16,26,0.40) | `background: rgba(0,16,26,0.40)` |
| border-radius | 16px | `border-radius: var(--radius-card)` |
| backdrop-filter | blur(32px) | `backdrop-filter: blur(32px)` |
| gap | 32px | `gap: 32px` |
| flex-direction | column | `flex-direction: column` |

> **Fallback**: For browsers without `backdrop-filter` support, use `background: rgba(0,16,26,0.85)` instead.

**Award Title:**
| Property | Value |
|---|---|
| font | Montserrat 24px/32px 700 |
| color | #FFEA9E (gold) |

**Award Description:**
| Property | Value |
|---|---|
| font | Montserrat 16px/24px 700, letter-spacing: 0.5px |
| color | #FFFFFF |
| text-align | justify |

**Award Count Number:**
| Property | Value |
|---|---|
| font | Montserrat 36px/44px 700 |
| color | #FFEA9E (gold) |

**Award Value (e.g. "7.000.000 VNĐ"):**
| Property | Value |
|---|---|
| font | Montserrat 24px/32px 700 |
| color | #FFEA9E (gold) |

**"Số lượng giải thưởng:" / "Giá trị giải thưởng:" Label:**
| Property | Value |
|---|---|
| font | Montserrat 24px/32px 700 |
| color | #FFEA9E (gold) |

**"cho mỗi giải thưởng" / "cho cá nhân" / "cho tập thể" Sub-label:**
| Property | Value |
|---|---|
| font | Montserrat 16px/24px 700, letter-spacing: 0.15px |
| color | #FFFFFF |

**"Hoặc" Separator (Signature 2025 card only):**
| Property | Value |
|---|---|
| container | flex-row, align-items: center, justify-content: center, gap: 8px |
| line | flex: 1, height: 1px, background: #2E3940 |
| text | Montserrat 14px/20px 700, color: #FFFFFF |

**Unit Label (e.g. "Đơn vị", "Cá nhân", "Tập thể"):**
| Property | Value |
|---|---|
| font | Montserrat 14px/20px 700, letter-spacing: 0.25px |
| color | #FFFFFF |

**Dividers within card:**
| Property | Value |
|---|---|
| width | 480px or 853px |
| height | 1px |
| background | #2E3940 |

---

### Sun*Kudos Section

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 335:12023 | - |
| width | 1152px | `width: 100%; max-width: 1152px` |
| height | 500px | `height: 500px` |
| border-radius | 16px | `border-radius: var(--radius-card)` |
| background | image + #0F0F0F | `background: url(...) no-repeat, #0F0F0F` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |

**"Sun* Kudos" Title:**
| Property | Value |
|---|---|
| font | Montserrat 57px/64px 700, letter-spacing: -0.25px |
| color | #FFEA9E (gold) |

**KUDOS Watermark:**
| Property | Value |
|---|---|
| font | SVN-Gotham 96.16px/24.04px 400, letter-spacing: -13% |
| color | #DBD1C1 |

**CTA Button "Chi tiết":**
| Property | Value | CSS |
|---|---|---|
| **Node ID** | I335:12023;313:8426 | - |
| width | 127px | `width: auto; min-width: 127px` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| background | #FFEA9E | `background-color: var(--color-brand-gold)` |
| border-radius | 4px | `border-radius: var(--radius-button)` |
| font | Montserrat 16px/24px 700 | `font-weight: 700` |
| color | dark (on gold bg) | `color: #00101A` |
| gap | 8px | `gap: 8px` |

**States:**
| State | Changes |
|---|---|
| Default | background: #FFEA9E; color: #00101A |
| Hover | background: #FAE287; transform: translateY(-1px); box-shadow: 0 2px 8px rgba(250,226,135,0.3) |
| Active | background: #E8D48C; transform: translateY(0) |
| Focus | outline: 2px solid #FFEA9E; outline-offset: 2px |

---

### Footer / Nav Bar

| Property | Value | CSS |
|---|---|---|
| width | 1440px | `width: 100%` |
| padding | 40px 90px | `padding: 40px 90px` |
| border-top | 1px solid #2E3940 | `border-top: 1px solid var(--color-divider)` |
| display | flex | `display: flex` |
| justify-content | space-between | `justify-content: space-between` |
| align-items | center | `align-items: center` |

**Footer Logo:**
| Property | Value |
|---|---|
| width | 69px |
| height | 64px |

**Footer Nav Links:**
| Property | Value |
|---|---|
| font | Montserrat 16px/24px 700, letter-spacing: 0.15px |
| color | #FFFFFF |
| text-align | center |

**Copyright Text:**
| Property | Value |
|---|---|
| font | Montserrat Alternates 16px/24px 700 |
| color | #FFFFFF |
| text-align | center |

---

## Component Hierarchy with Styles

```
Page (bg: #00101A, w: 1440px)
├── Header (h: 80px, px: 144px, py: 12px, bg: rgba(16,20,23,0.80), flex-row, space-between, fixed)
│   ├── LogoGroup (flex-row, gap: 238px)
│   │   ├── Logo (52x48px)
│   │   └── NavLinks (flex-row, gap: 24px)
│   │       ├── NavLink[active] (px: 16px, border-bottom: 1px gold, color: #FFEA9E, text-shadow: glow)
│   │       └── NavLink[inactive] (px: 16px, bg: rgba(gold,0.10), color: #FFF, radius: 4px)
│   └── Actions (flex-row, gap: 8px)
│       ├── NotificationBtn (40x40, radius: 4px, badge: red dot)
│       ├── LanguageBtn (radius: 4px)
│       └── ProfileBtn (40x40, border: 1px #998C5F, radius: 4px)
│
├── Keyvisual (w: 1440px, h: 547px, bg: cover image)
│   └── CoverOverlay (gradient: #00101A → transparent)
│
├── MainContent (px: 144px, py: 96px, flex-col, gap: 120px)
│   ├── TitleSection (w: 1152px, flex-col, gap: 16px)
│   │   ├── SubTitle ("Sun* Annual Awards 2025", 24px/32px 700, #FFF, center)
│   │   ├── Divider (1px, #2E3940)
│   │   └── MainTitle ("Hệ thống giải thưởng SAA 2025", 57px/64px 700, #FFEA9E)
│   │
│   ├── AwardSystem (w: 1152px, flex-row, gap: 80px)
│   │   ├── SidebarMenu (w: 178px, flex-col, gap: 16px, sticky top: 80px)
│   │   │   ├── MenuItem[active] (border-bottom: gold, color: gold, 14px/20px 700)
│   │   │   └── MenuItem[default] (radius: 4px, color: #FFF, 14px/20px 700)
│   │   │
│   │   └── AwardList (w: 853px, flex-col, gap: 80px)
│   │       ├── AwardCard (flex-row, gap: 40px)
│   │       │   ├── PictureFrame (336x336, border: 1px #FFEA9E, radius: 24px, shadow: gold-glow, blend: screen)
│   │       │   └── ContentCard (w: 480px, bg: rgba(0,16,26,0.40), radius: 16px, backdrop: blur(32px), flex-col, gap: 32px)
│   │       │       ├── Title (24px/32px 700, #FFEA9E)
│   │       │       ├── Description (16px/24px 700, #FFF, justify, letter-spacing: 0.5px, multi-paragraph)
│   │       │       ├── Divider (1px, #2E3940)
│   │       │       ├── CountSection
│   │       │       │   ├── Label "Số lượng giải thưởng:" (24px/32px 700, gold)
│   │       │       │   ├── Number (36px/44px 700, gold) + UnitLabel (14px, #FFF)
│   │       │       ├── Divider
│   │       │       └── ValueSection
│   │       │           ├── Label "Giá trị giải thưởng:" (24px/32px 700, gold)
│   │       │           ├── Amount "7.000.000 VNĐ" (24px/32px 700, gold)
│   │       │           └── SubLabel "cho mỗi giải thưởng" (16px, #FFF) — below amount
│   │       │
│   │       ├── AwardCard (D.2 Top Project — same layout)
│   │       ├── AwardCard (D.3 Top Project Leader)
│   │       ├── AwardCard (D.4 Best Manager)
│   │       ├── AwardCard (D.5 Signature 2025 — has 2 value rows with "Hoặc" separator)
│   │       └── AwardCard (D.6 MVP)
│   │
│   └── SunKudos (w: 1152px, h: 500px, radius: 16px, bg: image + #0F0F0F, flex, center)
│       ├── Content (w: 470px, flex-col, gap: 32px)
│       │   ├── SubLabel ("ĐIỂM MỚI CỦA SAA 2025", 14px/20px 700, #FFF)
│       │   ├── Label ("Phong trào ghi nhận", 24px/32px 700, #FFF)
│       │   ├── Title ("Sun* Kudos", 57px/64px 700, #FFEA9E)
│       │   ├── Description (16px/24px 700, #FFF)
│       │   └── CTAButton ("Chi tiết", 127x56, bg: #FFEA9E, radius: 4px, px: 16px)
│       └── KudosGraphic (272x219, watermark: SVN-Gotham 96px, #DBD1C1)
│
└── Footer (px: 90px, py: 40px, border-top: 1px #2E3940, flex-row, space-between)
    ├── LogoNavGroup (flex-row, gap: 80px)
    │   ├── Logo (69x64px)
    │   └── NavLinks (flex-row)
    └── Copyright (Montserrat Alternates 16px/24px 700, #FFF, center)
```

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Max Width |
|---|---|---|
| Mobile | 0 | 767px |
| Tablet | 768px | 1024px |
| Desktop | 1025px | ∞ |

### Responsive Changes

#### Mobile (< 768px)

| Component | Changes |
|---|---|
| Container | padding: 16px, full-width |
| Header | padding: 12px 16px; hamburger menu |
| Sidebar Menu | hidden → horizontal scroll tabs or accordion |
| Award Cards | flex-col; image stacks above content; full-width |
| Picture Frame | 280x280px centered |
| Content Card | width: 100% |
| Hero Title | font-size: 32px/40px |
| SunKudos | flex-col; height: auto; content stacks above graphic |
| Footer | flex-col; gap: 24px; text-align: center |

#### Tablet (768px - 1024px)

| Component | Changes |
|---|---|
| Container | padding: 24px 48px |
| Sidebar Menu | 150px width or horizontal tabs |
| Award Cards | image 280x280; content flex-1 |
| SunKudos | adjust content width proportionally |

#### Desktop (≥ 1025px)

| Component | Changes |
|---|---|
| Container | max-width: 1440px; content: 1152px; margin: 0 auto |
| All components | As designed (default state) |

---

## Icon Specifications

| Icon Name | Size | Color | Usage |
|---|---|---|---|
| icon-bell | 20x20 | #FFFFFF | Header notification button |
| icon-user | 20x20 | #FFFFFF | Header profile button |
| icon-chevron-down | 16x16 | #FFFFFF | Language selector dropdown |
| icon-arrow-right | 16x16 | #00101A | CTA "Chi tiết" button icon |
| icon-nav-indicator | 8x8 | #FFEA9E | Active menu item indicator dot |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---|---|---|---|---|
| Nav Link | border-bottom, color, text-shadow | 200ms | ease-in-out | Click/Active |
| Menu Item | color, border-bottom | 200ms | ease-in-out | Click |
| Award Section | scroll-behavior | smooth | - | Menu click (scroll-to) |
| CTA Button | background-color, transform | 150ms | ease-in-out | Hover |
| Header | background-color | 200ms | ease | Scroll (sticky) |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|---|---|---|---|
| Header | (child of 313:8436) | `fixed top-0 w-full h-20 bg-[rgba(16,20,23,0.80)] flex items-center justify-between px-36 py-3 z-50` | `<Header />` |
| Nav Link (active) | - | `border-b border-[#FFEA9E] text-[#FFEA9E] font-bold text-sm` | `<NavLink active />` |
| Nav Link (default) | - | `bg-[rgba(255,234,158,0.10)] text-white font-bold text-sm rounded` | `<NavLink />` |
| Keyvisual | 313:8437 | `w-full h-[547px] bg-cover bg-center relative` | `<HeroBanner />` |
| Title Section | 313:8453 | `max-w-[1152px] flex flex-col gap-4` | `<SectionTitle />` |
| Sidebar Menu | 313:8459 | `w-[178px] flex flex-col gap-4 sticky top-20` | `<AwardNav />` |
| Menu Item | 313:8460-8465 | `px-4 py-4 flex items-center gap-1 font-bold text-sm` | `<AwardNavItem />` |
| Award Card Container | 313:8467-8510 | `flex flex-row gap-10` | `<AwardCard />` |
| Award Picture | I313:8467;214:2525 | `w-[336px] h-[336px] rounded-3xl border border-[#FFEA9E] shadow-[0_4px_4px_rgba(0,0,0,0.25),0_0_6px_#FAE287]` | `<AwardImage />` |
| Award Content | I313:8467;214:2526 | `w-[480px] rounded-2xl backdrop-blur-[32px] flex flex-col gap-8` | `<AwardContent />` |
| SunKudos | 335:12023 | `max-w-[1152px] h-[500px] rounded-2xl bg-[#0F0F0F] flex items-center justify-center` | `<SunKudos />` |
| CTA Button | I335:12023;313:8426 | `h-14 px-4 bg-[#FFEA9E] rounded text-[#00101A] font-bold flex items-center gap-2` | `<Button variant="cta" />` |
| Footer | (child of 313:8436) | `w-full px-[90px] py-10 border-t border-[#2E3940] flex items-center justify-between` | `<Footer />` |

---

## Notes

- All colors should use CSS variables for theming support
- Prefer Tailwind utility classes (project uses Tailwind CSS 4.x)
- Font `Montserrat` should be loaded via Google Fonts; `SVN-Gotham` may require local font files
- `backdrop-filter: blur(32px)` requires browser support check (widely supported)
- `mix-blend-mode: screen` on award pictures creates the glowing effect
- Ensure color contrast meets WCAG AA (gold #FFEA9E on dark bg #00101A passes)
- All icons **MUST BE** in **Icon Component** instead of svg files or img tags
- The sidebar navigation should use `scroll-behavior: smooth` with IntersectionObserver for active state tracking
