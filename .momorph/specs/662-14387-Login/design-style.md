# Design Style: Login

**Frame ID**: `662:14387`
**Frame Name**: `Login`
**Figma Link**: https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/662:14387
**Extracted At**: 2026-03-10

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-primary | #00101A | 100% | Page background, dark theme base |
| --color-bg-header | #0B0F12 | 80% | Header bar background |
| --color-bg-button | #FFEA9E | 100% | Login button background |
| --color-text-primary | #FFFFFF | 100% | Headings, body text, navigation |
| --color-text-button | #00101A | 100% | Button label text |
| --color-border-footer | #2E3940 | 100% | Footer top border |
| --color-gradient-overlay | linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%) | - | Left-side gradient over key visual |
| --color-gradient-bottom | linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%) | - | Bottom gradient fade |
| --color-error | #EF4444 | 100% | Error messages (OAuth failures) |
| --color-error-bg | rgba(239,68,68,0.1) | 10% | Error message background |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-body-hero | Montserrat | 20px | 700 | 40px | 0.5px |
| --text-button-label | Montserrat | 22px | 700 | 28px | 0px |
| --text-nav-lang | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-footer | Montserrat Alternates | 16px | 700 | 24px | 0% |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-page-x | 144px | Page horizontal padding (desktop) |
| --spacing-page-y | 96px | Hero section vertical padding |
| --spacing-header-x | 144px | Header horizontal padding |
| --spacing-header-y | 12px | Header vertical padding |
| --spacing-footer-x | 90px | Footer horizontal padding |
| --spacing-footer-y | 40px | Footer vertical padding |
| --spacing-hero-gap | 80px | Gap between key visual and content |
| --spacing-content-gap | 24px | Gap between text and button |
| --spacing-button-x | 24px | Button horizontal padding |
| --spacing-button-y | 16px | Button vertical padding |
| --spacing-button-icon-gap | 8px | Gap between button text and icon |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-button | 8px | Login button corners |
| --radius-lang | 4px | Language selector corners |
| --border-footer | 1px solid #2E3940 | Footer top divider |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-button-hover | 0 4px 12px rgba(255,234,158,0.3) | Login button hover elevation (predicted) |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 1440px | Full viewport desktop design |
| height | 1024px | Full viewport height |
| background | #00101A | Dark theme base |

### Screen Structure

| Property | Value | Notes |
|----------|-------|-------|
| display | flex | Implicit layered layout (absolute positioning) |
| overflow | hidden | Background images clipped |

### Layout Structure (ASCII)

```
┌──────────────────────────────────────────────────────────────────┐
│  Screen (1440x1024, bg: #00101A)                                 │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  [Z1] C_Keyvisual (1441x1022, background image, absolute)   ││
│  └──────────────────────────────────────────────────────────────┘│
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  [Z2] Gradient Overlay (left-to-right, 90deg)                ││
│  └──────────────────────────────────────────────────────────────┘│
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  [Z3] Bottom Gradient (bottom-to-top fade)                   ││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                  │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  [Z4] A_Header (1440x80, bg: #0B0F12/80%, px: 144, py: 12) ││
│  │  ┌──────────┐                               ┌──────────────┐││
│  │  │ A.1 Logo │                               │ A.2 VN ▼     │││
│  │  │ 52x48    │                               │ 108x56       │││
│  │  └──────────┘                               └──────────────┘││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                  │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  [Z5] B_Hero (1440x845, px: 144, py: 96)                    ││
│  │                                                              ││
│  │  ┌──────────────────────────┐                                ││
│  │  │ B.1 "ROOT FURTHER"      │                                ││
│  │  │ 451x200 (image)         │                                ││
│  │  └──────────────────────────┘                                ││
│  │         ↕ gap: 80px                                          ││
│  │  ┌──────────────────────────┐                                ││
│  │  │ B.2 Content (pl: 16px)  │                                ││
│  │  │ "Bat dau hanh trinh..." │                                ││
│  │  │ 480x80                  │                                ││
│  │  └──────────────────────────┘                                ││
│  │         ↕ gap: 24px                                          ││
│  │  ┌──────────────────────────┐                                ││
│  │  │ B.3 Login Button        │                                ││
│  │  │ 305x60, bg: #FFEA9E    │                                ││
│  │  │ radius: 8px, px: 24    │                                ││
│  │  │ "LOGIN With Google" [G] │                                ││
│  │  └──────────────────────────┘                                ││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                  │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  [Z6] D_Footer (border-top: 1px #2E3940, px: 90, py: 40)   ││
│  │           "Ban quyen thuoc ve Sun* (C) 2025"                 ││
│  └──────────────────────────────────────────────────────────────┘│
└──────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### A_Header - Navigation Bar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14391` | - |
| width | 1440px (full) | `width: 100%` |
| height | 80px | `height: 80px` |
| padding | 12px 144px | `padding: 12px 144px` |
| background | rgba(11, 15, 18, 0.8) | `background-color: rgba(11, 15, 18, 0.8)` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| position | absolute, top: 0 | `position: fixed; top: 0` |
| z-index | top layer | `z-index: 50` |
| backdrop-filter | blur(12px) | `backdrop-filter: blur(12px)` |

