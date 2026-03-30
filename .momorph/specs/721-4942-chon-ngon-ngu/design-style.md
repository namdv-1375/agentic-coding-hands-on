# Design Style: Language Selection Dropdown (Chon Ngon Ngu)

**Frame ID**: `721:4942`
**Frame Name**: `Dropdown-ngon ngu`
**Figma Link**: https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/721:4942
**Extracted At**: 2026-03-18

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-dropdown-bg | #00070C | 100% | Dropdown container background (CSS var: --Details-Container-2) |
| --color-dropdown-border | #998C5F | 100% | Dropdown border (CSS var: --Details-Border) |
| --color-selected-bg | rgba(255, 234, 158, 0.2) | 20% | Selected language item background highlight |
| --color-option-bg | transparent | 0% | Unselected language item background |
| --color-text-label | #FFFFFF | 100% | Language code text (VN, EN) |
| --color-frame-bg | #696969 | 100% | Frame background (design context only, not used in implementation) |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-lang-label | Montserrat | 16px | 700 | 24px | 0.15px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-dropdown-padding | 6px | Dropdown container padding |
| --spacing-item-padding | 16px | Language item internal padding |
| --spacing-icon-label-gap | 4px | Gap between flag icon and language code |
| --spacing-item-content-gap | 2px | Gap between icon+label group internal elements |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-dropdown | 8px | Dropdown container corners |
| --radius-item-selected | 2px | Selected item outer radius |
| --radius-item-inner | 4px | Item inner content radius |
| --border-dropdown | 1px solid #998C5F | Dropdown container border |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-dropdown | 0 4px 12px rgba(0, 0, 0, 0.3) | Dropdown elevation (**predicted** — not visible in Figma frame, add if needed) |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| width | auto (content-driven) | Fits language items |
| padding | 6px | All sides |
| background | #00070C | Dark container |
| border | 1px solid #998C5F | Gold-toned border |
| border-radius | 8px | Rounded corners |

### Flex Layout

| Property | Value | Notes |
|----------|-------|-------|
| display | flex | Vertical stack |
| flex-direction | column | Items stacked vertically |
| align-items | flex-start | Left-aligned items |

### Layout Structure (ASCII)

```
┌─────────────────────────────────────────────┐
│  Dropdown Container (p: 6px, bg: #00070C)   │
│  border: 1px solid #998C5F, radius: 8px     │
│                                             │
│  ┌─────────────────────────────────────┐    │
│  │  A.1 Selected Item (108x56px)       │    │
│  │  bg: rgba(255,234,158,0.2)          │    │
│  │  radius: 2px                        │    │
│  │  ┌────────────────────────────┐     │    │
│  │  │  Button (p: 16px, radius: 4px)│  │    │
│  │  │  ┌──────┐ ┌────┐          │     │    │
│  │  │  │ Flag │ │ VN │          │     │    │
│  │  │  │24x24 │ │16px│          │     │    │
│  │  │  └──────┘ └────┘          │     │    │
│  │  │  gap: 4px                  │     │    │
│  │  └────────────────────────────┘     │    │
│  └─────────────────────────────────────┘    │
│                                             │
│  ┌─────────────────────────────────────┐    │
│  │  A.2 Option Item (110x56px)         │    │
│  │  bg: transparent                    │    │
│  │  ┌────────────────────────────┐     │    │
│  │  │  Button (p: 16px, radius: 4px)│  │    │
│  │  │  ┌──────┐ ┌────┐          │     │    │
│  │  │  │ Flag │ │ EN │          │     │    │
│  │  │  │24x24 │ │16px│          │     │    │
│  │  │  └──────┘ └────┘          │     │    │
│  │  │  gap: 4px                  │     │    │
│  │  └────────────────────────────┘     │    │
│  └─────────────────────────────────────┘    │
│                                             │
└─────────────────────────────────────────────┘
```

---

## Component Style Details

### A_Dropdown-List - Language Dropdown Container

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `525:11713` | - |
| **Component ID** | `362:6179` (set: `563:8216`) | - |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| align-items | flex-start | `align-items: flex-start` |
| padding | 6px | `padding: 6px` |
| background | #00070C | `background-color: #00070C` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| border-radius | 8px | `border-radius: 8px` |
| position | absolute | `position: absolute` |
| z-index | dropdown layer | `z-index: 60` |

**States:**

| State | Changes |
|-------|---------|
| Closed | Hidden (`display: none` or `opacity: 0; pointer-events: none`) |
| Open | Visible (`display: flex` or `opacity: 1; pointer-events: auto`) |

