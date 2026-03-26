# Design System Specification: The Kinetic Monolith

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Architect"**
This design system moves away from the "template-ready" look of standard corporate sites, favoring a high-end editorial feel characterized by **Atmospheric Depth** and **Asymmetric Authority**. 

The goal is to evoke the feeling of a high-end physical gallery: quiet, spacious, and intentional. We achieve this through "Organic Brutalism"—using the heavy, bold weight of the typography to ground the experience, while the "Electric Blue" accent acts as a digital pulse, guiding the user through vast amounts of negative space. We do not fill the screen; we curate it.

---

## 2. Color Theory & Surface Logic
The palette is rooted in a deep, nocturnal foundation. It relies on tonal shifts rather than structural lines to define hierarchy.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning or layout containment. 
*   **Definition:** Boundaries must be defined solely through background color shifts. For example, a `surface-container-low` section sitting on a `surface` background provides all the separation needed. 
*   **The "Ghost Border" Fallback:** If a border is required for accessibility in input fields or specific card states, use the `outline-variant` token at **20% opacity**. Never use 100% opaque, high-contrast borders.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. 
*   **Base:** `surface` (#131313) for the primary canvas.
*   **Elevation 1:** `surface-container-low` (#1c1b1b) for large sectional shifts.
*   **Elevation 2:** `surface-container` (#201f1f) for nested cards or interactive areas.
*   **The "Electric Pulse":** Use `primary` (#b7c4ff) and `primary_container` (#0052ff) sparingly. These are "active" states or critical CTAs, never background filler.

### The "Glass & Gradient" Rule
To add "soul" to the dark theme, use Glassmorphism for floating navigation and modals.
*   **Token:** Use `surface_bright` at 60% opacity with a **20px backdrop-blur**.
*   **Signature Textures:** Apply a subtle linear gradient (from `primary_container` to `inverse_primary`) on hero CTA buttons to create a metallic, premium sheen that feels "engineered."

---

## 3. Typography: Editorial Authority
The type system pairs the geometric precision of **Manrope** for impact with the functional clarity of **Inter** for data.

*   **Display Scale (Manrope):** Use `display-lg` (3.5rem) with a `-0.04em` letter-spacing. This is our "Editorial Statement." It should often be left-aligned with significant whitespace below it to create an asymmetric tension.
*   **Headline Scale (Manrope):** Bold, authoritative. Use for section titles to command attention.
*   **Body Scale (Inter):** `body-lg` (1rem) is the workhorse. Maintain a line-height of 1.6 to ensure the "luxurious" feel of a printed magazine.
*   **Label Scale (Inter):** Always use `label-md` or `label-sm` in All Caps with `+0.05em` letter-spacing for metadata or small UI hints.

---

## 4. Elevation & Depth
We reject the "drop shadow" of the early web. Depth is achieved through light and layering.

*   **The Layering Principle:** Place a `surface-container-lowest` (#0e0e0e) card on a `surface-container-low` (#1c1b1b) section to create a "recessed" look. Conversely, use `surface-container-highest` (#353534) to "lift" an element toward the user.
*   **Ambient Shadows:** For floating elements (Modals/Dropdowns), use a shadow color tinted with `surface_tint`. 
    *   *Blur:* 40px | *Spread:* 0 | *Opacity:* 6% 
    *   This creates an "atmospheric glow" rather than a muddy grey shadow.
*   **Corner Logic:** Follow the `Roundedness Scale`. Use `lg` (0.5rem/8px) for primary containers and `md` (0.375rem/6px) for inner components like buttons. This keeps the look "sharp but sophisticated."

---

## 5. Components & Primitives

### Buttons: The "Interaction Signature"
*   **Primary:** Solid `primary_container`. No border. Transition to `inverse_primary` on hover with a slight width expansion (e.g., +4px) to signal innovation.
*   **Secondary:** Ghost style. No background. `outline-variant` at 20% opacity. On hover, the background fills with a 5% opacity `on_surface` tint.
*   **Tertiary:** Text-only. `label-md` bold, All Caps.

### Cards & Lists: The Separation of Space
*   **Rule:** Forbid the use of divider lines. 
*   **Execution:** Use vertical white space from the Spacing Scale (specifically `8` (2.75rem) or `10` (3.5rem)) to separate list items. 
*   **Lists:** List items should use a subtle `surface-container` background on hover to define the hit area.

### Input Fields: The "Quiet" Input
*   **Default:** `surface-container-lowest` background with a 1px `outline-variant` at 10% opacity. 
*   **Focus:** Border becomes `primary` (Electric Blue) at 100% opacity. No "glow" effect—just a sharp, clean color shift.

### Signature Component: The "Perspective Hero"
*   Incorporate a large-scale image or 3D asset that breaks the grid, overlapping from a `surface` section into a `surface-container-high` section. This intentional overlap breaks the "boxed-in" feel of corporate sites.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use the `24` (8.5rem) spacing token for top/bottom margins of major sections. High-end design breathes.
*   **Do** use `primary_fixed_dim` for text links within body copy to ensure they pop against the dark background.
*   **Do** treat images as architectural elements—use sharp `none` or `sm` corners for photography to maintain a "professional" edge.

### Don't:
*   **Don't** use pure #000000. Use `surface_container_lowest` (#0e0e0e) to maintain tonal depth.
*   **Don't** center-align long blocks of text. Stick to left-aligned editorial layouts to maintain the "Agency" aesthetic.
*   **Don't** use standard 1px dividers. If you feel the need for a line, your layout needs more whitespace or a tonal background shift instead.