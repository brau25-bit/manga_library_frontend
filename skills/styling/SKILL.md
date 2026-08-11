# Styling Skill — Manga Library

## 1. Purpose

Define how the visual design system is implemented in the frontend codebase.

This skill translates the UI Design System into:

* CSS
* TailwindCSS utilities
* Design tokens
* Component styles
* Responsive rules
* Interaction states
* Animations
* Layout utilities

The styling implementation must preserve the visual identity defined in `ui-design/SKILL.md`.

This skill defines **implementation rules**, not visual design decisions.

---

# 2. Core Principles

## 2.1 Follow the UI Design System

Before creating or modifying styles, consult:

```text
ui-design/SKILL.md
```

The UI Design System is the source of truth for:

* Colors
* Typography
* Spacing
* Geometry
* Visual hierarchy
* Components
* Interaction behavior

Do not introduce visual decisions that contradict it.

---

## 2.2 Reuse Before Creating

Before adding a new style:

1. Search for an existing implementation.
2. Check existing components.
3. Check existing design tokens.
4. Reuse existing utilities.
5. Extend existing patterns when possible.

Do not create duplicate styles for the same visual pattern.

---

## 2.3 Prefer Design Tokens

Do not repeatedly hardcode visual values.

Prefer:

```tsx
bg-background
text-foreground
border-primary
bg-surface
```

instead of:

```tsx
bg-[#08090D]
text-[#F2F4F8]
border-[#00E5FF]
```

Raw values should primarily exist inside the design-token configuration.

---

# 3. Design Tokens

The project should expose the visual system through centralized tokens.

Recommended structure:

```text
src/
├── styles/
│   ├── globals.css
│   ├── tokens.css
│   └── components.css
│
└── ...
```

If the project uses Tailwind configuration, tokens may instead be defined through:

```text
tailwind.config.*
```

or the project's equivalent Tailwind theme configuration.

Do not duplicate token definitions across files.

---

# 4. Color Tokens

Use semantic names instead of appearance-based names.

Recommended tokens:

```css
--color-background
--color-surface
--color-surface-elevated

--color-primary
--color-secondary

--color-success
--color-warning
--color-error

--color-foreground
--color-muted
--color-subtle

--color-border
--color-border-primary
--color-border-secondary
```

Recommended values:

```css
--color-background: #08090D;
--color-surface: #0D1016;
--color-surface-elevated: #191E28;

--color-primary: #00E5FF;
--color-secondary: #FF2BD6;

--color-success: #39FF88;
--color-warning: #FFD43B;
--color-error: #FF3B5C;

--color-foreground: #F2F4F8;
--color-muted: #A7AFBF;
--color-subtle: #667080;
```

Border colors should generally use transparency:

```css
--color-border: rgba(0, 229, 255, 0.18);
--color-border-primary: rgba(0, 229, 255, 0.65);
--color-border-secondary: rgba(255, 43, 214, 0.55);
```

Components should consume semantic tokens instead of defining their own colors.

---

# 5. Tailwind Usage

Prefer semantic Tailwind classes.

Preferred:

```tsx
<div className="bg-surface border border-border">
```

Avoid:

```tsx
<div className="bg-[#131720] border-[#00E5FF]/20">
```

Avoid arbitrary values unless:

* The value is genuinely unique.
* It cannot reasonably become a token.
* It is required for a specific CSS behavior.

Repeated arbitrary values should become tokens.

---

# 6. Typography

Typography should be centralized.

Recommended font roles:

```text
Display
Body
Mono
```

Use:

* Display font for major headings.
* Sans-serif for body content.
* Monospace for technical information.

Example semantic classes:

```text
font-display
font-body
font-mono
```

Avoid assigning fonts independently to individual components.

---

# 7. Typography Utilities

Recommended hierarchy:

```text
page-title
section-title
card-title
body
body-small
label
technical-label
caption
```

Technical labels should generally use:

```text
font-mono
uppercase
tracking-wide
```

Example:

```tsx
<span className="font-mono text-xs uppercase tracking-wider text-muted">
  CHAPTER
</span>
```

Do not use excessive letter spacing on normal body text.

---

# 8. Spacing

Use the project's spacing scale consistently.

Preferred values:

```text
4px
8px
12px
16px
24px
32px
48px
```

Prefer Tailwind spacing utilities:

```text
p-2
p-3
p-4
p-6
p-8

gap-2
gap-3
gap-4
gap-6
gap-8
```

Avoid arbitrary spacing values unless necessary.

---

# 9. Border Radius

The project should use restrained rounding.

Recommended approach:

```text
rounded-sm
rounded-md
```

