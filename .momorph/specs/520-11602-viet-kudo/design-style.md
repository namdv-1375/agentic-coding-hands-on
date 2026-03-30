# Design Style: Viết Kudo (Write Kudos)

**Frame ID**: `520:11602`
**Frame Name**: `Viết Kudo`
**Figma Link**: https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/520:11602
**Extracted At**: 2026-03-19

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-modal-bg | #FFF8E1 | 100% | Modal background |
| --color-overlay | #00101A | 80% | Modal overlay/mask |
| --color-page-bg | #00101A | 100% | Page background |
| --color-text-primary | #00101A | 100% | Headings, labels, body text |
| --color-text-placeholder | #999999 | 100% | Input placeholders, hints |
| --color-text-required | #CF1322 | 100% | Required asterisk (*) |
| --color-border | #998C5F | 100% | Input borders, buttons |
| --color-btn-primary | #FFEA9E | 100% | Primary button (Gửi) background |
| --color-btn-delete | #D4271D | 100% | Image delete button |
| --color-link-community | #E46060 | 100% | "Tiêu chuẩn cộng đồng" link |
| --color-text-white | #FFFFFF | 100% | Navigation text on dark bg |
| --color-text-gold | #FFEA9E | 100% | Active nav item, accent text |
| --color-header-bg | #101417 | 80% | Header background |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-modal-title | Montserrat | 32px | 700 | 40px | 0 |
| --text-field-label | Montserrat | 22px | 700 | 28px | 0 |
| --text-input | Montserrat | 16px | 700 | 24px | 0 |
| --text-placeholder | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-hint | Montserrat | 16px | 700 | 24px | 0 |
| --text-btn-primary | Montserrat | 22px | 700 | 28px | 0 |
| --text-btn-secondary | Montserrat | 16px | 700 | 24px | 0 |
| --text-required | Noto Sans JP | 16px | 700 | 20px | 0 |
| --text-checkbox | Montserrat | 22px | 700 | 28px | 0 |
| --text-tag-label | Montserrat | 16px | 700 | 24px | 0 |
| --text-nav | Montserrat | 16px | 700 | 24px | 0.15px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-modal-padding | 40px | Modal internal padding |
| --spacing-section-gap | 32px | Gap between modal sections |
| --spacing-field-gap | 16px | Gap between label and input |
| --spacing-input-padding-x | 24px | Input horizontal padding |
| --spacing-input-padding-y | 16px | Input vertical padding |
| --spacing-toolbar-gap | 0px | Gap between toolbar buttons |
| --spacing-content-gap | 24px | Gap within content section |
| --spacing-tag-gap | 8px | Gap between hashtag chips |
| --spacing-image-gap | 16px | Gap between image thumbnails |
| --spacing-action-gap | 24px | Gap between action buttons |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-modal | 24px | Modal container |
| --radius-btn-primary | 8px | Primary button (Gửi) |
| --radius-btn-nav | 4px | Navigation buttons |
| --radius-input | 8px | Input fields |
| --radius-delete-btn | 71px | Image delete button (circle) |
| --border-input | 1px solid #998C5F | Input/button borders |
| --border-checkbox | 1px solid #999 | Checkbox border |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-modal | 0 20px 25px rgba(0,0,0,0.15) | Modal elevation |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| Screen width | 1440px | Desktop design width |
| Screen height | 1024px | Desktop design height |
| Modal width | 752px | Centered on screen |
| Modal height | 1012px | Near full-height |
| Modal padding | 40px | All sides |

### Grid/Flex Layout

| Property | Value | Notes |
|----------|-------|-------|
| display | flex | Modal uses flex column |
| flex-direction | column | Vertical stack |
| gap | 32px | Between major sections |
| align-items | stretch | Full width children |

### Layout Structure (ASCII)

