# UI Design System — Manga Library

## 1. Purpose

Define the visual identity and UI design rules for the Manga Library frontend.

The interface should feel like a:

> Futuristic Japanese manga archive presented as an experimental editorial publication.

The visual language combines:

* Japanese editorial design
* Industrial graphic design
* Contemporary poster design
* Manga culture
* Futuristic technology
* Brutalist graphic composition
* Print and archival aesthetics

The interface should prioritize:

* Readability
* Information hierarchy
* Navigation clarity
* Strong visual composition
* Content prominence
* Consistency
* Functional simplicity

The design must feel technical and futuristic without becoming a cyberpunk dashboard.

---

# 2. Design Direction

The visual identity is based on:

* Japanese editorial design
* Industrial architecture
* Experimental typography
* Futuristic print design
* Manga archive aesthetics
* Technical documentation
* Contemporary poster composition
* Brutalist graphic design

The interface should feel like:

> A digital manga archive designed as a futuristic Japanese magazine.

## Keywords

* Editorial
* Japanese
* Industrial
* Futuristic
* Technical
* Raw
* Asymmetric
* Geometric
* High contrast
* Minimal
* Architectural
* Archival
* Experimental
* Precise
* Printed
* Structured

---

# 3. Avoided Visual Directions

The interface must NOT look like:

* A cyberpunk game menu
* A hacker terminal
* A sci-fi HUD
* A generic SaaS dashboard
* A gaming UI
* A neon cyberpunk website
* A cryptocurrency dashboard
* A conventional social network
* A glassmorphism interface

Do not use as part of the primary visual language:

* Neon blue
* Cyan cyberpunk accents
* Purple/magenta RGB aesthetics
* Glowing borders everywhere
* HUD-style widgets
* Matrix-style effects
* Full-page sci-fi grids
* Excessive rounded cards
* Excessive animations
* Futuristic dashboard widgets

The interface must not rely on conventional cyberpunk visual tropes.

---

# 4. Core Design Principle

> Cyberpunk through structure, not decoration.

The futuristic character should come primarily from:

* Composition
* Typography
* Geometry
* Color
* Information hierarchy
* Editorial grids
* Technical metadata
* Industrial imagery
* Asymmetry

Not from:

* Neon
* Glow
* Gradients
* RGB effects
* HUD elements
* Excessive animation
* Terminal aesthetics
* Glitch effects

The interface should remain visually strong even when all animation and decorative effects are disabled.

---

# 5. Color System

The primary visual system is:

```text
PAPER
BLACK
RED
```

The interface should resemble a combination of:

* Printed paper
* Industrial documentation
* Black typography
* Red editorial markings

The default visual balance should favor light paper backgrounds.

---

## 5.1 Primary Background

```text
#E8E9E6
```

Warm industrial light gray.

Use for:

* Main page background
* Editorial sections
* Landing page
* Large compositions
* Primary application surfaces

This should be the dominant background for archive and discovery interfaces.

---

## 5.2 Secondary Background

```text
#F2F2EE
```

Use for:

* Content sections
* Light panels
* Secondary surfaces
* Metadata areas
* Supporting content

---

## 5.3 Dark Surface

```text
#111111
```

Use for:

* Navigation
* Footer
* Reader interface
* Dark sections
* Overlays
* Strong contrast areas

---

## 5.4 Dark Secondary Surface

```text
#1C1C1C
```

Use for:

* Dark panels
* Modals
* Elevated dark surfaces
* Secondary navigation

---

## 5.5 Secondary Gray

```text
#777A78
```

Use for:

* Supporting information
* Descriptions
* Metadata
* Secondary labels

---

## 5.6 Border Gray

```text
#B9BBB8
```

Use for:

* Editorial lines
* Structural borders
* Dividers
* Grid lines
* Input borders

---

# 6. Primary Accent — Red

```text
#E21A12
```

Red is the primary accent color and one of the strongest elements of the visual identity.

Use red for:

* Important actions
* Active states
* Section markers
* Important metadata
* Large graphic elements
* Geometric shapes
* Editorial highlights
* Numbers
* Selected elements
* Decorative composition

Red should NOT be treated merely as a button color.

It may occupy significant portions of an editorial composition.

Examples:

```text
Large red blocks
Red geometric shapes
Red vertical bars
Red typography
Red lines
Red section markers
Red overlays
```

---

## 6.1 Dark Red

```text
#B91510
```

Use for:

* Hover states
* Pressed states
* Secondary red surfaces
* Dark red accents

---

## 6.2 White

```text
#F5F5F2
```

Use for:

* Text over black
* Text over red
* High contrast elements

---

# 7. Color Balance

Approximate visual balance:

```text
60–70%  Paper / light gray
20–30%  Black / dark gray
5–15%   Red
```

These values are guidelines, not strict requirements.

The important principle is:

> Red must be visually significant without overwhelming the entire interface.

Do not introduce additional branding colors.

---

# 8. Semantic Colors

Semantic colors may be used when necessary to communicate application state.