---

### A.1_Logo - Sun Annual Awards 2025

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I662:14391;186:2166` | - |
| width | 52px | `width: 52px` |
| height | 48px | `height: 48px` |
| content | Image (logo) | `<Image>` component |

---

### A.2_Language - Language Selector

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I662:14391;186:1601` | - |
| width | 108px | `width: auto` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| border-radius | 4px | `border-radius: 4px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 2px | `gap: 2px` |
| cursor | pointer | `cursor: pointer` |

**Sub-elements:**

| Element | Node ID | Style |
|---------|---------|-------|
| Flag icon | `I662:14391;186:1696;186:1821;186:1709` | 24x24px |
| Label "VN" | `I662:14391;186:1696;186:1821;186:1439` | Montserrat 16px/700/24px, #FFFFFF, letter-spacing: 0.15px |
| Chevron down | `I662:14391;186:1696;186:1821;186:1441` | 24x24px icon |

**States:**

| State | Changes |
|-------|---------|
| Default | transparent background |
| Hover | background: rgba(255,255,255,0.1), cursor: pointer |
| Active/Open | chevron rotates 180deg |

---

### B.1_Key Visual - "ROOT FURTHER" Logo

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2939:9548` | - |
| width | 451px | `width: 451px` |
| height | 200px | `height: auto` |
| aspect-ratio | 115/51 | `aspect-ratio: 115/51` |
| content | Image (logo) | `<Image>` with `object-fit: cover` |

---

### B.2_Content - Hero Description Text

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14753` | - |
| width | 480px | `max-width: 480px` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 20px | `font-size: 20px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 40px | `line-height: 40px` |
| letter-spacing | 0.5px | `letter-spacing: 0.5px` |
| color | #FFFFFF | `color: white` |
| text-align | left | `text-align: left` |
| content | "Bat dau hanh trinh cua ban cung SAA 2025.\nDang nhap de kham pha!" | Two lines |

---

### B.3_Login Button - "LOGIN With Google"

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14426` | - |
| width | 305px | `width: auto; min-width: 305px` |
| height | 60px | `height: 60px` |
| padding | 16px 24px | `padding: 16px 24px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| border-radius | 8px | `border-radius: 8px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 8px | `gap: 8px` |
| cursor | pointer | `cursor: pointer` |

**Label style:**

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I662:14426;186:1568` | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 22px | `font-size: 22px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 28px | `line-height: 28px` |
| color | #00101A | `color: #00101A` |
| text-align | center | `text-align: center` |
| content | "LOGIN With Google " | - |

**Google icon:**

| Property | Value |
|----------|-------|
| **Node ID** | `I662:14426;186:1766` |
| size | 24x24px |
| position | After text label |

**States:**

| State | Changes |
|-------|---------|
| Default | background: #FFEA9E |
| Hover | background: #FFE07A, box-shadow: 0 4px 12px rgba(255,234,158,0.3), transform: translateY(-1px) |
| Active | background: #FFD54F, transform: translateY(0) |
| Loading | opacity: 0.7, cursor: wait, Google icon replaced by a 24x24px spinning circle (border: 2px solid #00101A, border-top-color: transparent, `animate-spin`) |
| Disabled | opacity: 0.5, cursor: not-allowed |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Error Message (not in Figma - derived from FR-004)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | N/A (derived) | - |
| width | auto (max 480px) | `max-width: 480px` |
| padding | 12px 16px | `padding: 12px 16px` |
| background | rgba(239,68,68,0.1) | `background-color: rgba(239,68,68,0.1)` |
| border | 1px solid #EF4444 | `border: 1px solid #EF4444` |
| border-radius | 8px | `border-radius: 8px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 8px | `gap: 8px` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 14px | `font-size: 14px` |
| font-weight | 500 | `font-weight: 500` |
| line-height | 20px | `line-height: 20px` |
| color | #EF4444 | `color: #EF4444` |
| position | Between B.2_Content and B.3_LoginButton | Within content block (gap: 24px) |

---

### C_Keyvisual - Background Artwork

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14388` | - |
| width | 1441px | `width: 100%` |
| height | 1022px | `height: 100%` |
| position | absolute | `position: absolute; inset: 0` |
| z-index | 1 | `z-index: 0` |
| content | Background image | `object-fit: cover` |

**Gradient overlays:**

| Layer | Node ID | Value |
|-------|---------|-------|
| Left gradient | `662:14392` | `linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%)` |
| Bottom gradient | `662:14390` | `linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%)` |

---

### D_Footer - Copyright

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14447` | - |
| width | 1440px (full) | `width: 100%` |
| padding | 40px 90px | `padding: 40px 90px` |
| border-top | 1px solid #2E3940 | `border-top: 1px solid #2E3940` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |

**Footer text:**

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I662:14447;342:1413` | - |
| font-family | Montserrat Alternates | `font-family: 'Montserrat Alternates', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| color | #FFFFFF | `color: white` |
| text-align | center | `text-align: center` |
| content | "Ban quyen thuoc ve Sun* (C) 2025" | - |

---

## Component Hierarchy with Styles

```
Screen (w: 100vw, h: 100vh, bg: #00101A, overflow: hidden, position: relative)
├── C_Keyvisual (absolute, inset: 0, z-0)
│   └── BackgroundImage (object-fit: cover, 100%)
├── GradientLeft (absolute, inset: 0, z-1)
│   └── linear-gradient(90deg, #00101A 0%, #00101A 25.41%, transparent 100%)
├── GradientBottom (absolute, inset: 0, z-2)
│   └── linear-gradient(0deg, #00101A 22.48%, transparent 51.74%)
│
├── A_Header (fixed, top: 0, w: 100%, h: 80px, z-50, bg: rgba(11,15,18,0.8))
│   │  padding: 12px 144px, flex, items-center, justify-between
│   ├── A.1_Logo (52x48px)
│   │   └── Image (Sun Annual Awards 2025 logo)
│   └── A.2_Language (flex, items-center, gap: 2px, p: 16px, radius: 4px)
│       ├── FlagIcon (24x24px, Vietnam flag)
│       ├── Label "VN" (Montserrat 16px/700, white)
│       └── ChevronDown (24x24px, white)
│
├── B_Hero (relative, z-10, px: 144px, py: 96px, mt: 88px)
│   │  flex, flex-col, gap: 80px
│   ├── B.1_KeyVisual (451x200px)
│   │   └── Image ("ROOT FURTHER" logo, object-fit: cover)
│   └── ContentBlock (flex, flex-col, gap: 24px, pl: 16px)
│       ├── B.2_Content (max-w: 480px)
│       │   └── Text (Montserrat 20px/700/40px, white, ls: 0.5px)
│       │       "Bat dau hanh trinh cua ban cung SAA 2025."
│       │       "Dang nhap de kham pha!"
│       ├── ErrorMessage (conditional, max-w: 480px, bg: rgba(239,68,68,0.1), border: #EF4444)
│       │   ├── ErrorIcon (16x16px, #EF4444)
│       │   └── Text (Montserrat 14px/500, #EF4444)
│       └── B.3_LoginButton (305x60px, bg: #FFEA9E, radius: 8px, px: 24, py: 16)
│           ├── Label "LOGIN With Google" (Montserrat 22px/700, #00101A)
│           └── GoogleIcon (24x24px)
│
└── D_Footer (fixed/absolute bottom, w: 100%, border-top: 1px #2E3940)
    │  padding: 40px 90px, flex, items-center, justify-between
    └── FooterText (Montserrat Alternates 16px/700, white, center)
        "Ban quyen thuoc ve Sun* (C) 2025"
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
| A_Header | padding: 12px 16px; height: 64px |
| A.1_Logo | width: 40px, height: 36px |
| A.2_Language | padding: 8px |
| B_Hero | padding: 24px 16px; margin-top: 64px; gap: 40px |
| B.1_KeyVisual | width: 280px; height: auto |
| B.2_Content | font-size: 16px; line-height: 28px; max-width: 100% |
| B.3_LoginButton | width: 100%; height: 52px; font-size: 18px |
| D_Footer | padding: 24px 16px |
| D_Footer text | font-size: 14px |
| Gradient overlays | Adjust to cover more area for text readability |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| A_Header | padding: 12px 48px |
| B_Hero | padding: 48px; gap: 60px |
| B.1_KeyVisual | width: 360px; height: auto |
| B.2_Content | font-size: 18px |
| B.3_LoginButton | width: 305px (unchanged) |
| D_Footer | padding: 32px 48px |

#### Desktop (>= 1024px)

| Component | Changes |
|-----------|---------|
| All | As designed (1440px reference) |
| Container | max-width: 1440px; margin: 0 auto for larger screens |

---

## Icon Specifications

| Icon Name | Node ID | Size | Color | Usage |
|-----------|---------|------|-------|-------|
| Logo (SAA 2025) | `I662:14391;178:1033;178:1030` | 52x48px | Image | Header logo |
| Vietnam Flag | `I662:14391;186:1696;186:1821;186:1709` | 24x24px | Multicolor | Language selector |
| Chevron Down | `I662:14391;186:1696;186:1821;186:1441` | 24x24px | #FFFFFF | Language dropdown toggle |
| Google Icon | `I662:14426;186:1766` | 24x24px | Multicolor (brand) | Login button |
| ROOT FURTHER | `2939:9548` | 451x200px | Image | Hero key visual |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Login Button | background-color, box-shadow, transform | 150ms | ease-in-out | Hover |
| Login Button | opacity | 200ms | ease-in-out | Loading state |
| Language Selector | background-color | 150ms | ease-in-out | Hover |
| Language Chevron | transform (rotate) | 200ms | ease-out | Dropdown toggle |
| Language Dropdown | opacity, transform (translateY) | 150ms | ease-out | Open/Close |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind Classes | React Component |
|----------------|---------------|-----------------|-----------------|
| Screen bg | `662:14387` | `min-h-screen bg-[#00101A] relative overflow-hidden` | `<LoginPage>` (Server Component) |
| Background image | `662:14388` | `absolute inset-0 z-0` | `<Image>` (next/image) |
| Gradient left | `662:14392` | `absolute inset-0 z-[1]` + inline style `background: linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%)` | `<div>` (custom CSS needed - Tailwind cannot express 25.41% stop) |
| Gradient bottom | `662:14390` | `absolute inset-0 z-[2]` + inline style `background: linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%)` | `<div>` (custom CSS needed - Tailwind cannot express 22.48%/51.74% stops) |
| Header | `662:14391` | `fixed top-0 w-full h-20 z-50 bg-[#0B0F12]/80 backdrop-blur-md flex items-center justify-between px-36` | `<Header>` |
| Logo | `I662:14391;186:2166` | `w-[52px] h-12` | `<Image>` |
| Language selector | `I662:14391;186:1601` | `flex items-center gap-0.5 p-4 rounded cursor-pointer` | `<LanguageSelector>` (Client) |
| Hero section | `662:14393` | `relative z-10 px-36 py-24 mt-[88px] flex flex-col gap-20` | `<section>` |
| Key visual | `2939:9548` | `w-[451px] h-auto` | `<Image>` |
| Hero text | `662:14753` | `max-w-[480px] pl-4 text-xl font-bold leading-10 text-white tracking-wide` | `<p>` |
| Login button | `662:14426` | `flex items-center gap-2 px-6 py-4 bg-[#FFEA9E] rounded-lg min-w-[305px] h-[60px]` | `<LoginButton>` (Client) |
| Button label | `I662:14426;186:1568` | `text-[22px] font-bold leading-7 text-[#00101A] font-montserrat` | `<span>` |
| Google icon | `I662:14426;186:1766` | `w-6 h-6` | `<GoogleIcon>` |
| Error message | N/A | `max-w-[480px] p-3 bg-red-500/10 border border-red-500 rounded-lg flex items-center gap-2 text-sm text-red-500` | `<ErrorMessage>` (Client) |
| Footer | `662:14447` | `w-full border-t border-[#2E3940] py-10 px-[90px] flex items-center justify-between` | `<Footer>` |
| Footer text | `I662:14447;342:1413` | `text-base font-bold text-white font-['Montserrat_Alternates']` | `<p>` |

---

## Notes

- All colors use CSS variables where possible for theming support
- Prefer Tailwind utility classes (project uses Tailwind CSS v4)
- Font "Montserrat" and "Montserrat Alternates" MUST be loaded via Google Fonts or `next/font`
- The background artwork image MUST be optimized and served via Cloudflare Images if available
- Ensure color contrast meets WCAG AA: white text (#FFF) on #00101A provides ratio > 17:1 (passes AAA)
- Login button text (#00101A) on #FFEA9E provides ratio > 13:1 (passes AAA)
- All interactive elements MUST have visible focus indicators for keyboard navigation
- All icons MUST BE implemented as Icon Components, not raw SVG files or img tags