```
┌─────────────────────────────────────────────────────────────┐
│  Overlay (1440x1024, bg: rgba(0,16,26,0.8))                │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  Modal (752px, padding: 40px, gap: 32px)            │    │
│  │  bg: #FFF8E1, radius: 24px                          │    │
│  │                                                     │    │
│  │  ┌─────────────────────────────────────────────┐    │    │
│  │  │  Title: "Gửi lời cám ơn..." (672px)         │    │    │
│  │  │  32px Montserrat Bold, color: #00101A        │    │    │
│  │  │  text-align: center                          │    │    │
│  │  └─────────────────────────────────────────────┘    │    │
│  │                                                     │    │
│  │  ┌──────────┐  ┌──────────────────────────────┐     │    │
│  │  │ Label    │  │  Search Input (514x56px)     │     │    │
│  │  │ "Người   │  │  placeholder: "Tìm kiếm"    │     │    │
│  │  │  nhận"*  │  │  border: 1px #998C5F         │     │    │
│  │  └──────────┘  └──────────────────────────────┘     │    │
│  │                                                     │    │
│  │  ┌──────────┐  ┌──────────────────────────────┐     │    │
│  │  │ "Danh    │  │  Title Input (514x56px)      │     │    │
│  │  │  hiệu"* │  │  + helper text below          │     │    │
│  │  └──────────┘  └──────────────────────────────┘     │    │
│  │                                                     │    │
│  │  ┌─────────────────────────────────────────────┐    │    │
│  │  │  Toolbar: [B][I][S][≡][🔗][❝] | link       │    │    │
│  │  │  border: 1px #998C5F                        │    │    │
│  │  ├─────────────────────────────────────────────┤    │    │
│  │  │  Textarea (672px, ~200px height)            │    │    │
│  │  │  placeholder: "Hãy gửi gắm lời cám ơn..." │    │    │
│  │  └─────────────────────────────────────────────┘    │    │
│  │  Hint: 'Bạn có thể "@ + tên" để nhắc...'          │    │
│  │                                                     │    │
│  │  ┌──────────┐  ┌──────────────────────────────┐     │    │
│  │  │"Hashtag"*│  │ [+ Hashtag] Tối đa 5        │     │    │
│  │  └──────────┘  └──────────────────────────────┘     │    │
│  │                                                     │    │
│  │  ┌──────────┐  ┌────┐┌────┐┌────┐┌────┐┌────┐┌──┐ │    │
│  │  │ "Image"  │  │ 80 ││ 80 ││ 80 ││ 80 ││ 80 ││+ │ │    │
│  │  │          │  │ px ││ px ││ px ││ px ││ px ││Im│ │    │
│  │  └──────────┘  └────┘└────┘└────┘└────┘└────┘└──┘ │    │
│  │                                                     │    │
│  │  [☐] Gửi lời cám ơn và ghi nhận ẩn danh           │    │
│  │                                                     │    │
│  │  ┌──────────────┐  ┌─────────────────────────┐     │    │
│  │  │  Hủy  ✕     │  │      Gửi  ▷            │     │    │
│  │  │  outlined    │  │  bg: #FFEA9E, r: 8px    │     │    │
│  │  └──────────────┘  └─────────────────────────┘     │    │
│  │                                                     │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Modal Container

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 520:11647 | - |
| width | 752px | `width: 752px` |
| height | auto (content-based) | `height: auto` |
| padding | 40px | `padding: 40px` |
| gap | 32px | `gap: 32px` |
| background | #FFF8E1 | `background-color: #FFF8E1` |
| border-radius | 24px | `border-radius: 24px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |

---

### Modal Title (A)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9870 | - |
| width | 672px (fill) | `width: 100%` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 32px | `font-size: 32px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 40px | `line-height: 40px` |
| color | #00101A | `color: #00101A` |
| text-align | center | `text-align: center` |

---

### Field Label (Người nhận, Danh hiệu, Hashtag, Image)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9872 (Người nhận), I520:11647;1688:10436 (Danh hiệu) | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 22px | `font-size: 22px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 28px | `line-height: 28px` |
| color | #00101A | `color: #00101A` |