They must remain secondary to the core:

```text
Paper + Black + Red
```

## Success

```text
#2F8F5B
```

Used for:

* Completed downloads
* Successful operations
* Available content

## Warning

```text
#A87900
```

Used for:

* Pending operations
* Warnings
* Attention states

## Error

```text
#B42318
```

Used for:

* Errors
* Failed operations
* Destructive actions

Semantic colors must not become additional branding colors.

---

# 9. Typography

Typography is one of the primary visual elements of the design.

Typography should feel:

* Editorial
* Bold
* Contemporary
* Technical
* Architectural
* Precise

Typography should create strong visual hierarchy.

---

# 10. Display Typography

Use a strong grotesque or geometric sans-serif.

Desired characteristics:

* Bold
* Condensed or semi-condensed
* High visual presence
* Strong uppercase forms
* Clean geometric structure

Possible typefaces:

* Space Grotesk
* Archivo
* IBM Plex Sans Condensed
* Geist
* Helvetica Neue Condensed

Large display typography may intentionally exceed normal component boundaries.

Example:

```text
MANGA
ARCHIVE
```

Display typography can be used as a graphic element, not only as a heading.

---

# 11. Body Typography

Use a neutral sans-serif for readable content.

Possible choices:

* Inter
* IBM Plex Sans
* Geist

Prioritize:

* Readability
* Comfortable line height
* Clear character shapes
* Consistent rhythm

Body typography should remain visually neutral.

---

# 12. Technical Typography

Use a monospace typeface for technical metadata.

Possible choices:

* IBM Plex Mono
* JetBrains Mono

Examples:

```text
SERIES_001
CHAPTER_1180
UPDATED_2026.08.10
PAGES_024
STATUS_ACTIVE
```

Technical typography should reinforce the archive concept.

It must NOT make the entire application look like a terminal.

---

# 13. Japanese Typography

Japanese typography may be used as an important visual element.

Possible families:

* Noto Sans JP
* Noto Serif JP

Japanese typography can appear:

* Alongside manga titles
* In section headers
* As large display elements
* In editorial compositions
* In supporting metadata

Example:

```text
MANGA

漫画
```

Japanese text should use meaningful terminology whenever possible.

Do not add random Japanese characters purely for aesthetic purposes.

---

# 14. Typography Hierarchy

Use strong differences between levels.

Example:

```text
MANGA ARCHIVE
```

Large display heading.

```text
DIGITAL COLLECTION
```

Medium section heading.

```text
127 SERIES
2480 CHAPTERS
```

Small technical information.

```text
UPDATED 2026.08.10
```

Fine metadata.

The hierarchy should feel closer to editorial design than application UI.

---

# 15. Editorial Composition

The interface must not be designed primarily as a collection of cards.

Use:

* Large typography
* Asymmetric layouts
* Overlapping elements
* Large imagery
* Editorial whitespace
* Lines
* Geometric shapes
* Numbers
* Technical annotations
* Vertical compositions
* Horizontal rules
* Cropped elements

Think:

> Composition first, components second.

---

# 16. Editorial Grid

Use an underlying grid to organize the interface.

The grid should provide structure without becoming a visible repeating background.

Example:

```text
│                 │
│                 │
├─────────────────┤
│                 │
│        │        │
│        │        │
├────────┼────────┤
│        │        │
```

Grid lines may become visible graphic elements when appropriate.

Do NOT create a full-page glowing grid.

The grid should feel like a publication layout rather than a sci-fi HUD.

---

# 17. Asymmetry

Asymmetry is encouraged.

Content does not need to align into perfectly symmetrical cards.

Use:

* Uneven columns
* Offset imagery
* Large typography extending into adjacent areas
* Cropped shapes
* Vertical text
* Overlapping elements

Asymmetry must still follow a coherent grid.

The result should feel intentionally designed, not randomly positioned.

---

# 18. Lines

Lines are an important part of the visual language.

Use:

```css
border: 1px solid #B9BBB8;
```

or:

```css
border: 1px solid rgba(17, 17, 17, 0.2);
```

Red lines may be used for emphasis:

```css
border-color: #E21A12;
```

Lines may:

* Separate sections
* Frame images
* Connect metadata
* Cross compositions
* Create editorial structure
* Mark important areas

Every line should have a visual or structural purpose.

---

# 19. Geometry

The visual vocabulary may include:

* Rectangles
* Diagonal cuts
* Large blocks
* Circles
* Crosses
* Bars
* Thin lines
* Angular shapes
* Cropped forms

Example:

```text
████████████
████████╲
████████ ╲
████████  ╲
```

Large red geometric elements are encouraged in:

* Hero sections
* Featured content
* Editorial headers
* Section transitions

Do not randomly add geometric elements to ordinary controls.

---

# 20. Corners and Radius

Avoid modern SaaS styling.

Default:

```css
border-radius: 0;
```

A small radius may be used when necessary:

```css
border-radius: 2px;
```

Avoid:

```css
border-radius: 16px;
border-radius: 24px;
border-radius: 9999px;
```

