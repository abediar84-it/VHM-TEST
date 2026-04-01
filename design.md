# Design System: SELECT-SWITCH Studio

This design system defines the premium aesthetic for the RINVOQ e-learning module.

## Color Palette
```json
{
  "background": {
    "primary": "#0A0C10",
    "secondary": "#15171C",
    "glass": "rgba(21, 23, 28, 0.7)"
  },
  "brand": {
    "rinvoq_gold": "#FFD100",
    "abbvie_maroon": "#90124A",
    "clinical_blue": "#2E5BFF"
  },
  "text": {
    "high_emphasis": "#FFFFFF",
    "medium_emphasis": "#A0AABF",
    "low_emphasis": "#6B7280"
  },
  "status": {
    "success": "#10B981",
    "error": "#EF4444",
    "warning": "#F59E0B"
  }
}
```

## Typography
- **Headings**: `Lato`, Weights: 400 (light), 700 (bold), 900 (black).
- **Body**: `Open Sans`, Weights: 400 (regular), 600 (semibold).
- **Buttons**: `Lato`, Uppercase, Weight 700, Letter Spacing 0.1em.

## Components Style
- **Cards**: Border Radius 24px, Backdrop Blur 12px, Border 1px Solid rgba(255, 255, 255, 0.1).
- **Buttons**: RINVOQ Gold, Contrast Text (#000000), Hover: Scale 1.05 + Glow effect.
- **Animations**:
  - `fade-in-up`: Duration 0.6s, Easing `cubic-bezier(0.16, 1, 0.3, 1)`.
  - `glow-pulse`: Opacity 0.4 to 0.8, Duration 2s.