**Required Asterisk (*)**:
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Noto Sans JP | `font-family: 'Noto Sans JP', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| color | #CF1322 | `color: #CF1322` |

---

### Search/Text Input

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9873 (Người nhận), I520:11647;1688:10437 (Danh hiệu) | - |
| width | 514px (fill) | `width: 100%; max-width: 514px` |
| height | 56px | `height: 56px` |
| padding | 16px 24px | `padding: 16px 24px` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| border-radius | 8px | `border-radius: 8px` |
| background | transparent | `background: transparent` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |

**States:**
| State | Changes |
|-------|---------|
| Placeholder | color: #999999 |
| Focus | border-color: #FFEA9E (predicted) |
| Error | border-color: #CF1322, show error message |
| Filled | color: #00101A |

**Dropdown icon (Người nhận):**
| Property | Value |
|----------|-------|
| Node ID | I520:11647;520:9873;186:2761 |
| Size | 24x24px |
| Position | Right side of input |

---

### Helper Text (Danh hiệu)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;1688:10447 | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| color | #999999 | `color: #999999` |
| content | "Ví dụ: Người truyền động lực cho tôi.\nDanh hiệu sẽ hiển thị làm tiêu đề Kudos của bạn." | - |

**Input Placeholder Texts:**
| Input | Placeholder | Node ID |
|-------|-------------|---------|
| Người nhận | "Tìm kiếm" | I520:11647;520:9873;186:2760 |
| Danh hiệu | "Dành tặng một danh hiệu cho đồng đội" | I520:11647;1688:10437;186:2760 |
| Nội dung (Textarea) | "Hãy gửi gắm lời cám ơn và ghi nhận đến đồng đội tại đây nhé!" | I520:11647;520:9886;186:2760 |

---

### Rich Text Toolbar (C)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9877 | - |
| width | 672px (fill) | `width: 100%` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |

**Toolbar Buttons (B, I, S, List, Link, Quote):**
| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | I520:11647;520:9881 (B), I520:11647;662:11119 (I), I520:11647;662:11213 (S), I520:11647;662:10376 (List), I520:11647;662:10507 (Link), I520:11647;662:10647 (Quote) | - |
| height | 40px | `height: 40px` |
| padding | 10px 16px | `padding: 10px 16px` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| background | transparent | `background: transparent` |
| cursor | pointer | `cursor: pointer` |

**Toolbar Button States:**
| State | Changes |
|-------|---------|
| Hover | background: rgba(0,0,0,0.05) (predicted) |
| Active/Toggled ON | background: rgba(0,16,26,0.1), border-color: #00101A (predicted — when format is applied) |
| Disabled | opacity: 0.5, cursor: not-allowed (predicted) |

**"Tiêu chuẩn cộng đồng" Link:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;3053:11621 | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| color | #E46060 | `color: #E46060` |
| text-decoration | none | `text-decoration: none` |
| cursor | pointer | `cursor: pointer` |

**"Tiêu chuẩn cộng đồng" Link States:**
| State | Changes |
|-------|---------|
| Hover | text-decoration: underline (predicted) |
| Focus | outline: 2px solid #E46060, outline-offset: 2px (predicted) |

---

### Textarea (D)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9886 | - |
| width | 672px (fill) | `width: 100%` |
| height | ~200px | `min-height: 200px` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| border-top | none (connected to toolbar) | `border-top: none` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| placeholder color | #999999 | `color: #999999` |

---

### Hint Text (D.1)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9888 | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| color | #00101A | `color: #00101A` |
| content | Bạn có thể "@ + tên" để nhắc tới đồng nghiệp khác | - |

---

### Hashtag Section (E)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9890 | - |
| width | 672px | `width: 100%` |
| height | 48px | `height: 48px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 16px | `gap: 16px` |

**"+ Hashtag" Button:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;662:8911 | - |
| height | 48px | `height: 48px` |
| padding | 4px 8px | `padding: 4px 8px` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| font-size | 16px | `font-size: 16px` |
| color | #999999 | `color: #999999` |