The interface should feel:

* Industrial
* Editorial
* Precise

---

# 21. Cards

Cards should NOT be the dominant visual structure.

When cards are necessary, they should feel like:

> Editorial information blocks.

Avoid excessive:

* Shadows
* Floating containers
* Rounded corners
* Large internal padding
* Decorative borders

Prefer:

```text
01

┌─────────────────┐
│                 │
│      COVER      │
│                 │
└─────────────────┘
│
├── TITLE
│   Japanese Title
│
└── CHAPTER 1180
```

Use:

* Lines
* Typography
* Alignment
* Numbers
* Metadata

instead of heavy container styling.

---

# 22. Manga Cards

When manga cards are required, prioritize:

1. Cover
2. Title
3. Reading state
4. Latest chapter
5. Supporting metadata

Example:

```text
01

[ MANGA COVER ]

BERSERK

CHAPTER 378
READING 62%

UPDATED 2H AGO
```

The cover should remain visually dominant.

Metadata should remain secondary.

---

# 23. Manga Artwork

Manga artwork is the primary visual content.

Artwork should remain visually dominant.

For editorial or landing-page imagery, allowed treatments include:

* Grayscale
* High contrast
* Halftone
* Dithering
* Subtle red overlays
* Cropping
* Duotone

For the actual manga reader:

> Manga pages should remain as close to their original appearance as possible.

The visual identity belongs to the application, not to the manga artwork.

---

# 24. Halftone and Print Texture

Halftone is an important visual reference.

It may be used for:

* Hero imagery
* Featured manga
* Editorial images
* Background illustrations
* Promotional compositions

Desired appearance:

* Printed dots
* Rasterized imagery
* Dithering
* Offset-print texture

Do not apply halftone to every image.

---

# 25. Noise and Paper Texture

Very subtle texture may be used to reproduce printed material.

Allowed:

* Paper grain
* Fine noise
* Scan texture
* Raster texture

Texture must remain subtle.

Content must always have stronger visual priority than texture.

---

# 26. Navigation

Navigation should feel like part of the publication system.

Example:

```text
MANGA LIBRARY

────────────────────────────

LIBRARY
SEARCH
HISTORY
DOWNLOADS
COLLECTION

────────────────────────────

SETTINGS
```

Navigation should use:

* Typography
* Lines
* Numbers
* Red indicators
* Strong spacing

Avoid turning navigation into a futuristic control panel.

---

# 27. Navigation States

## Default

Use neutral dark or gray text.

## Hover

Use:

* Red text
* Red indicator
* Slight contrast increase

## Active

Use:

* Red indicator
* Stronger typography
* Red line
* Increased contrast

Avoid glowing cyan states.

---

# 28. Buttons

Buttons should feel like precise editorial controls.

## Primary Button

Example:

```text
┌────────────────────┐
│       READ →       │
└────────────────────┘
```

Use:

```css
background: #E21A12;
color: #F5F5F2;
```

## Secondary Button

Example:

```text
┌────────────────────┐
│      DETAILS       │
└────────────────────┘
```

Use:

* Neutral background
* Black border
* Strong typography

## Hover

Prefer:

* Color inversion
* Background transition
* Border change
* Small movement

Do not use large neon glows.

---

# 29. Inputs

Inputs should feel simple and editorial.

Example:

```text
SEARCH MANGA

────────────────────────────

> Enter title...
```

Use:

* Light or dark surface depending on context
* Thin borders
* Strong typography
* Red focus indicator

Avoid making every input resemble a terminal.

---

# 30. Search

Search is an important interaction and may receive greater visual prominence.

Search can use:

* Large typography
* Large input area
* Editorial framing
* Red indicator
* Technical metadata

Example:

```text
SEARCH

FIND YOUR NEXT
MANGA

┌─────────────────────────────┐
│ Enter title, author, genre  │
└─────────────────────────────┘
```

The search experience should remain functional and easy to understand.

---

# 31. Tags

Tags should be compact and rectangular.

Examples:

```text
[ ACTION ]
[ FANTASY ]
[ SHOUNEN ]
```

Avoid large pill-shaped tags.

Tags should use neutral colors by default.

Red may indicate:

* Selected
* Active
* Important

---

# 32. Status Indicators

Use simple visual indicators.

Examples:

```text
● AVAILABLE
● READING
● DOWNLOADING
× ERROR
```

Use semantic colors when appropriate.

Do not use animated glowing indicators by default.

---

# 33. Technical Metadata

Technical metadata should reinforce the archive concept.

Example:

```text
SERIES_ID
024

CHAPTERS
1180

PAGES
024

UPDATED
2026.08.10
```

Use:

* Monospace typography
* Small labels
* Uppercase
* Strong alignment
* Compact spacing

Metadata should resemble archival information, not terminal output.

---

# 34. Decorative Graphic Elements

The design may use a controlled graphic vocabulary:

```text
✦
+
•
◎
///
▌▌▌
```

Also:

* Barcodes
* Registration marks
* Crosses
* Small stars
* Technical labels
* Coordinates
* Numbers
* Thin rules

These elements should reinforce composition.

Do not randomly scatter decorative elements throughout the interface.

---

# 35. Industrial Imagery

When non-manga imagery is used, prefer:

* Industrial architecture
* Japanese urban environments
* Infrastructure
* Machinery
* Technology
* Pipes
* Concrete
* Electrical systems
* Urban textures

Preferred treatment:

```text
grayscale
+
high contrast
+
red graphic overlay
```

The visual language should feel industrial rather than futuristic fantasy.

---

# 36. Reader Interface

The reader is a special visual context.

The reading experience should be substantially quieter than the archive interface.

Priority:

1. Manga page
2. Navigation
3. Chapter information
4. Reading controls

Minimize:

* Decorative graphics
* Large typography
* Textures
* Geometry
* Visual noise

The manga page is the visual focus.

The reader may use:

```text
BLACK
OFF-WHITE
RED
```

but should remain visually restrained.

---

# 37. Modals

Modals should feel like editorial information panels.

Example:

```text
┌─────────────────────────────────────┐
│ DOWNLOAD CHAPTER                    │
│ ─────────────────────────────────── │
│                                     │
│ CHAPTER       125                   │
│ PAGES         024                   │
│ STATUS        READY                 │
│                                     │
│ [ CANCEL ]         [ DOWNLOAD ]     │
└─────────────────────────────────────┘
```

Use:

* Sharp corners
* Thin borders
* Strong typography
* Red primary action
* Clear information hierarchy

Avoid:

* Glassmorphism
* Excessive blur
* Large shadows
* Neon effects

---

# 38. Tables and Dense Data

Tables should feel like archival records.

Use:

* Thin horizontal lines
* Strong column alignment
* Compact rows
* Monospace technical values
* Red active states

Avoid converting every row into a card.

Dense information is acceptable as long as hierarchy remains clear.

---

# 39. Icons

Icons should be:

* Simple
* Geometric
* Consistent
* Minimal
* Line-based

They should support text rather than replace important labels.

Avoid:

* Neon icons
* 3D icons
* Mixed icon styles
* Decorative icons without purpose

---

# 40. Spacing

Use a consistent spacing scale:

```text
4px
8px
12px
16px
24px
32px
48px
64px
96px
128px
```

Small components may be dense.

Major editorial sections should have generous whitespace.

The design should create contrast between:

```text
Dense information
```

and:

```text
Large empty compositions
```

Whitespace is an active design element.

---

# 41. Layout

The layout should prioritize editorial composition.

A page may follow:

```text
HEADER
    ↓
EDITORIAL INTRODUCTION
    ↓
PRIMARY CONTENT
    ↓
SECONDARY CONTENT
    ↓
ARCHIVE / METADATA
```

However, pages do not need to follow a rigid card-based structure.

Asymmetry is encouraged.

---

# 42. Hero Sections

Hero sections should behave like editorial posters.

A hero may combine:

* Large display typography
* Manga artwork
* Red geometric shapes
* Japanese typography
* Technical metadata
* Large numbers
* Thin lines
* Editorial annotations
* Asymmetric composition
* Halftone imagery

Conceptual example:

```text
MANGA
ARCHIVE

漫画

             ┌──────────────────────┐
             │                      │
             │    FEATURED MANGA    │
             │                      │
             └──────────────────────┘

01 / DIGITAL COLLECTION

127 SERIES
2480 CHAPTERS

────────────────────────────────────
```

The hero should feel like a designed poster rather than a dashboard header.

---

# 43. Landing Page

The landing page must NOT resemble a conventional SaaS landing page.

Avoid:

```text
Hero
↓
Three feature cards
↓
Card grid
↓
CTA
↓
Footer
```

Instead, use editorial composition.

Possible structure:

```text
EDITORIAL HERO
        ↓
ARCHIVE INTRODUCTION
        ↓
FEATURED MANGA
        ↓
COLLECTION / LIBRARY
        ↓
SYSTEM INFORMATION
        ↓
ARCHIVE FOOTER
```

Each section should have its own visual composition.

Cards should not become the primary visual language.

---

# 44. Responsive Design

The visual identity must remain consistent across:

* Desktop
* Tablet
* Mobile

Desktop may use:

* Large typography
* Asymmetric compositions
* Multiple columns
* Editorial grids
* Large imagery
* Decorative elements

Mobile should prioritize:

* Content
* Navigation
* Reading
* Search
* Actions

On smaller screens:

* Remove unnecessary decorative elements
* Simplify geometry
* Reduce typography scale
* Collapse complex layouts
* Preserve hierarchy
* Maintain accessible controls

Do not simply scale down the desktop layout.

---

# 45. Interaction States

Every interactive component should define:

```text
default
hover
focus
active
disabled
loading
success
error
```

Interaction should be communicated primarily through:

* Color
* Typography
* Border
* Position
* Small movement

Do not rely on glow or animation to communicate state.

---

# 46. Animation

Animations should be:

* Fast
* Functional
* Subtle
* Mechanical

Good examples:

* Image movement on hover
* Section reveal
* Line expansion
* Color inversion
* Small translation
* Progress indicators
* Content transitions

Avoid:

* Constant glitch effects
* Floating decorative elements
* Pulsating neon
* Particle effects
* Continuous animated backgrounds

The interface must look good when completely static.

---

# 47. Accessibility

Visual identity must never compromise usability.

Ensure:

* Sufficient text contrast
* Visible focus states
* Readable typography
* Accessible interactive targets
* Clear error states
* Clear disabled states
* Keyboard navigation
* Reduced-motion support

The red accent should never be the only indicator of state.

---

# 48. Visual Hierarchy

Priority order:

```text
1. Manga content
2. Primary action
3. Page information
4. Metadata
5. Navigation
6. Decorative elements
```

Decorative elements must never overpower:

* Manga artwork
* Navigation
* Important actions
* Reading controls

---

# 49. Component Consistency

When creating a new component:

1. Reuse existing visual patterns.
2. Reuse the existing color system.
3. Reuse the existing typography.
4. Reuse the existing spacing scale.
5. Reuse existing interaction patterns.
6. Do not introduce cyan or magenta as branding colors.
7. Do not introduce gradients unless explicitly justified.
8. Do not introduce large rounded containers.
9. Do not create decorative elements without compositional purpose.
10. Prefer adapting existing patterns over creating unrelated visual styles.
11. Preserve the Paper / Black / Red visual relationship.
12. Maintain editorial rather than dashboard-oriented composition.

---

# 50. Separation of Responsibilities

This UI Design System defines:

* Visual identity
* Colors
* Typography
* Geometry
* Composition
* Spacing
* Components
* Visual states
* Imagery
* Decorative language
* Responsive visual behavior

This document does NOT define:

* Application features
* User flows
* Page responsibilities
* Navigation architecture
* Business logic
* API behavior
* Data models
* User actions

Those responsibilities belong to the UX / Planning specifications.

When implementing a page, follow the functional requirements defined elsewhere and apply this document as the visual layer.

---

# 51. Final Visual Target

The final visual target should feel like:

> A futuristic Japanese manga archive presented as an experimental industrial design magazine.

The visual relationship should resemble:

```text
Japanese Editorial Design
        +
Industrial Architecture
        +
Manga
        +
Technical Archive
        +
Futuristic Graphic Design
        +
Paper / Black / Red
```

The result should feel:

* Distinctive
* Editorial
* Technical
* Futuristic
* Industrial
* Japanese-inspired
* Minimal
* Structured
* Visually intentional

It should NOT feel like:

```text
Cyberpunk Dashboard
        or
Gaming Interface
        or
Hacker Terminal
        or
Generic SaaS
```

The final principle is:

> **Design the Manga Library as a digital publication, not as a cyberpunk application template.**

---

# 52. Design Decision Hierarchy

When a visual decision is ambiguous, follow this priority order:

```text
1. Usability
2. Content hierarchy
3. Existing UI Design System
4. Editorial composition
5. Manga / Japanese visual identity
6. Industrial / technical character
7. Decorative elements
```

Never sacrifice usability to achieve a visual effect.

If two visual approaches are possible, prefer the one that:

* Communicates information faster
* Uses fewer visual elements
* Maintains stronger hierarchy
* Reuses existing patterns
* Requires less decoration
* Fits the Paper / Black / Red system
* Feels more editorial than application-dashboard oriented

---

# 53. Design Before Decoration

Every page and component must have a clear structural purpose before decorative elements are added.

The implementation process should conceptually follow:

```text
CONTENT
   ↓
HIERARCHY
   ↓
LAYOUT
   ↓
TYPOGRAPHY
   ↓
COLOR
   ↓
COMPONENTS
   ↓
DECORATION
   ↓
MOTION
```

Do not begin by adding:

* Background shapes
* Red blocks
* Decorative lines
* Textures
* Animations
* Icons

The composition must already work without them.

Decorative elements should enhance an existing composition rather than create the composition by themselves.

---

# 54. Content-First Design

The Manga Library is fundamentally a content application.

The visual system must always support:

* Manga discovery
* Manga identification
* Chapter navigation
* Reading
* Search
* Library organization
* Download status
* Reading progress
* Metadata

When visual experimentation conflicts with content clarity:

> Content wins.

Manga artwork should receive the strongest visual priority wherever it represents the primary content.

---

# 55. Page-Level Design Rules

Each page should have a recognizable visual composition while remaining part of the same system.

The agent should NOT create every page using the same layout.

Instead, pages should share:

* Typography
* Colors
* Spacing
* Borders
* Interaction patterns
* Metadata treatment
* Editorial vocabulary

while allowing different compositions.

---

## 55.1 Landing Page

Purpose:

> Introduce the Manga Library and establish the visual identity.

Prioritize:

* Large editorial typography
* Featured manga
* Strong artwork
* Large numbers
* Red graphic composition
* Japanese typography
* Archive-oriented metadata