Avoid:

```text
rounded-full
```

for normal components.

`rounded-full` should primarily be used for:

* Avatars
* Circular icon buttons
* Indicators
* Tags where appropriate

Do not introduce large rounded cards unless explicitly required by the design system.

---

# 10. Borders

Borders are structural elements.

Default:

```tsx
border border-border
```

Primary active state:

```tsx
border-primary
```

Secondary active state:

```tsx
border-secondary
```

Avoid bright borders on every component.

Default borders should generally remain subtle.

---

# 11. Surface System

Use the following hierarchy:

```text
background
    ↓
surface
    ↓
surface-elevated
```

Example:

```tsx
<main className="bg-background">

  <section className="bg-surface">

    <dialog className="bg-surface-elevated">
```

Do not create arbitrary shades of dark gray for individual components.

If a new surface level is required repeatedly, introduce a semantic token.

---

# 12. Component Styling

Components should encapsulate their visual patterns.

Example:

```tsx
<MangaCard />
```

should internally manage:

* Surface
* Border
* Hover state
* Typography
* Spacing
* Image treatment

Pages should primarily control:

* Layout
* Position
* Composition

Avoid duplicating component styles in page files.

---

# 13. Component Variants

When a component has multiple visual states, prefer variants over duplicated components.

Example:

```tsx
<Button variant="primary" />
<Button variant="secondary" />
<Button variant="danger" />
```

Instead of:

```tsx
<CyanButton />
<GrayButton />
<RedButton />
```

Variants should represent semantic intent.

---

# 14. Class Composition

When class lists become large, use the project's existing class composition utility.

For example:

```tsx
cn(
  "base styles",
  variantStyles[variant],
  className
)
```

Do not duplicate long Tailwind class strings across components.

---

# 15. Interactive States

Every interactive component should define appropriate states:

```text
default
hover
focus-visible
active
disabled
loading
```

Example:

```tsx
className="
  border
  border-border
  text-foreground
  transition-colors
  hover:border-primary
  hover:text-primary
  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-primary/40
  disabled:opacity-50
  disabled:pointer-events-none
"
```

Do not rely exclusively on color changes.

Focus states must remain visible for keyboard users.

---

# 16. Hover Effects

Hover effects should be subtle.

Preferred:

```text
border transition
text transition
background transition
small elevation change
```

Avoid:

```text
large scale transformations
strong glow
large movement
continuous animation
```

Example:

```tsx
transition-colors duration-200
```

or:

```tsx
transition-all duration-200
```

Use `transition-all` only when multiple properties genuinely need to transition.

---

# 17. Glow Effects

Glow should be implemented as a reusable utility rather than repeated custom shadows.

Possible utilities:

```text
glow-primary
glow-secondary
```

Example:

```css
.glow-primary {
  box-shadow:
    0 0 8px rgba(0, 229, 255, 0.18);
}
```

Glow should normally be applied only to:

* Active controls
* Focus states
* Featured elements
* Important interactions

Do not apply glow globally.

---

# 18. Background Effects

Decorative backgrounds should be implemented independently from content.

Possible utilities:

```text
bg-grid
bg-scanlines
bg-noise
```

These should use pseudo-elements or dedicated background layers.

Example structure:

```tsx
<div className="relative">
  <div className="bg-grid absolute inset-0" />
  <div className="relative">
    {children}
  </div>
</div>
```

Decorative layers must not interfere with:

* Pointer events
* Text readability
* Accessibility
* Performance

Use:

```css
pointer-events: none;
```

when appropriate.

---

# 19. Gradients

Gradients should not be a default styling technique.

Avoid gradients for:

* Cards
* Buttons
* Backgrounds
* Navigation
* General surfaces

Use gradients only when they have a specific design purpose.

The visual identity should primarily come from:

* Solid colors
* Borders
* Typography
* Geometry
* Controlled glow

---

# 20. Shadows

Use shadows sparingly.

Prefer:

* Borders
* Surface contrast
* Subtle elevation

instead of large shadows.

Avoid generic:

```text
shadow-xl
shadow-2xl
```

unless there is a specific reason.

---

# 21. Layout

Use CSS Grid and Flexbox for layout.

Preferred:

```tsx
grid
flex
gap-*
```

Avoid positioning entire layouts with:

```css
position: absolute;
```

Absolute positioning should primarily be used for:

* Decorative elements
* Overlays
* Badges
* Floating controls

---

# 22. Page Structure

Pages should generally follow:

```text
Page
├── Header
├── Main content
│   ├── Primary section
│   └── Secondary section
└── Optional footer
```

Use consistent horizontal and vertical spacing.