**"+ Hashtag" Button States:**
| State | Changes |
|-------|---------|
| Hover | background: rgba(0,0,0,0.05) (predicted) |
| Disabled (5 tags reached) | hidden / display: none |

**Hashtag Chip (when tag is added):**
| Property | Value | CSS |
|----------|-------|-----|
| height | 32px | `height: 32px` (predicted) |
| padding | 4px 12px | `padding: 4px 12px` (predicted) |
| background | rgba(0,16,26,0.1) | `background: rgba(0,16,26,0.1)` (predicted) |
| border-radius | 16px | `border-radius: 16px` (predicted) |
| font-size | 14px | `font-size: 14px` (predicted) |
| color | #00101A | `color: #00101A` |
| close icon | 16x16, right side, clickable to remove | - |

---

### Error Message Text

| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 14px | `font-size: 14px` (predicted) |
| font-weight | 500 | `font-weight: 500` (predicted) |
| line-height | 20px | `line-height: 20px` |
| color | #CF1322 | `color: #CF1322` |
| margin-top | 4px | `margin-top: 4px` (below input field) |

---

### Image Section (F)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9896 | - |
| width | 672px | `width: 100%` |
| height | 80px | `height: 80px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 16px | `gap: 16px` |

**Image Thumbnail:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | I520:11647;662:9197, I520:11647;662:9393, I520:11647;662:9439 | - |
| width | 80px | `width: 80px` |
| height | 80px | `height: 80px` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| object-fit | cover | `object-fit: cover` |
| position | relative | `position: relative` |

**Delete Button (on thumbnail):**
| Property | Value | CSS |
|----------|-------|-----|
| width | 20px | `width: 20px` |
| height | 20px | `height: 20px` |
| background | #D4271D | `background-color: #D4271D` |
| border-radius | 71px (circle) | `border-radius: 50%` |
| position | absolute | `position: absolute` |
| top/right | -4px / -4px (approx) | `top: -4px; right: -4px` |

**"+ Image" Button:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;662:9133 | - |
| height | 48px | `height: 48px` |
| padding | 4px 8px | `padding: 4px 8px` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| color | #999999 | `color: #999999` |

**"+ Image" Button States:**
| State | Changes |
|-------|---------|
| Hover | background: rgba(0,0,0,0.05) (predicted) |
| Hidden (5 images reached) | display: none |

---

### Search Dropdown (Người nhận — open state)

| Property | Value | CSS |
|----------|-------|-----|
| width | matches input width (514px) | `width: 100%` |
| max-height | 240px | `max-height: 240px; overflow-y: auto` (predicted) |
| background | #FFFFFF | `background: white` (predicted) |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| border-radius | 0 0 8px 8px | `border-radius: 0 0 8px 8px` (predicted) |
| box-shadow | 0 4px 6px rgba(0,0,0,0.1) | `box-shadow: var(--shadow-md)` (predicted) |
| z-index | 10 | `z-index: 10` |

**Dropdown Item:**
| Property | Value | CSS |
|----------|-------|-----|
| padding | 12px 24px | `padding: 12px 24px` (predicted) |
| font-size | 16px | `font-size: 16px` |
| color | #00101A | `color: #00101A` |
| cursor | pointer | `cursor: pointer` |

**Dropdown Item States:**
| State | Changes |
|-------|---------|
| Hover | background: rgba(255,234,158,0.3) (predicted — light gold highlight) |
| Selected/Active | background: rgba(255,234,158,0.5), font-weight: 700 (predicted) |

**Empty State:**
| Property | Value |
|----------|-------|
| text | "Không tìm thấy kết quả" (predicted) |
| color | #999999 |
| padding | 12px 24px |
| text-align | center |

---