The landing page should feel like a poster/editorial cover.

---

## 55.2 Library

Purpose:

> Allow users to browse and manage manga.

Prioritize:

* Manga artwork
* Search
* Filters
* Sorting
* Clear metadata
* Reading state
* Latest chapter

The library may become denser than the landing page.

It should transition from:

```text
EDITORIAL
```

toward:

```text
ARCHIVAL
```

without becoming a dashboard.

---

## 55.3 Search

Purpose:

> Find manga efficiently.

The search interface may use larger typography and stronger composition.

Prioritize:

```text
SEARCH
    ↓
QUERY
    ↓
FILTERS
    ↓
RESULTS
```

Search results should remain easy to scan.

---

## 55.4 Manga Detail

Purpose:

> Present a manga as a complete archival entry.

Prioritize:

* Cover
* Title
* Alternative title
* Author
* Genres
* Description
* Reading progress
* Chapter list
* Latest chapter
* Available actions

The manga detail page may use a strong editorial hero followed by dense archival information.

---

## 55.5 Chapter / Reader

Purpose:

> Provide an uninterrupted reading experience.

The reader must be visually quieter than every other page.

Priority:

```text
MANGA PAGE
    ↓
READING CONTROLS
    ↓
CHAPTER INFORMATION
```

Do not carry unnecessary landing-page decoration into the reader.

---

## 55.6 History

Purpose:

> Show recently read manga and chapters.

Prioritize:

* Reading progress
* Last read chapter
* Timestamp
* Manga artwork
* Continue action

History should feel archival rather than social.

---

## 55.7 Downloads

Purpose:

> Show download operations and local availability.

Prioritize:

* Status
* Progress
* Chapter
* Manga
* Pages
* Download date
* Error state

This page may use denser technical metadata.

It should still follow the editorial system instead of becoming a conventional admin dashboard.

---

# 56. Component Hierarchy

Components should be designed according to their information importance.

Use the following conceptual hierarchy:

```text
PAGE
 ├── SECTION
 │    ├── PRIMARY CONTENT
 │    │    ├── MEDIA
 │    │    ├── TITLE
 │    │    └── PRIMARY ACTION
 │    │
 │    └── SUPPORTING INFORMATION
 │         ├── METADATA
 │         ├── STATUS
 │         └── SECONDARY ACTION
 │
 └── DECORATIVE LAYER
```

Decorative layers must remain subordinate to content.

---

# 57. Component Reuse

Before creating a new component, check whether an existing pattern can be adapted.

Prefer:

```text
Existing component
        ↓
Configuration / variation
        ↓
Reuse
```

over:

```text
Existing component
        ↓
Ignore
        ↓
Create visually unrelated component
```

New components should only be created when the existing component cannot reasonably support the required information or interaction.

---

# 58. Component Variants

Components may have contextual variants.

For example:

```text
MangaCard
├── default
├── compact
├── featured
└── horizontal
```

These variants must still share the same:

* Typography
* Colors
* Spacing
* Borders
* Metadata patterns
* Interaction behavior

Do not create completely different visual systems for individual variants.

---

# 59. Design Tokens

The implementation should centralize visual constants.

At minimum define tokens for:

```text
Colors
Typography
Spacing
Borders
Radius
Motion
Breakpoints
```

Example conceptual structure:

```text
color.paper
color.paperSecondary
color.black
color.blackSecondary
color.gray
color.border
color.red
color.redDark

font.display
font.body
font.mono

space.xs
space.sm
space.md
space.lg
space.xl
space.2xl

border.thin
radius.none
radius.small
```

Components should consume these values rather than introducing arbitrary values repeatedly.

---

# 60. Styling Responsibility

This document defines **what the interface should look and feel like**.

The Styling specification defines **how that visual system is technically implemented**.

Therefore:

```text
UI Design
    =
Visual decisions
```

while:

```text
Styling
    =
CSS / Tailwind / implementation rules
```

UI Design decides:

* Color
* Typography
* Hierarchy
* Composition
* Spacing principles
* Component appearance
* Visual states

Styling decides:

* CSS classes
* Tailwind utilities
* Responsive implementation
* CSS architecture
* Tokens implementation
* Component styling techniques
* Browser behavior

Do not duplicate implementation-specific instructions here unless they directly affect visual behavior.

---

# 61. Planning Responsibility

Planning defines:

```text
WHAT
WHY
WHERE
```

UI Design defines:

```text
HOW IT SHOULD LOOK
```

Styling defines:

```text
HOW THE VISUAL DESIGN IS IMPLEMENTED
```

The relationship should be:

```text
PLANNING
   ↓
Requirements
   ↓
UI DESIGN
   ↓
Visual system
   ↓
STYLING
   ↓
Technical implementation
```

The UI Design agent must not invent application functionality that was not defined by Planning.

Similarly, Planning should not dictate arbitrary visual implementation details that belong to UI Design or Styling.

---

# 62. Working With Existing Pages

When modifying an existing page:

1. Inspect the existing composition.
2. Identify reusable components.
3. Preserve working functionality.
4. Identify visual inconsistencies.
5. Apply the UI Design System.
6. Improve hierarchy before decoration.
7. Avoid unnecessary rewrites.
8. Validate responsive behavior.
9. Validate interaction states.
10. Remove visual elements that conflict with the design system.

Do not redesign an entire page simply because a small component requires adjustment.

Prefer incremental visual correction.

---

# 63. Working With Existing Components

When an existing component violates the design system:

```text
Identify violation
       ↓
Determine intended pattern
       ↓
Adapt component
       ↓
Preserve functionality
       ↓
Validate other usages
```

Do not create a duplicate component merely to avoid modifying an existing one.

If a component is used in multiple contexts, introduce a controlled variant instead.

---

# 64. Visual Density

The interface should intentionally alternate between:

```text
HIGH DENSITY
```

and:

```text
LOW DENSITY
```

High-density areas are appropriate for:

* Chapter lists
* Search results
* Metadata
* Download information
* Archive information
* Tables

Low-density areas are appropriate for:

* Hero sections
* Featured manga
* Major section introductions
* Editorial compositions

This contrast creates the publication-like character of the application.

---

# 65. Information Density Rules

Dense interfaces must still preserve:

```text
Grouping
Alignment
Contrast
Spacing
Hierarchy
```

Never solve density by simply reducing every spacing value.

Instead:

```text
Group related information
        ↓
Reduce unnecessary repetition
        ↓
Strengthen typography hierarchy
        ↓
Use alignment
        ↓
Use borders when necessary
```

Dense does not mean visually chaotic.

---

# 66. Red Usage Rules

Red is one of the defining elements of the application.

However:

> Red must have compositional meaning.

Good uses:

```text
ACTIVE
IMPORTANT
PRIMARY ACTION
SECTION MARKER
FEATURED
EDITORIAL ELEMENT
```

Bad uses:

```text
Every button
Every border
Every icon
Every heading
Every hover
Every decorative element
```

If everything is red, nothing is emphasized.

---

# 67. Black Usage Rules

Black provides structural contrast.

Use black for:

* Navigation
* Typography
* Strong sections
* Reader backgrounds
* Technical areas
* Major framing

Black should establish visual weight.

Do not turn every page into a dark interface.

The Paper / Black contrast is an important part of the identity.

---

# 68. Image Composition Rules

Images should not simply be inserted into generic rectangles.

When appropriate, images may:

* Break the grid
* Extend beyond a column
* Be cropped
* Overlap typography
* Interact with red geometry
* Use grayscale treatment
* Use halftone treatment
* Become part of a larger composition

However:

> Never sacrifice image recognition for composition.

Manga covers and pages must remain identifiable.

---

# 69. Responsive Composition Rules

Responsive behavior must preserve the design intention rather than merely preserve dimensions.

For example:

Desktop:

```text
Large title
       +
Image
       +
Metadata
       +
Graphic element
```

Mobile may become:

```text
Title
↓
Image
↓
Metadata
↓
Action
```

The composition changes, but the hierarchy remains.

Do not force desktop asymmetry into a narrow viewport when it harms readability.

---

# 70. Mobile Navigation

Mobile navigation should prioritize:

```text
Library
Search
History
Downloads
```

Secondary functionality may be moved into:

* Menus
* Drawers
* Secondary navigation

Avoid excessive navigation controls.

The mobile interface should remain visually clean.

---

# 71. Accessibility and Visual Identity

Accessibility is part of the design system.

Do not use:

```text
Red vs Black
```

as the only distinction between states.

Combine visual signals:

```text
Color
+
Text
+
Icon
+
Position
+
Border
```

Focus states must remain clearly visible.

Reduced-motion users must receive a complete functional experience without animation.

---

# 72. Anti-Pattern Checklist

Reject a design if it starts resembling:

```text
❌ Cyberpunk HUD
❌ Hacker terminal
❌ Gaming dashboard
❌ SaaS admin panel
❌ Glassmorphism
❌ Neon interface
❌ RGB aesthetic
❌ Excessive cards
❌ Excessive rounded corners
❌ Excessive shadows
❌ Full-page gradients
❌ Glowing borders
❌ Decorative clutter
❌ Random Japanese characters
❌ Random technical numbers
❌ Unnecessary animations
```

The presence of one isolated element does not automatically violate the system.

The problem is when these elements become the dominant visual language.

---

# 73. Positive Design Checklist

A successful interface should generally contain:

```text
✓ Strong typography
✓ Clear hierarchy
✓ Paper / Black / Red palette
✓ Editorial composition
✓ Controlled asymmetry
✓ Strong manga imagery
✓ Technical metadata
✓ Thin structural lines
✓ Geometric elements with purpose
✓ Industrial influence
✓ Japanese editorial influence
✓ Generous whitespace
✓ Dense archival sections
✓ Minimal controls
✓ Clear interaction states
```

Not every page needs every item.