---

### A.1_tieng Viet - Vietnamese Language Item (Selected)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I525:11713;362:6085` | - |
| **Component ID** | `186:1692` (set: `186:1695`) | - |
| width | 108px | `width: 108px` |
| height | 56px | `height: 56px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| padding | 0px | `padding: 0` |
| border-radius | 2px | `border-radius: 2px` |
| background | rgba(255, 234, 158, 0.2) | `background-color: rgba(255, 234, 158, 0.2)` |

**Inner Button (Node: `I525:11713;362:6085;186:1821`):**

| Property | Value | CSS |
|----------|-------|-----|
| **Component ID** | `186:1433` (set: `186:1426`) | - |
| width | 108px | `width: 100%` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| border-radius | 4px | `border-radius: 4px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| cursor | pointer | `cursor: pointer` |

**Sub-elements:**

| Element | Node ID | Style |
|---------|---------|-------|
| Flag icon (VN) | `I525:11713;362:6085;186:1821;186:1709` | 24x24px container; inner flag 20x15px |
| Label "VN" | `I525:11713;362:6085;186:1821;186:1439` | Montserrat 16px/700/24px, #FFFFFF, letter-spacing: 0.15px, text-align: center |
| Content frame | `I525:11713;362:6085;186:1821;186:1937` | flex, gap: 4px, items-center |

**States:**

| State | Changes |
|-------|---------|
| Selected | background: rgba(255, 234, 158, 0.2) |
| Hover | background: rgba(255, 234, 158, 0.3) (enhanced highlight) |
| Active | background: rgba(255, 234, 158, 0.4) |

---

### A.2_tieng Anh - English Language Item (Unselected)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I525:11713;362:6128` | - |
| **Component ID** | `186:1694` (set: `186:1695`) | - |
| width | 110px | `width: 110px` |
| height | 56px | `height: 56px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |
| padding | 0px | `padding: 0` |
| border-radius | 0px | `border-radius: 0` |
| background | transparent | `background-color: transparent` |

**Inner Button (Node: `I525:11713;362:6128;186:1903`):**

| Property | Value | CSS |
|----------|-------|-----|
| **Component ID** | `186:1433` (set: `186:1426`) | - |
| width | 110px | `width: 100%` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| border-radius | 4px | `border-radius: 4px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| cursor | pointer | `cursor: pointer` |

**Sub-elements:**

| Element | Node ID | Style |
|---------|---------|-------|
| Flag icon (GB) | `I525:11713;362:6128;186:1903;186:1709` | 24x24px container; inner flag 20x15px |
| Label "EN" | `I525:11713;362:6128;186:1903;186:1439` | Montserrat 16px/700/24px, #FFFFFF, letter-spacing: 0.15px, text-align: center |
| Content frame | `I525:11713;362:6128;186:1903;186:1937` | flex, gap: 4px, items-center |

**States:**

| State | Changes |
|-------|---------|
| Default | background: transparent |
| Hover | background: rgba(255, 255, 255, 0.1); border-radius: 4px |
| Active | background: rgba(255, 234, 158, 0.2) |
| Selected (when chosen) | background: rgba(255, 234, 158, 0.2); border-radius: 2px |

---

## Component Hierarchy with Styles