### Anonymous Checkbox (G)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:14099 | - |
| width | 672px | `width: 100%` |
| height | 28px | `height: 28px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 16px | `gap: 16px` |

**Checkbox:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:14099;520:14097 | - |
| width | 24px | `width: 24px` |
| height | 24px | `height: 24px` |
| border | 1px solid #999 | `border: 1px solid #999999` |
| background | transparent | `background: transparent` |
| border-radius | 4px | `border-radius: 4px` (predicted) |

**Checkbox States:**
| State | Changes |
|-------|---------|
| Unchecked (default) | border: 1px solid #999, background: transparent |
| Checked | background: #FFEA9E, border-color: #998C5F, checkmark icon in #00101A (predicted) |
| Hover | border-color: #998C5F (predicted) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px (predicted) |

**Checkbox Label:**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 22px | `font-size: 22px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 28px | `line-height: 28px` |
| color | #999999 | `color: #999999` |

---

### Cancel Button (Hủy) - H.1

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9906 | - |
| padding | 16px 40px | `padding: 16px 40px` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| border-radius | 8px | `border-radius: 8px` |
| background | transparent | `background: transparent` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| color | #00101A | `color: #00101A` |
| cursor | pointer | `cursor: pointer` |
| icon | Close (✕), 24x24px, right of text | - |

**States:**
| State | Changes |
|-------|---------|
| Hover | background: rgba(0,0,0,0.05) (predicted) |
| Active | background: rgba(0,0,0,0.1) (predicted) |
| Focus | outline: 2px solid #998C5F, outline-offset: 2px (predicted) |

---

### Submit Button (Gửi) - H.2

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9907 | - |
| width | 502px | `flex: 1` |
| height | 60px | `height: 60px` |
| padding | 16px | `padding: 16px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| border-radius | 8px | `border-radius: 8px` |
| border | none | `border: none` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 22px | `font-size: 22px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 28px | `line-height: 28px` |
| color | #00101A | `color: #00101A` |
| cursor | pointer | `cursor: pointer` |
| icon | Send (▷), 24x24px, right of text | - |

**States:**
| State | Changes |
|-------|---------|
| Hover | background: #FFE082 (predicted - darker gold) |
| Active | background: #FFD54F (predicted) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px (predicted) |
| Disabled | background: #E0E0E0, color: #9CA3AF, cursor: not-allowed |
| Loading | background: #FFEA9E with spinner icon replacing Send icon (predicted) |

---

## Component Hierarchy with Styles