The system is a vocabulary, not a mandatory visual checklist.

---

# 74. Before Implementation

Before implementing a page, the agent should identify:

```text
1. Page purpose
2. Primary content
3. Primary action
4. Secondary information
5. Required components
6. Visual hierarchy
7. Main composition
8. Responsive transformation
```

Then apply the design system.

Do not begin implementation by choosing random colors, shadows, gradients, or component styles.

---

# 75. During Implementation

While implementing:

```text
Check existing components
Check design tokens
Check typography
Check spacing
Check responsive behavior
Check interaction states
Check accessibility
```

Prefer consistency over novelty.

If an implementation requires a new visual pattern, determine whether it is:

```text
A genuine new requirement
```

or:

```text
An unnecessary variation of an existing pattern
```

Only the first should normally result in a new pattern.

---

# 76. After Implementation

Every page should be visually reviewed at minimum in:

```text
Desktop
Tablet
Mobile
```

Check:

* Alignment
* Typography
* Image proportions
* Spacing
* Contrast
* Red usage
* Component consistency
* Navigation
* Focus states
* Hover states
* Loading states
* Empty states
* Error states

Also inspect the page without decorative elements.

If the page loses its hierarchy when decoration is removed, the underlying layout needs improvement.

---

# 77. Final UI Validation

Before considering a page complete, ask:

### Identity

```text
Does this look like the Manga Library?
```

### Hierarchy

```text
Can the primary content be identified immediately?
```

### Editorial Character

```text
Does the page feel like a digital publication?
```

### Technical Character

```text
Does metadata feel archival and intentional?
```

### Color

```text
Is Paper / Black / Red still the dominant relationship?
```

### Composition

```text
Does asymmetry feel intentional?
```

### Content

```text
Does manga artwork remain visually important?
```

### Usability

```text
Can users understand what to do without visual explanation?
```

### Consistency

```text
Does the page reuse the established system?
```

### Restraint

```text
Could anything decorative be removed without harming the design?
```

If the answer to the last question is yes, consider removing it.

---

# 78. Agent Behavior

When acting as the UI Design agent, the agent should:

* Analyze the existing design before introducing changes.
* Follow this document as the visual authority.
* Prefer existing components and patterns.
* Maintain the Paper / Black / Red system.
* Preserve manga artwork as the primary content.
* Use editorial composition instead of dashboard composition.
* Use asymmetry intentionally.
* Use decoration sparingly.
* Avoid generic SaaS patterns.
* Avoid literal cyberpunk UI conventions.
* Avoid introducing unrelated visual styles.
* Ask for clarification only when a visual decision materially affects the result.
* Make reasonable visual decisions when the design system already provides enough information.
* Never invent application functionality to solve a visual problem.

The agent should behave as a:

> Visual system designer and UI implementation guide.

It should not behave as a generic UI generator.

---

# 79. Relationship With Other Frontend Skills

The frontend workflow should conceptually operate as:

```text
PLANNING
    │
    │ Defines requirements
    ▼
UI DESIGN
    │
    │ Defines visual system
    ▼
STYLING
    │
    │ Defines implementation
    ▼
FRONTEND DEVELOPMENT
    │
    │ Builds components/pages
    ▼
VALIDATION
```

### Planning

Answers:

```text
What needs to exist?
Why does it exist?
What should the user be able to do?
```

### UI Design

Answers:

```text
How should it be visually organized?
What is the hierarchy?
What visual language should it use?
```

### Styling

Answers:

```text
How is that visual system implemented?
How should CSS/Tailwind/components behave?
```

### Frontend Development

Answers:

```text
How is the functionality connected to the interface?
```

These responsibilities should remain separate.

---

# 80. Final Design Philosophy

The Manga Library should not attempt to look futuristic by adding futuristic UI elements.

Instead:

```text
Futurism
    ↓
Typography
    +
Composition
    +
Industrial references
    +
Technical information
    +
Editorial structure
```

Japanese influence should come from:

```text
Editorial composition
+
Typography
+
Manga culture
+
Print aesthetics
+
Graphic design
```

Cyberpunk influence should come from:

```text
Contrast
+
Technical density
+
Industrial imagery
+
Red accents
+
Experimental composition
```

Not from:

```text
Neon
+
HUDs
+
Glows
+
RGB
+
Terminal interfaces
```

The fundamental visual model is:

```text
                MANGA
                  │
                  ▼
        ┌──────────────────┐
        │   DIGITAL        │
        │   ARCHIVE        │
        └──────────────────┘
                  │
        ┌─────────┼─────────┐
        ▼         ▼         ▼
    EDITORIAL  INDUSTRIAL  TECHNICAL
        │         │         │
        └─────────┼─────────┘
                  ▼
            PAPER / BLACK
                  +
                 RED
```

The final principle is:

> **Build the Manga Library as a digital publication with the precision of an archive, the visual language of Japanese editorial design, and the technological character of an industrial system.**

> **Do not make it look futuristic by decorating it with cyberpunk elements. Make the underlying design itself feel futuristic.**