Example:

```tsx
<main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 lg:px-8">
```

Do not create different container widths for every page without justification.

---

# 23. Responsive Design

Use a mobile-first approach.

Preferred:

```tsx
grid-cols-1
md:grid-cols-2
lg:grid-cols-4
```

rather than designing desktop first and attempting to fix mobile later.

Recommended breakpoint behavior:

```text
Mobile
< 640px

Tablet
640px – 1024px

Desktop
1024px+
```

The exact breakpoints should follow the project's Tailwind configuration.

Responsive changes should primarily affect:

* Layout
* Spacing
* Typography
* Navigation
* Visibility

Do not arbitrarily change the visual identity at different breakpoints.

---

# 24. Manga Card Responsive Behavior

Desktop:

```text
Multiple columns
Large cover
Compact metadata
```

Tablet:

```text
Fewer columns
Reduced spacing
```

Mobile:

```text
Two-column or single-column layout depending on available width
Reduced card padding
Preserve readable title
```

Never allow manga covers to become so small that the artwork loses usefulness.

---

# 25. Images

Manga images should use consistent aspect ratios.

For covers:

```text
aspect-[2/3]
```

or the project's equivalent semantic utility.

Use:

```text
object-cover
```

for cover thumbnails.

For reading pages, preserve the original image aspect ratio.

Avoid unnecessary image transformations.

---

# 26. Image Loading

Images should support:

* Loading state
* Error state
* Lazy loading where appropriate
* Responsive sizing

Example:

```tsx
<img
  loading="lazy"
  className="..."
/>
```

Critical above-the-fold images should not be unnecessarily lazy-loaded.

---

# 27. Accessibility

Styling must not reduce accessibility.

Ensure:

* Sufficient text contrast
* Visible focus states
* Interactive elements have recognizable states
* Disabled elements are visually distinct
* Color is not the only way to communicate status

Do not rely exclusively on:

```text
cyan = active
red = error
green = success
```

Use text, icons, or structural indicators when appropriate.

---

# 28. Motion

Use short transitions.

Recommended:

```text
150ms – 250ms
```

Avoid long decorative animations.

Respect reduced-motion preferences:

```css
@media (prefers-reduced-motion: reduce) {
  /* Disable non-essential animation */
}
```

Decorative animations should never be required to understand the interface.

---

# 29. Loading States

Loading states should preserve the layout.

Prefer:

* Skeletons
* Progress indicators
* Subtle animated indicators

Avoid replacing the entire interface with a generic spinner unless necessary.

For example:

```text
Manga card
    ↓
same card dimensions
    ↓
skeleton content
```

This prevents layout shifts.

---

# 30. Error States

Errors should be visually clear but consistent with the design system.

Use:

```text
error color
+
clear message
+
possible recovery action
```

Example:

```tsx
<div className="border border-error/40 bg-surface p-4">
  <p className="text-error">Unable to load chapters.</p>
  <button>Retry</button>
</div>
```

Do not use aggressive animations for errors.

---

# 31. Forms

Forms should use consistent:

```text
Label
Input
Helper text
Error message
```

Example:

```text
SEARCH

┌──────────────────────────────┐
│ Search manga...              │
└──────────────────────────────┘

Search by title or author
```

Labels should not depend exclusively on placeholders.

---

# 32. Search UI

Search is an important interaction in the manga application.

The search input should have:

* Strong visibility
* Clear focus state
* Keyboard accessibility
* Loading state
* Empty state
* Error state

Search results should reuse the existing manga card/list patterns.

---

# 33. Navigation Styling

Navigation should use semantic states.

Default:

```text
text-muted
```

Hover:

```text
text-foreground
border-primary/30
```

Active:

```text
text-primary
border-primary
```

Do not create completely different styling for every navigation item.

---

# 34. Tables

Use compact table styling.

Example:

```tsx
<table className="w-full">
```

Rows should use subtle separators:

```tsx
border-b border-border
```

Hover:

```tsx
hover:bg-surface-elevated
```

Avoid turning every table row into a separate card.

---

# 35. Modals

Modals should use:

```text
fixed
inset-0
overlay
surface-elevated
border
```

The overlay should darken the background without creating excessive blur.

Example conceptual hierarchy:

```text
Background
    ↓
Overlay
    ↓
Modal
    ↓
Modal content
```

Modals must remain usable on small screens.

---

# 36. Scrollbars

If custom scrollbars are used, they should be subtle.

Avoid highly decorative scrollbars.

The scrollbar should visually integrate with:

```text
background
surface
primary accent
```

Do not make scrollbars bright cyan by default.

---