```
Screen (1440x1024, bg: #00101A)
├── Overlay/Mask (1440x1024, bg: rgba(0,16,26,0.8))
└── Modal (752px, p: 40px, gap: 32px, bg: #FFF8E1, r: 24px)
    ├── Title (672px, text: 32px/40px Montserrat 700, color: #00101A, text-center)
    │
    ├── Người nhận Row (672px, h: 56px, flex-row, gap: 16px)
    │   ├── Label "Người nhận" (22px 700) + "*" (16px 700, #CF1322)
    │   └── Search Input (514x56px, p: 16px 24px, border: 1px #998C5F)
    │       ├── Placeholder "Tìm kiếm" (16px, #999)
    │       └── Dropdown Icon (24x24px)
    │
    ├── Danh hiệu Row (672px, h: 104px, flex-col)
    │   ├── Label+Input Row (flex-row, gap: 16px)
    │   │   ├── Label "Danh hiệu" (22px 700) + "*" (16px 700, #CF1322)
    │   │   └── Input (514px, p: 16px 24px, border: 1px #998C5F)
    │   └── Helper Text (16px, #999) "Ví dụ: Người truyền..."
    │
    ├── Content Section (672px, flex-col, gap: 24px)
    │   ├── Editor (672px, flex-col, gap: 4px)
    │   │   ├── Input Area (672x240px)
    │   │   │   ├── Toolbar (flex-row, h: 40px, border: 1px #998C5F)
    │   │   │   │   ├── [B] [I] [S] [≡] [🔗] [❝] (each 40px h, p: 10px 16px)
    │   │   │   │   └── "Tiêu chuẩn cộng đồng" (16px, #E46060)
    │   │   │   └── Textarea (~200px, border: 1px #998C5F, no border-top)
    │   │   └── Hint "Bạn có thể '@+tên'..." (16px, #00101A)
    │   │
    │   ├── Hashtag Row (672px, h: 48px, flex-row, gap: 16px)
    │   │   ├── Label "Hashtag" (22px 700) + "*" (#CF1322)
    │   │   └── Tag Group (flex-row, gap: 8px)
    │   │       └── "+ Hashtag" Button (h: 48px, p: 4px 8px, border: 1px #998C5F)
    │   │
    │   └── Image Row (672px, h: 80px, flex-row, gap: 16px)
    │       ├── Label "Image" (22px 700)
    │       ├── Thumbnail[] (80x80px, border: 1px #998C5F, relative)
    │       │   └── Delete Btn (20x20px, bg: #D4271D, circle, absolute top-right)
    │       └── "+ Image" Button (h: 48px, p: 4px 8px, border: 1px #998C5F)
    │
    ├── Anonymous Checkbox (672px, h: 28px, flex-row, gap: 16px)
    │   ├── Checkbox (24x24px, border: 1px #999)
    │   └── Label "Gửi lời cám ơn và ghi nhận ẩn danh" (22px 700, #999)
    │
    └── Action Row (672px, h: 60px, flex-row, gap: 24px)
        ├── "Hủy" Button (p: 16px 40px, border: 1px #998C5F, bg: transparent)
        │   ├── Text "Hủy" (16px 700, #00101A)
        │   └── Close Icon (24x24px)
        └── "Gửi" Button (502px, h: 60px, bg: #FFEA9E, r: 8px)
            ├── Text "Gửi" (22px 700, #00101A)
            └── Send Icon (24x24px)
```

---

## Responsive Specifications

> **Mobile-first approach** per constitution IV: base styles target mobile, then use `md:` and `lg:` to progressively enhance.

### Breakpoints (per constitution IV)

| Name | Tailwind Prefix | Min Width | Notes |
|------|-----------------|-----------|-------|
| Mobile (base) | - | 0 | Design-first target |
| Tablet | `md:` | 768px | Progressive enhancement |
| Desktop | `lg:` | 1025px | Full Figma design |

### Base Styles (Mobile — default)

| Component | Styles |
|-----------|--------|
| Modal | width: 100%, height: 100vh, border-radius: 0, overflow-y: auto |
| Modal padding | 16px |
| Field rows | flex-direction: column (label above input) |
| Input fields | width: 100% |
| Image thumbnails | 60x60px |
| Action row | flex-direction: row |
| "Gửi" button | flex: 1 |
| "Hủy" button | flex-shrink: 0, auto width |
| Touch targets | min 44x44px for all interactive elements |

### Tablet Enhancement (`md:` ≥ 768px)

| Component | Changes |
|-----------|---------|
| Modal | `md:w-[90vw] md:max-w-[752px] md:h-auto md:max-h-[90vh] md:rounded-3xl` |
| Modal padding | `md:p-6` (24px) |
| Field rows | `md:flex-row md:gap-4` (label beside input) |

### Desktop Enhancement (`lg:` ≥ 1025px)

| Component | Changes |
|-----------|---------|
| Modal | `lg:w-[752px] lg:p-10` (as designed) |
| Modal padding | `lg:p-10` (40px) |
| Image thumbnails | `lg:w-20 lg:h-20` (80x80px) |
| Centered | `lg:mx-auto` |

---

## Icon Specifications

