# Design Style: Countdown Prelaunch Page

**Frame ID**: `2268:35127`
**Frame Name**: `Countdown - Prelaunch page`
**Figma Link**: https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/2268:35127
**Extracted At**: 2026-03-16

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|---|---|---|---|
| --color-page-bg | #00101A | 100% | Page background |
| --color-text-primary | #FFFFFF | 100% | Title text, countdown labels |
| --color-digit-border | #FFEA9E | 50% opacity via parent | Digit card border (gold) |
| --color-digit-text | #FFFFFF | 100% | Digital number text |
| --color-digit-bg-start | #FFFFFF | 100% (at top) | Digit card gradient start |
| --color-digit-bg-end | #FFFFFF | 10% (at bottom) | Digit card gradient end |

### Gradients

| Token Name | Value | Usage |
|---|---|---|
| --gradient-cover | `linear-gradient(18deg, #00101A 15.48%, rgba(0, 18, 29, 0.46) 52.13%, rgba(0, 19, 32, 0.00) 63.41%)` | Fullscreen overlay on background image |
| --gradient-digit-card | `linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.10) 100%)` | Digit card background (applied at 50% opacity) |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| --text-title | Montserrat | 36px | 700 italic | 48px | 0px |
| --text-digit | Digital Numbers | 73.73px | 400 | auto | 0% |
| --text-unit-label | Montserrat | 36px | 700 | 48px | 0px |

### Spacing

| Token Name | Value | Usage |
|---|---|---|
| --spacing-page-x | 144px | Main content horizontal padding |
| --spacing-page-y | 96px | Main content vertical padding |
| --spacing-title-to-timer | 24px | Gap between title and countdown timer |
| --spacing-unit-gap | 60px | Gap between countdown units (Days/Hours/Minutes) |
| --spacing-digit-gap | 21px | Gap between two digit cards within a unit |
| --spacing-digits-to-label | 21px | Gap between digit cards row and unit label text |

### Border & Radius

| Token Name | Value | Usage |
|---|---|---|
| --radius-digit-card | 12px | Digit card corners |
| --border-digit-card | 0.75px solid #FFEA9E | Digit card border (at 50% opacity) |

### Effects

| Token Name | Value | Usage |
|---|---|---|
| --blur-digit-card | blur(24.96px) | Digit card backdrop-filter (glass-morphism) |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|---|---|---|
| full-width | 1512px | Page canvas width (scales to viewport) |
| full-height | 1077px | Page canvas height (scales to viewport) |
| background | #00101A | Solid dark blue-black |

### Content Area ("Bìa")

| Property | Value | Notes |
|---|---|---|
| width | 1512px (100%) | Full page width |
| height | 456px | Content block height |
| padding | 96px 144px | Vertical & horizontal padding |
| display | flex | Main layout |
| flex-direction | column | Vertical stack |
| align-items | center | Center content horizontally |
| justify-content | center | Center content vertically |
| position | absolute | Positioned within page, bottom area |

### Layout Structure (ASCII)