# 37. Utility Classes

Create reusable utility classes only when a visual pattern is repeated.

Good candidates:

```text
container-app
panel
panel-interactive
technical-label
glow-primary
glow-secondary
bg-grid
```

Avoid creating utilities for one-off components.

---

# 38. Component Styling Hierarchy

When styling a component, use this priority:

```text
1. Existing component styles
2. Existing design tokens
3. Existing utility classes
4. Tailwind utilities
5. New reusable utility
6. New token
7. Custom CSS
```

Custom CSS should be the last resort.

---

# 39. Avoid Style Duplication

Do not create:

```text
MangaCard.css
ChapterCard.css
LibraryCard.css
```

if they share the same visual pattern.

Instead:

```text
Card
├── base
├── manga variant
├── chapter variant
└── library variant
```

Reuse patterns whenever possible.

---

# 40. Avoid Overengineering

Do not create abstractions for styles that are used only once.

Bad:

```text
CyberpunkPrimaryButtonWithGlowAndBorder
```

Better:

```tsx
<Button variant="primary" />
```

The implementation should remain understandable.

---

# 41. Existing Project Conventions

Before modifying styling:

1. Inspect the existing project.
2. Identify the styling architecture.
3. Identify the Tailwind version.
4. Inspect global CSS.
5. Inspect theme configuration.
6. Inspect existing reusable components.
7. Follow existing conventions where they do not conflict with the design system.

Do not rewrite the styling architecture simply to implement a new component.

---

# 42. Dependency Rules

Do not introduce a new styling dependency unless necessary.

Before adding a library:

1. Check whether the project already has an equivalent.
2. Check whether Tailwind/CSS can solve the problem.
3. Check whether the dependency is compatible with the project.
4. Prefer existing project dependencies.

Never add a UI library simply because it provides a convenient component if the project already has its own design system.

---

# 43. Validation

After significant styling changes:

```text
1. Run type checking
2. Run linting
3. Run build
4. Inspect the UI
5. Check responsive behavior
6. Check interactive states
```

If browser tooling is available, inspect the rendered result rather than relying exclusively on source code.

---

# 44. Visual Verification

When modifying an existing component:

Check:

```text
Desktop
Tablet
Mobile

Default
Hover
Focus
Active
Disabled
Loading
Error
```

For pages, additionally check:

```text
Spacing
Alignment
Content density
Typography hierarchy
Overflow
Responsive behavior
```

---

# 45. Browser Inspection

If browser tools are available, use them after implementing significant UI changes.

Recommended workflow:

```text
Implement
   ↓
Build
   ↓
Open page
   ↓
Inspect
   ↓
Screenshot
   ↓
Identify visual problems
   ↓
Fix
   ↓
Verify again
```

Do not assume that valid CSS means the UI is visually correct.

---

# 46. Styling Decision Rules

When deciding how to style something:

### If the value represents a design concept:

Create or use a token.

```text
primary
surface
muted
border
```

### If it represents a reusable behavior:

Create or use a utility/component variant.

```text
glow-primary
panel
button-primary
```

### If it is unique to one component:

Use local Tailwind utilities.

### If it is repeated and cannot reasonably be expressed with existing utilities:

Create reusable CSS.

---

# 47. Forbidden Patterns

Avoid:

* Excessive gradients
* Excessive glow
* Excessive animations
* Excessive rounded corners
* Random colors
* Random spacing
* Arbitrary shadows
* Repeated hardcoded color values
* Duplicate component styles
* Inline styles when Tailwind/CSS can handle the requirement
* Unnecessary styling dependencies
* Global styles that affect unrelated components

---

# 48. Priority Order

When visual requirements conflict, prioritize:

```text
1. Accessibility
2. Usability
3. Existing component consistency
4. UI Design System
5. Responsive behavior
6. Visual effects
```

Visual effects must never compromise usability.

---

# 49. Relationship With Other Skills

This skill works together with:

```text
ui-design
react
components
testing
```

Responsibilities:

```text
ui-design
    ↓
Defines the visual language

styling
    ↓
Defines how the visual language is implemented

components
    ↓
Defines reusable UI structures

react
    ↓
Defines React implementation patterns

testing
    ↓
Defines validation and testing
```

Do not duplicate the responsibilities of these skills.

---

# 50. Final Rule

When implementing UI, always ask:

> **Does this code consistently implement the existing design system?**

Prefer:

```text
consistent
reusable
semantic
responsive
accessible
simple
```

over:

```text
flashy
unique
over-engineered
decorative
duplicated
```

The goal is to make the frontend feel like **one coherent interface**, not a collection of individually styled pages.