```
A_Dropdown-List [525:11713] (flex, flex-col, p: 6px, bg: #00070C, border: 1px solid #998C5F, radius: 8px)
├── A.1_tieng Viet [I525:11713;362:6085] (108x56px, bg: rgba(255,234,158,0.2), radius: 2px)
│   └── Button [I525:11713;362:6085;186:1821] (p: 16px, radius: 4px, flex, items-center, justify-between)
│       └── Frame 485 [I525:11713;362:6085;186:1821;186:1937] (flex, gap: 4px, items-center)
│           ├── IC [I525:11713;362:6085;186:1821;186:1709] (24x24px)
│           │   └── VN - Vietnam flag (20x15px, white base)
│           └── Text "VN" [I525:11713;362:6085;186:1821;186:1439] (Montserrat 16px/700, white, ls: 0.15px)
│
└── A.2_tieng Anh [I525:11713;362:6128] (110x56px, bg: transparent)
    └── Button [I525:11713;362:6128;186:1903] (p: 16px, radius: 4px, flex, items-center, justify-between)
        └── Content [I525:11713;362:6128;186:1903;186:1937] (flex, gap: 4px, items-center)
            ├── IC [I525:11713;362:6128;186:1903;186:1709] (24x24px)
            │   └── GB-NIR - UK flag (20x15px, white base)
            └── Text "EN" [I525:11713;362:6128;186:1903;186:1439] (Montserrat 16px/700, white, ls: 0.15px)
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
| Dropdown Container | Same dimensions (component is small enough for all viewports) |
| Position | Positioned relative to the language selector trigger in the header |
| Touch targets | Each item already meets 56px height (exceeds 44px minimum) |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Dropdown Container | No changes needed |
| Position | Same as mobile |

#### Desktop (>= 1024px)

| Component | Changes |
|-----------|---------|
| All | As designed |
| Position | Absolutely positioned below the header language selector |

---

## Icon Specifications

| Icon Name | Node ID | Size | Color | Usage |
|-----------|---------|------|-------|-------|
| Vietnam Flag | `I525:11713;362:6085;186:1821;186:1709` | 24x24px (flag: 20x15px) | Multicolor (red bg, yellow star) | Vietnamese language option |
| UK Flag | `I525:11713;362:6128;186:1903;186:1709` | 24x24px (flag: 20x15px) | Multicolor (Union Jack) | English language option |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Dropdown container | opacity, transform (translateY) | 150ms | ease-out | Open/Close toggle |
| Language item | background-color | 150ms | ease-in-out | Hover |
| Language item | background-color | 100ms | ease-in | Active/Click |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind Classes | React Component |
|----------------|---------------|-----------------|-----------------|
| Dropdown container | `525:11713` | `flex flex-col p-1.5 bg-[#00070C] border border-[#998C5F] rounded-lg absolute z-60` | `<LanguageDropdown>` (Client Component) |
| Selected item (VN) | `I525:11713;362:6085` | `w-[108px] h-14 flex items-center rounded-sm bg-[rgba(255,234,158,0.2)]` | `<LanguageOption selected>` |
| Unselected item (EN) | `I525:11713;362:6128` | `w-[110px] h-14 flex items-center justify-center` | `<LanguageOption>` |
| Item button | `186:1821` / `186:1903` | `w-full h-14 p-4 rounded flex items-center justify-between cursor-pointer` | `<button>` inside `<LanguageOption>` |
| Flag icon container | `186:1709` | `w-6 h-6 flex items-center justify-center` | `<FlagIcon locale="vn"\|"en">` |
| Language label | `186:1439` | `text-base font-bold leading-6 text-white tracking-[0.15px] text-center font-montserrat` | `<span>` |
| Content wrapper | `186:1937` | `flex items-center gap-1` | `<div>` |

---

## Notes

- This dropdown is a sub-component of the header language selector (see Login screen `662:14387`, node `I662:14391;186:1601`)
- The dropdown appears when the user clicks the language selector trigger button in the header
- The component uses Figma component set `186:1695` for language items and `563:8216` for the dropdown list
- Flag icons should be implemented as Icon Components (SVG), not image files, per project constitution
- The dropdown should close when clicking outside (click-away listener)
- The dropdown should close after a language is selected
- Font "Montserrat" must be loaded via `next/font` as specified in the constitution
- The selected item is visually distinguished by the gold-tinted background (`rgba(255, 234, 158, 0.2)`)
- All interactive elements must have visible focus indicators for keyboard navigation (outline: 2px solid #998C5F, outline-offset: 2px)
- **Width note**: VN item is 108px and EN item is 110px in Figma — this is likely a rounding artifact. Implementation should use consistent width (e.g., `w-full` within the dropdown container)

---

## Existing Implementation Differences

The current `LanguageSelector` at `src/components/layout/language-selector.tsx` has these styling differences from the Figma design that need to be fixed:

| Property | Current Code | Figma Design |
|----------|-------------|--------------|
| Dropdown bg | `bg-[#0B0F12]/95` | `bg-[#00070C]` |
| Dropdown border | `border-[#2E3940]` | `border-[#998C5F]` (gold) |
| Selected bg | `bg-white/5` | `bg-[rgba(255,234,158,0.2)]` (gold tint) |
| Item labels | Full names ("Tiếng Việt") | Short codes ("VN", "EN") |
| Dropdown width | `min-w-[160px]` | ~110px (compact, content-driven) |
| Dropdown radius | `rounded-lg` | `rounded-lg` ✅ (matches) |
| Item padding | `px-4 py-3` | `p-4` (16px all sides) |
| Backdrop blur | `backdrop-blur-[12px]` | Not specified in Figma (remove or keep as enhancement) |