| Icon Name | Size | Color | Usage |
|-----------|------|-------|-------|
| Dropdown arrow | 24x24 | #00101A | Search input (Người nhận) |
| Bold (B) | ~20x20 | #00101A | Toolbar - bold |
| Italic (I) | ~20x20 | #00101A | Toolbar - italic |
| Strikethrough (S) | ~20x20 | #00101A | Toolbar - strikethrough |
| Ordered List (≡) | ~20x20 | #00101A | Toolbar - list |
| Link (🔗) | ~20x20 | #00101A | Toolbar - insert link |
| Quote (❝) | ~20x20 | #00101A | Toolbar - blockquote |
| Close (✕) | 24x24 | #00101A | Cancel button |
| Send (▷) | 24x24 | #00101A | Submit button |
| Delete (✕) | ~14x14 | #FFFFFF | Image thumbnail delete |
| Plus (+) | ~16x16 | #999 | Add hashtag/image buttons |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Modal | opacity, transform | 200ms | ease-out | Open/Close |
| Overlay | opacity | 200ms | ease-out | Open/Close |
| Button (Gửi/Hủy) | background-color | 150ms | ease-in-out | Hover |
| Input | border-color | 150ms | ease-in-out | Focus |
| Toolbar button | background-color | 100ms | ease-in-out | Hover/Active |
| Image thumbnail | opacity | 150ms | ease-out | Add/Remove |
| Dropdown | opacity, transform(Y) | 150ms | ease-out | Open/Close |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|----------------|---------------|---------------------|-----------------|
| Modal Overlay | 520:11646 | `fixed inset-0 bg-[#00101A]/80 z-50` | `<DialogOverlay>` |
| Modal Container | 520:11647 | `bg-[#FFF8E1] rounded-3xl p-10 flex flex-col gap-8 w-[752px] max-h-[90vh] overflow-y-auto` | `<Dialog>` |
| Title | I520:11647;520:9870 | `text-[32px] font-bold leading-[40px] text-center font-montserrat text-[#00101A]` | `<h2>` |
| Field Label | I520:11647;520:9872 | `text-[22px] font-bold leading-7 text-[#00101A] font-montserrat` | `<label>` |
| Required Mark | I520:11647;520:9872;416:5547 | `text-base font-bold text-[#CF1322] font-['Noto_Sans_JP']` | `<span>` |
| Search Input | I520:11647;520:9873 | `h-14 px-6 py-4 border border-[#998C5F] rounded-lg text-base font-bold font-montserrat` | `<Combobox>` |
| Danh hiệu Input | I520:11647;1688:10437 | `h-14 px-6 py-4 border border-[#998C5F] rounded-lg text-base font-bold` | `<Input>` |
| Rich Text Editor | I520:11647;520:9876 | `border border-[#998C5F] rounded-lg` | `<RichTextEditor>` |
| Hashtag Group | I520:11647;662:8595 | `flex items-center gap-2` | `<TagInput>` |
| Image Thumbnail | I520:11647;662:9197 | `w-20 h-20 border border-[#998C5F] relative` | `<ImagePreview>` |
| Delete Btn | (child of thumbnail) | `absolute -top-1 -right-1 w-5 h-5 bg-[#D4271D] rounded-full` | `<button>` |
| Checkbox | I520:11647;520:14099 | `flex items-center gap-4` | `<Checkbox>` |
| Cancel Button | I520:11647;520:9906 | `px-10 py-4 border border-[#998C5F] rounded-lg font-bold` | `<Button variant="outline">` |
| Submit Button | I520:11647;520:9907 | `flex-1 h-[60px] bg-[#FFEA9E] rounded-lg text-[22px] font-bold text-[#00101A]` | `<Button variant="primary">` |

---

## Notes

- All colors should use CSS variables for theming support
- Prefer Tailwind utility classes (project uses Tailwind CSS 4.x per constitution)
- Icons should be SVG for scalability
- Font Montserrat should be loaded via Google Fonts or local files
- Ensure color contrast meets WCAG AA (4.5:1 for normal text)
- All icons **MUST BE** in **Icon Component** instead of svg files or img tags
- The modal uses a warm cream (#FFF8E1) background which is unique to this feature — document as theme token
- Border color #998C5F (gold/brown) is consistent across all interactive elements in this modal
