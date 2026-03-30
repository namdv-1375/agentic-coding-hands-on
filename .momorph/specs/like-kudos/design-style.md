# Design Style: Like Kudos

**Frame ID**: N/A (sub-feature of `2940:13431` Sun* Kudos)
**Frame Name**: Like Kudos (Heart Toggle)
**Figma Link**: https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/2940:13431
**Extracted At**: 2026-03-20

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|---|---|---|---|
| --color-heart-active | #FF0000 | 100% | Active (liked) heart icon fill |
| --color-heart-inactive | #999999 | 100% | Inactive (not liked) heart icon |
| --color-heart-count-text | #00101A | 100% | Heart count number text |
| --color-card-bg | #FFF8E1 | 100% | Card background (heart button context) |
| --color-toast-bg | #1A1A1A | 100% | Toast notification background |
| --color-toast-border | #998C5F | 100% | Toast border |
| --color-toast-text | #FFFFFF | 100% | Toast text color |
| --color-toast-icon-success | #4CAF50 | 100% | Toast success icon (green check). **NOTE**: Currently used for ALL toast messages including errors -- needs variant support |
| --color-toast-icon-error | #EF4444 | 100% | Toast error icon (proposed -- not yet implemented) |
| --color-disabled-opacity | - | 50% | Disabled heart button opacity |
| --color-heart-inactive-a11y | #666666 | 100% | Proposed accessible alternative for inactive heart (5.4:1 contrast on #FFF8E1). Current #999999 has only 2.3:1 ratio |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| --text-heart-count | Montserrat | 16px | 700 | 24px | 0 |
| --text-toast | Montserrat | 14px | 700 | 20px | 0 |

### Spacing

| Token Name | Value | Usage |
|---|---|---|
| --spacing-heart-gap | 4px | Gap between count text and heart icon |
| --spacing-toast-padding | 12px 24px | Toast internal padding |

### Border & Radius

| Token Name | Value | Usage |
|---|---|---|
| --radius-toast | 8px | Toast notification border-radius |
| --border-toast | 1px solid #998C5F | Toast notification border |

### Shadows

| Token Name | Value | Usage |
|---|---|---|
| (none) | - | No shadows on heart button |

---

## Layout Specifications

### HeartButton in All Kudos Card

The heart button is positioned in the **action bar** at the bottom of each `KudoPostCard`:

```
┌─────────────────────────────────────────────────────────────────────┐
│  KudoPostCard (680px, bg: #FFF8E1, radius: 24px, p: 40/40/16/40)  │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  ... (sender/receiver, category, time, message, images, tags) │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  Action Bar (600px, flex, justify-between, gap: 24px)         │  │
│  │  ┌──────────────────┐              ┌───────────────────────┐  │  │
│  │  │  HeartButton      │              │  CopyLinkButton       │  │  │
│  │  │  [1.000] [heart]  │              │  [icon] Copy Link     │  │  │
│  │  │  (flex, gap: 4px) │              │                       │  │  │
│  │  └──────────────────┘              └───────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

### HeartButton in Highlight Card

Same component, positioned in the action bar of `HighlightKudoCard`:

```
┌───────────────────────────────────────────────────────────────┐
│  HighlightKudoCard (528px, border: 4px #FFEA9E, bg: #FFF8E1) │
│  ...                                                          │
│  ┌───────────────────────────────────────────────────────────┐│
│  │  Action Bar (flex, justify-between)                       ││
│  │  ┌──────────────────┐  ┌────────────┐  ┌──────────────┐  ││
│  │  │  HeartButton      │  │ Copy Link  │  │ Xem chi tiet │  ││
│  │  │  [1.000] [heart]  │  │            │  │              │  ││
│  │  └──────────────────┘  └────────────┘  └──────────────┘  ││
│  └───────────────────────────────────────────────────────────┘│
└───────────────────────────────────────────────────────────────┘
```

### HeartButton in Kudos Detail Dialog

Same component, positioned in the action bar of `KudosDetailDialog`:

```
┌───────────────────────────────────────────────────────────────┐
│  KudosDetailDialog (max-w: 640px, bg: #FFF8E1, radius: 24px) │
│  ...                                                          │
│  ┌───────────────────────────────────────────────────────────┐│
│  │  Action Bar (flex, justify-between, border-t)             ││
│  │  ┌──────────────────┐              ┌───────────────────┐  ││
│  │  │  HeartButton      │              │  CopyLinkButton   │  ││
│  │  │  [1.000] [heart]  │              │  [icon] Copy Link │  ││
│  │  └──────────────────┘              └───────────────────┘  ││
│  └───────────────────────────────────────────────────────────┘│
└───────────────────────────────────────────────────────────────┘
```

Note: The detail dialog action bar has a `border-t border-[#00101A]/10` separator above it, unlike the feed and highlight cards.

---

## Component Style Details

### HeartButton

| Property | Value | CSS |
|---|---|---|
| **Node ID** | I3127:21871;256:5175 (feed), I2940:13465;335:9462 (highlight) | - |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 4px | `gap: 4px` (gap-1) |
| cursor | pointer | `cursor: pointer` |
| min-width | 44px | `min-width: 44px` (touch target) **NOTE: Not currently in code -- needs to be added** |
| min-height | 44px | `min-height: 44px` (touch target) **NOTE: Not currently in code -- needs to be added** |
| transition | transform 200ms ease-out | `transition: transform 200ms ease-out` |
| padding | 0 | Inline within action bar |

**States:**
| State | Changes |
|---|---|
| Default (not hearted) | Heart icon: gray (#999), outline style; count text: #00101A |
| Active (hearted) | Heart icon: red (#FF0000), filled style; count text: #00101A |
| Hover | No explicit hover change (animation on click only) |
| Click animation | `transform: scale(1.25)` for 200ms, then back to `scale(1.0)` |
| Disabled (own kudos) | `opacity: 0.5`, `cursor: not-allowed`, no click handler |
| Focus | Browser default focus outline (or custom `outline: 2px solid #FFEA9E, outline-offset: 2px`) |
| Reduced motion | `transition: none` (no scale animation, instant color change) |

---

### Heart Count Text

| Property | Value | CSS |
|---|---|---|
| font-family | Montserrat | `font-family: var(--font-montserrat)` |
| font-size | 16px | `font-size: 16px` (text-base) |
| font-weight | 700 | `font-weight: 700` (font-bold) |
| line-height | 24px | `line-height: 24px` (leading-6) |
| color | #00101A | `color: #00101A` |
| number-format | vi-VN | `Intl.NumberFormat("vi-VN")` -- uses "." as thousands separator |

---

### Heart Icon (Inactive - Outline)

| Property | Value | CSS |
|---|---|---|
| width | 20px | `width: 20px` (w-5) |
| height | 20px | `height: 20px` (h-5) |
| color | #999999 | `color: #999999` (text-[#999]) **A11Y WARNING: 2.3:1 contrast on #FFF8E1 -- fails WCAG AA. Consider #666666 (5.4:1)** |
| fill | none | Outline only (stroke-based SVG) |
| stroke-width | 1.5px | SVG stroke |

---

### Heart Icon (Active - Filled)

| Property | Value | CSS |
|---|---|---|
| width | 20px | `width: 20px` (w-5) |
| height | 20px | `height: 20px` (h-5) |
| color | #FF0000 | `color: #FF0000` (text-[#FF0000]) |
| fill | currentColor | Filled heart SVG |

---

### Toast Notification (Error / Generic)

> **NOTE**: Current `Toast` component (`src/components/kudos/toast.tsx`) always shows a green CheckIcon (`#4CAF50`) regardless of message type. When used for error messages from HeartButton, this creates a misleading visual. Consider adding a `variant: "success" | "error"` prop with distinct icon/color.

| Property | Value | CSS |
|---|---|---|
| position | fixed | `position: fixed` |
| bottom | 24px | `bottom: 24px` (bottom-6) |
| right | 24px | `right: 24px` (right-6) |
| z-index | 100 | `z-index: 100` (z-[100]) |
| max-width | 360px | `max-width: 360px` |
| padding | 12px 24px | `padding: 12px 24px` (py-3 px-6) |
| background | #1A1A1A | `background: #1A1A1A` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| border-radius | 8px | `border-radius: 8px` (rounded-lg) |
| text | Montserrat 14px/20px 700, white | Error message text |
| duration | 3000ms | Auto-dismiss after 3 seconds |
| aria | role="status", aria-live="polite" | Screen reader announcement (both attributes used in code) |

---

## Component Hierarchy with Styles

```
HeartButton (flex, items-center, gap-1, transition-transform 200ms ease-out)
├── CountText (text-base font-bold font-montserrat text-[#00101A])
│   └── "1.000" (Intl.NumberFormat("vi-VN"))
├── HeartIcon (w-5 h-5)
│   ├── [if not hearted] HeartIcon (outline, text-[#999])
│   └── [if hearted] HeartFilledIcon (filled, text-[#FF0000])
└── Toast (fixed bottom-6 right-6 z-[100], conditionally rendered)
    └── "Khong the thuc hien. Vui long thu lai."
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
| HeartButton | Same layout; touch target ensured at 44x44px minimum |
| Heart count text | Same size (16px) |
| Heart icon | Same size (20x20px) |
| Action bar | May stack or wrap if card width < 300px |

#### Tablet (768px - 1024px)

| Component | Changes |
|---|---|
| HeartButton | No changes from desktop |

#### Desktop (>= 1025px)

| Component | Changes |
|---|---|
| All | As designed (default state) |

---

## Icon Specifications

| Icon Name | Size | Color (inactive) | Color (active) | Usage |
|---|---|---|---|---|
| HeartIcon | 20x20 | #999999 | N/A | Not-liked state (outline) |
| HeartFilledIcon | 20x20 | N/A | #FF0000 | Liked state (filled) |

Both icons are rendered as React components from `src/components/ui/kudos-icons.tsx` (not SVG files or img tags, per constitution).

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---|---|---|---|---|
| HeartButton | transform (scale) | 200ms | ease-out | Click (1.0 -> 1.25 -> 1.0) |
| HeartIcon color | color | instant | - | State change (red <-> gray) |
| Toast enter | opacity, translateY | 200ms | ease-out | Error occurs |
| Toast exit | opacity | 200ms | ease-out | Auto-dismiss (3000ms) |

**Reduced motion**: When `prefers-reduced-motion: reduce` is set:
- HeartButton scale animation: disabled (`motion-reduce:transition-none`)
- Toast transitions: instant or simple opacity fade

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|---|---|---|---|
| Heart button (feed) | I3127:21871;256:5175 | `flex items-center gap-1 transition-transform duration-200 ease-out motion-reduce:transition-none` | `<HeartButton variant="feed" />` |
| Heart button (highlight) | I2940:13465;335:9462 | Same as feed | `<HeartButton variant="highlight" />` |
| Heart button (detail dialog) | (within dialog) | Same as feed (default variant) | `<HeartButton />` (no variant prop) |
| Heart count | (within button) | `text-base font-bold font-[family-name:var(--font-montserrat)] text-[#00101A]` | `<span>` within HeartButton |
| Heart icon (inactive) | icon-heart | `w-5 h-5 text-[#999]` | `<HeartIcon />` |
| Heart icon (active) | icon-heart | `w-5 h-5 text-[#FF0000]` | `<HeartFilledIcon />` |
| Disabled state | - | `disabled:opacity-50 disabled:cursor-not-allowed` | `disabled` prop on `<button>` |
| Toast | (dynamic) | `fixed bottom-6 right-6 z-[100] max-w-[360px] px-6 py-3 bg-[#1A1A1A] border border-[#998C5F] rounded-lg` | `<Toast />` |

---

## Notes

- All colors are derived from the parent Sun* Kudos design system (`2940:13431`).
- The HeartButton component is reused across three contexts (feed, highlight, and detail dialog) with the same visual style. The `variant` prop exists for potential future differentiation but currently all render identically.
- Icon components (`HeartIcon`, `HeartFilledIcon`) MUST be React components per constitution, not SVG files or img tags.
- The heart count text sits **before** the icon (left of icon) in the layout, matching the Figma design.
- Font uses CSS variable `var(--font-montserrat)` which is set up in the Next.js layout via `next/font`.