```
┌──────────────────────────────────────────────────────────────────┐
│  Page (1512px x 1077px, bg: #00101A)                             │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  BG Image (1512x1077, cover, absolute, z:1)                │  │
│  │  [Colorful abstract artwork, right-aligned]                │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Gradient Overlay (1512x1077, absolute, z:1)               │  │
│  │  18deg: #00101A 15% → rgba(0,18,29,0.46) 52% → transparent│  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Content (px: 144px, py: 96px, flex-col, center, z:2)     │  │
│  │                                                            │  │
│  │              "Sự kiện sẽ bắt đầu sau"                      │  │
│  │      (Montserrat 36px/48px 700 italic, white, center)      │  │
│  │                                                            │  │
│  │  ┌──────────────────────────────────────────────────────┐  │  │
│  │  │  Countdown Timer (644px, flex-row, gap: 60px)        │  │  │
│  │  │                                                      │  │  │
│  │  │  ┌─ Days ──┐    ┌─ Hours ─┐    ┌─ Minutes ┐        │  │  │
│  │  │  │ [0] [0] │    │ [0] [5] │    │ [2] [0]  │        │  │  │
│  │  │  │  DAYS   │    │  HOURS  │    │ MINUTES  │        │  │  │
│  │  │  └─────────┘    └─────────┘    └──────────┘        │  │  │
│  │  │                                                      │  │  │
│  │  │  Each digit card:                                    │  │  │
│  │  │  77x123px, radius: 12px, border: 0.75px #FFEA9E     │  │  │
│  │  │  bg: gradient(white→white/10%), opacity: 0.5         │  │  │
│  │  │  backdrop-filter: blur(25px)                         │  │  │
│  │  │  font: Digital Numbers 73.7px, white                 │  │  │
│  │  └──────────────────────────────────────────────────────┘  │  │
│  │                                                            │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Background Image Layer

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2268:35129 | - |
| width | 1512px | `width: 100%` |
| height | 1077px | `height: 100%` |
| position | absolute | `position: absolute; inset: 0` |
| background | cover image | `background: url(...) center/cover no-repeat` |
| z-index | 1 | `z-index: 0` |

---

### Gradient Overlay

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2268:35130 | - |
| width | 1512px | `width: 100%; height: 100%` |
| position | absolute | `position: absolute; inset: 0` |
| background | gradient | `background: linear-gradient(18deg, #00101A 15.48%, rgba(0,18,29,0.46) 52.13%, rgba(0,19,32,0) 63.41%)` |
| z-index | 1 | `z-index: 1` |

---

### Content Area ("Bìa")

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2268:35131 | - |
| width | 1512px | `width: 100%` |
| padding | 96px 144px | `padding: 96px 144px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |
| gap | 24px | `gap: 24px` (title to timer) |

---

### Title Text ("Sự kiện sẽ bắt đầu sau")

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2268:35137 | - |
| font-family | Montserrat | `font-family: var(--font-montserrat)` |
| font-size | 36px | `font-size: 36px` |
| font-weight | 700 | `font-weight: 700` |
| font-style | italic | `font-style: italic` |
| line-height | 48px | `line-height: 48px` |
| letter-spacing | 0px | `letter-spacing: 0` |
| color | #FFFFFF | `color: white` |
| text-align | center | `text-align: center` |

---

### Countdown Timer Container

| Property | Value | CSS |
|---|---|---|
| **Node ID** | 2268:35138 | - |
| width | 644px | `width: auto` (hug content) |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |
| gap | 60px | `gap: 60px` |

---

### Countdown Unit (Days / Hours / Minutes)

| Property | Value | CSS |
|---|---|---|
| **Node IDs** | 2268:35139 (Days), 2268:35144 (Hours), 2268:35149 (Minutes) | - |
| width | 175px | `width: 175px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| align-items | flex-start | `align-items: flex-start` |
| gap | 21px | `gap: 21px` (between digit row and label) |

**Digit Row (Frame 485):**
| Property | Value | CSS |
|---|---|---|
| width | 175px | `width: 175px` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| gap | 21px | `gap: 21px` |

---

### Digit Card (Individual Number Box)

| Property | Value | CSS |
|---|---|---|
| **Component ID** | 186:2616 (component base) | - |
| **Example Instances** | 2268:35141 (Group 5), 2268:35142 (Group 4) | - |
| width | 77px | `width: 77px` |
| height | 123px | `height: 123px` |
| inner-box width | 76.8px | `width: 100%` |
| inner-box height | 122.88px | `height: 100%` |
| opacity | 0.5 | `opacity: 0.5` |
| background | gradient | `background: linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%)` |
| border | 0.75px solid #FFEA9E | `border: 0.75px solid #FFEA9E` |
| border-radius | 12px | `border-radius: 12px` |
| backdrop-filter | blur(24.96px) | `backdrop-filter: blur(25px)` |
| display | flex | `display: flex; align-items: center; justify-content: center` |

**Digit Text:**
| Property | Value | CSS |
|---|---|---|
| font-family | Digital Numbers | `font-family: 'Digital Numbers', monospace` |
| font-size | 73.73px | `font-size: 73.73px` (or ~74px) |
| font-weight | 400 | `font-weight: 400` |
| color | #FFFFFF | `color: white` |
| text-align | center | `text-align: center` |

---

### Unit Label (DAYS / HOURS / MINUTES)

| Property | Value | CSS |
|---|---|---|
| **Node IDs** | 2268:35143 (DAYS), 2268:35148 (HOURS), 2268:35153 (MINUTES) | - |
| font-family | Montserrat | `font-family: var(--font-montserrat)` |
| font-size | 36px | `font-size: 36px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 48px | `line-height: 48px` |
| letter-spacing | 0px | `letter-spacing: 0` |
| color | #FFFFFF | `color: white` |
| text-align | left | `text-align: left` |

---

## Component Hierarchy with Styles

```
Page (w: 1512px, h: 100vh, bg: #00101A, position: relative)
├── BG Image (absolute, inset: 0, z: 0, object-fit: cover)
├── Gradient Overlay (absolute, inset: 0, z: 1, 18deg gradient)
│
└── Content "Bìa" (relative, z: 2, px: 144px, py: 96px, flex-col, center)
    └── Countdown Section (flex-col, center, gap: 24px)
        ├── Title "Sự kiện sẽ bắt đầu sau" (Montserrat 36px/48px 700 italic, white, center)
        │
        └── Timer (flex-row, gap: 60px)
            ├── Days (175px, flex-col, gap: 21px)
            │   ├── DigitRow (flex-row, gap: 21px)
            │   │   ├── DigitCard[tens] (77x123, opacity: 0.5, glass, blur(25px), radius: 12px)
            │   │   │   └── Digit "0" (Digital Numbers 74px, white)
            │   │   └── DigitCard[ones] (same)
            │   │       └── Digit "0"
            │   └── Label "DAYS" (Montserrat 36px/48px 700, white)
            │
            ├── Hours (175px, flex-col, gap: 21px)
            │   ├── DigitRow (flex-row, gap: 21px)
            │   │   ├── DigitCard[tens] → "0"
            │   │   └── DigitCard[ones] → "5"
            │   └── Label "HOURS"
            │
            └── Minutes (175px, flex-col, gap: 21px)
                ├── DigitRow (flex-row, gap: 21px)
                │   ├── DigitCard[tens] → "2"
                │   └── DigitCard[ones] → "0"
                └── Label "MINUTES"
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
| Container | padding: 24px 16px; height: 100vh; min-height: 100svh |
| Title | font-size: 20px; line-height: 28px |
| Timer gap | gap: 24px (between units) |
| Digit Card | width: 48px; height: 77px |
| Digit Text | font-size: 46px |
| Unit Label | font-size: 16px; line-height: 24px |
| Digit gap | gap: 8px |

#### Tablet (768px - 1024px)

| Component | Changes |
|---|---|
| Container | padding: 48px 64px |
| Title | font-size: 28px; line-height: 36px |
| Timer gap | gap: 40px |
| Digit Card | width: 60px; height: 96px |
| Digit Text | font-size: 58px |
| Unit Label | font-size: 24px; line-height: 32px |

#### Desktop (≥ 1025px)

| Component | Changes |
|---|---|
| All | As designed (default state) |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---|---|---|---|---|
| Digit flip | opacity (crossfade) | 300ms | ease-in-out | Timer tick (every minute) |
| Page load | opacity, transform | 500ms | ease-out | Initial load (fade in + slide up) |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|---|---|---|---|
| Page container | 2268:35127 | `min-h-screen bg-[#00101A] relative overflow-hidden` | `<CountdownPage />` |
| BG Image | 2268:35129 | `absolute inset-0 z-0 object-cover` | `<Image fill />` |
| Gradient overlay | 2268:35130 | `absolute inset-0 z-[1]` + inline gradient | `<div />` |
| Content area | 2268:35131 | `relative z-10 flex flex-col items-center justify-center min-h-screen px-[144px] py-24` | `<main />` |
| Title text | 2268:35137 | `text-4xl font-bold italic leading-[48px] text-white text-center font-montserrat` | `<h1 />` |
| Timer container | 2268:35138 | `flex items-center gap-[60px]` | `<CountdownTimer />` |
| Unit container | 2268:35139 etc | `flex flex-col items-start gap-[21px]` | `<CountdownUnit />` |
| Digit row | child frames | `flex gap-[21px]` | inner flex |
| Digit card | 186:2616 instances | `w-[77px] h-[123px] rounded-xl border-[0.75px] border-[#FFEA9E] opacity-50 backdrop-blur-[25px]` | `<DigitCard />` |
| Digit text | digit text nodes | `font-['Digital_Numbers'] text-[74px] text-white` | `<span />` |
| Unit label | label text nodes | `text-4xl font-bold leading-[48px] text-white font-montserrat` | `<span />` |

---

## Notes

- Font `Digital Numbers` is a custom/web font that mimics LED/7-segment display numbers. Must be loaded locally or via CDN.
- The digit cards use glass-morphism: semi-transparent gradient background with backdrop-filter blur. The entire card is at `opacity: 0.5`.
- The background image is the same "ROOT FURTHER" keyvisual used across SAA 2025 pages.
- This is a standalone prelaunch page — **no header, no footer, no navigation**. It is shown before the event starts; once the countdown reaches zero, users should be redirected to the main site.
- The gradient overlay angle (18deg) is similar but not identical to the homepage overlay (12deg).
- `min-height: 100svh` should be used for mobile to handle address bar changes.
- All text uses `font-family: Montserrat` except the countdown digits which use `Digital Numbers`.
